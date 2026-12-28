<script lang="ts">
  import type { Aktion } from "../protokoll";
  import { chipsNachRunde, mindesteinsatzFuer } from "../regeln/chips";
  import type { SpielerAnsicht } from "../regeln/ansicht";
  import Rangliste from "./Rangliste.svelte";
  import RanglisteLeiste from "./RanglisteLeiste.svelte";

  interface Props {
    ansicht: SpielerAnsicht;
    senden: (aktion: Aktion) => void;
  }

  let { ansicht, senden }: Props = $props();

  const ich = $derived(
    ansicht.spieler.find((spieler) => spieler.id === ansicht.ichId),
  );
  const chips = $derived(ich?.chips ?? 0);
  const minimum = $derived(mindesteinsatzFuer(chips));
  const spieltMit = $derived(ich?.spieltMit ?? false);

  let einsatzEingabe = $state<number | null>(null);
  let antwort = $state("");
  let aendern = $state<number | null>(null);
  const bestaetigt = $derived(ich?.hatGesetzt && aendern !== ich.einsatz);
  // Nach dem Neuladen zeigt der Regler den schon gesetzten Einsatz, nicht das Minimum.
  const einsatz = $derived(
    einsatzEingabe ?? (ich?.hatGesetzt ? ich.einsatz : null) ?? minimum,
  );
  const schnellwahl = $derived(
    [10, 25, 50].filter((wert) => wert >= minimum && wert <= chips),
  );
</script>

<RanglisteLeiste spieler={ansicht.spieler} ichId={ansicht.ichId} />

<main class="pult spieler-runde">
  <section class="pult-tisch">
    <div class="runden-inhalt">
      {#if !spieltMit}
        <p class="hinweis">Du spielst ab der nächsten Runde mit.</p>
      {/if}
      {#if ansicht.phase === "einsatz"}
        <p>Kategorie</p>
        <h1>{ansicht.kategorie}</h1>
        {#if spieltMit}
          {#if bestaetigt}
            <p class="gesetzt" role="status">{ich?.einsatz} Chips gesetzt</p>
            <p>
              Du wartest auf die Frage. Bis sie erscheint, kannst du deinen
              Einsatz ändern.
            </p>
            <button
              onclick={() => {
                aendern = ich?.einsatz ?? null;
                einsatzEingabe = aendern;
              }}>Einsatz ändern</button
            >
          {:else}
            <div class="schnellwahl">
              {#each schnellwahl as wert (wert)}
                <button
                  class="pokerchip"
                  class:gruen={wert === 25}
                  class:gold={wert === 50}
                  aria-pressed={einsatz === wert && wert !== chips}
                  onclick={() => (einsatzEingabe = wert)}>{wert}</button
                >
              {/each}
              <button
                class="pokerchip alle"
                aria-pressed={einsatz === chips}
                onclick={() => (einsatzEingabe = chips)}>Alle Chips</button
              >
            </div>
            <div class="einsatz-wahl">
              <label for="einsatz"
                >Dein Einsatz <strong>{einsatz} Chips</strong></label
              >
              <input
                id="einsatz"
                type="range"
                min={minimum}
                max={chips}
                value={einsatz}
                oninput={(ereignis) =>
                  (einsatzEingabe = Number(ereignis.currentTarget.value))}
              />
              <div class="vorschau">
                <span
                  >Richtig <b>{chipsNachRunde(chips, einsatz, true)} Chips</b
                  ></span
                >
                <span
                  >Falsch <b>{chipsNachRunde(chips, einsatz, false)} Chips</b
                  ></span
                >
              </div>
            </div>
            <button
              class="haupt"
              onclick={() => {
                senden({ typ: "einsatz-setzen", einsatz });
                if (einsatz === aendern) aendern = null;
              }}>{einsatz} Chips setzen</button
            >
          {/if}
        {/if}
      {:else}
        <p>{ansicht.kategorie}</p>
        <h1 class="frage">{ansicht.frage}</h1>
        {#if ansicht.phase === "auswertung"}
          <p>Der Quiz-Master wertet gerade aus …</p>
          {#if ich?.antwort}
            <p>Deine Antwort: <strong>{ich.antwort}</strong></p>
          {/if}
        {:else if spieltMit}
          <p>Dein Einsatz: <strong>{ich?.einsatz ?? 0} Chips</strong></p>
          {#if ich?.istBereit}
            <p>Deine Antwort: <strong>{ich.antwort}</strong></p>
            <button
              onclick={() => {
                antwort = ich?.antwort ?? "";
                senden({ typ: "antwort-zuruecknehmen" });
              }}>Bereit lösen und ändern</button
            >
          {:else}
            <div class="antwortfeld">
              <label for="antwort"
                >Deine Antwort ({antwort.length} von 200)</label
              >
              <textarea id="antwort" bind:value={antwort} maxlength="200"
              ></textarea>
            </div>
            <button
              class="haupt"
              disabled={antwort.trim() === ""}
              onclick={() =>
                senden({ typ: "antwort-bestaetigen", text: antwort })}
              >Bereit</button
            >
          {/if}
        {/if}
      {/if}
    </div>
  </section>
  <Rangliste spieler={ansicht.spieler} ichId={ansicht.ichId} />
</main>
