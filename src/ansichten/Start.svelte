<script lang="ts">
  import { START_CHIPS } from "../regeln/chips";
  import { meldungFuer } from "../meldungen";
  import { fehlercodeLesen, raumEroeffnen } from "../raumEroeffnen";
  import { istGueltigerRaumcode } from "../regeln/raumcode";
  import { rueckkehrOffen, tokenLesen } from "../verbindung.svelte";

  interface Props {
    raumcode: string | null;
    angemeldet: boolean;
    meldung: string | null;
    onEintritt: (raumcode: string, token: string, rueckkehr: boolean) => void;
    onEditor: () => void;
    onMeineQuizze: () => void;
    onSammlung: () => void;
  }

  let {
    raumcode,
    angemeldet,
    meldung,
    onEintritt,
    onEditor,
    onMeineQuizze,
    onSammlung,
  }: Props = $props();

  let eingabeCode = $state("");
  let name = $state("");
  let fehler = $state<string | null>(null);
  let rueckkehrAnbieten = $state(false);
  let eroeffnetGerade = $state(false);

  const code = $derived((raumcode ?? eingabeCode).trim().toUpperCase());

  async function eroeffnen() {
    fehler = null;
    eroeffnetGerade = true;
    const ergebnis = await raumEroeffnen();
    eroeffnetGerade = false;
    if (ergebnis.ok) {
      onEintritt(ergebnis.raumcode, ergebnis.token, false);
    } else {
      fehler = meldungFuer(ergebnis.code);
    }
  }

  async function namensAnfrage(weg: "spieler" | "rueckkehr") {
    fehler = null;
    if (!istGueltigerRaumcode(code)) {
      fehler = meldungFuer("raum-unbekannt");
      return;
    }
    // Wer hier schon einen Platz hat, kehrt zurück und überschreibt sein Token nicht.
    const vorhanden = tokenLesen(code);
    if (vorhanden) {
      onEintritt(code, vorhanden, rueckkehrOffen(code));
      return;
    }

    try {
      const antwort = await fetch(`/api/raeume/${code}/${weg}`, {
        method: "POST",
        body: JSON.stringify({ name }),
      });
      if (antwort.ok) {
        const daten = (await antwort.json()) as { token: string };
        onEintritt(code, daten.token, weg === "rueckkehr");
        return;
      }

      const fehlercode = await fehlercodeLesen(antwort);
      rueckkehrAnbieten = fehlercode === "name-vergeben";
      fehler = meldungFuer(fehlercode);
    } catch {
      fehler = meldungFuer("keine-verbindung");
    }
  }
</script>

<main class="pult start">
  {#if meldung}
    <p class="hinweis">{meldung}</p>
  {/if}
  {#if fehler}
    <p class="hinweis fehler" role="alert">{fehler}</p>
  {/if}
  <section class="pult-tisch" class:einladung={raumcode}>
    {#if !raumcode}
      <div class="spielidee">
        <h1>Setze deine Chips auf dein Wissen.</h1>
        <p>
          Du startest mit {START_CHIPS} Chips. Sobald du die Kategorie kennst, setzt
          du deinen Einsatz. Erst dann kommt die Frage.
        </p>
        <div class="stapelchips" aria-hidden="true">
          <span class="pokerchip">10</span>
          <span class="pokerchip gruen">25</span>
          <span class="pokerchip gold">50</span>
        </div>
      </div>
    {/if}
    <form
      class="beitreten"
      onsubmit={(ereignis) => {
        ereignis.preventDefault();
        void namensAnfrage("spieler");
      }}
    >
      <h2>
        {raumcode ? `Spielraum ${raumcode} beitreten` : "Spielraum beitreten"}
      </h2>
      {#if !raumcode}
        <div>
          <label for="code">Raumcode</label>
          <input
            id="code"
            class="code-feld"
            bind:value={eingabeCode}
            oninput={() => (rueckkehrAnbieten = false)}
            maxlength="4"
            autocomplete="off"
          />
        </div>
      {/if}
      <div>
        <label for="name">Dein Name</label>
        <input
          id="name"
          bind:value={name}
          oninput={() => (rueckkehrAnbieten = false)}
          maxlength="20"
          autocomplete="off"
        />
      </div>
      <div class="reihe">
        <button class="haupt" type="submit">Beitreten</button>
        {#if rueckkehrAnbieten}
          <button type="button" onclick={() => namensAnfrage("rueckkehr")}>
            Das bin ich, zurückkehren
          </button>
        {/if}
      </div>
    </form>
  </section>
  {#if !raumcode}
    <section class="spielwege">
      <h2>Spielraum eröffnen</h2>
      <button class="text" disabled={eroeffnetGerade} onclick={eroeffnen}
        >Beispiel-Quiz spielen</button
      >
      <button class="text" disabled={eroeffnetGerade} onclick={onSammlung}
        >Öffentliche Quizze</button
      >
      {#if angemeldet}
        <button class="text" disabled={eroeffnetGerade} onclick={onMeineQuizze}
          >Meine Quizze</button
        >
      {/if}
      <button class="text" disabled={eroeffnetGerade} onclick={onEditor}>
        {angemeldet ? "Einmal-Quiz erstellen" : "Eigenes Quiz erstellen"}
      </button>
    </section>
  {/if}
</main>
