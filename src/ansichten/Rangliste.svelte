<script lang="ts">
  import {
    platzVon,
    type SpielerAnsicht,
    type SpielerZeile,
  } from "../regeln/ansicht";

  interface Props {
    spieler: SpielerZeile[];
    ichId?: string;
    phase?: SpielerAnsicht["phase"];
  }

  let { spieler, ichId, phase }: Props = $props();

  const sortiert = $derived(
    [...spieler].sort((links, rechts) => rechts.chips - links.chips),
  );
</script>

<aside class="karte">
  {#if phase}
    <h2>Rangliste</h2>
  {:else}
    <p class="ueberschrift">Rangliste</p>
  {/if}
  {#each sortiert as zeile (zeile.id)}
    <div class="rangliste-zeile" class:ich={zeile.id === ichId}>
      <span>
        {#if phase}{platzVon(spieler, zeile.chips)}.
        {/if}
        <span class="punkt" class:an={zeile.verbunden}></span>{zeile.name}
        {#if zeile.id === ichId}<span class="matt">(du)</span>{/if}
        {#if phase}
          <small>
            {#if !zeile.spieltMit}
              Nächste Runde
            {:else if phase === "einsatz"}
              {zeile.hatGesetzt ? "Hat gesetzt" : "Wählt noch"}
            {:else if zeile.istBereit}
              Bereit
            {:else}
              {phase === "antworten" ? "Antwortet noch" : "Keine Antwort"}
            {/if}
          </small>
        {/if}
      </span>
      <span>{zeile.chips}{phase ? " Chips" : ""}</span>
    </div>
  {/each}
</aside>
