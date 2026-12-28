<script lang="ts">
  import { platzVon, type SpielerAnsicht } from "../regeln/ansicht";
  import Rangliste from "./Rangliste.svelte";

  let { ansicht }: { ansicht: SpielerAnsicht } = $props();
  let dialog: HTMLDialogElement;
  const chips = $derived(
    ansicht.spieler.find((zeile) => zeile.id === ansicht.ichId)?.chips ?? 0,
  );
  const platz = $derived(platzVon(ansicht.spieler, chips));
</script>

<div class="rang-leiste">
  <strong>{chips} Chips</strong>
  <button aria-haspopup="dialog" onclick={() => dialog.showModal()}>
    <span>Platz {platz} von {ansicht.spieler.length}</span> Rangliste
  </button>
</div>
<dialog bind:this={dialog} class="rang-dialog" aria-label="Rangliste">
  <Rangliste
    spieler={ansicht.spieler}
    ichId={ansicht.ichId}
    phase={ansicht.phase}
  />
  <button class="haupt" onclick={() => dialog.close()}>
    {ansicht.phase === "einsatz"
      ? "Zurück zur Einsatzwahl"
      : "Zurück zur Runde"}
  </button>
</dialog>
