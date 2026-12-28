---
titel: "Plan: Spieltisch für Start und Spielerrunde"
status: aktiv
erstellt: 2026-12-28
tags: [plan, phase-4, design, handy]
---

# Plan: Spieltisch für Start und Spielerrunde

**Ziel:** Gäste treten auf dem Handy direkt bei. Auf dem Monitor stehen Kategorie, Einsatz und Antwort auf einem gemeinsamen Spieltisch.

**Anforderung:** Phase 4 der [[projects/quiz-poker/docs/Projektvision|Projektvision]], freigegebener Entwurf `mock-pult.html` vom 28.12.2026.

**Technik:** Svelte 5, lokale Barlow Semi Condensed, gemeinsame Tisch- und Chipstile, Playwright mit Chromium und WebKit. Keine neuen Dienste im Betrieb.

## Feste Vorgaben

Die vorhandenen Aktionen und die vom Server bestätigten Werte sind maßgeblich. Die Frage erscheint erst nach Freigabe durch den Quiz-Master. Die Oberfläche zeigt fremde Einsätze und Lösungen erst bei der Auflösung. Der Entwurf für die Rangliste braucht eine eigene Freigabe.

## Aufgaben

1. **Start** · `Start.svelte`, `App.svelte`, `stil.css`, lokale Schrift. In `browser/handy.spec.ts` prüfen, dass das Formular vor der Spielidee steht. Den Test vor und nach dem Umbau laufen lassen. Den Beitritt über Raumcode und Link sowie die Wege für Quiz-Master mit und ohne Konto prüfen. Commit `Redesign the start table`.
2. **Einsatz und Antwort** · `SpielerRunde.svelte` nutzt `SpielerAnsicht` und `senden(aktion: Aktion)`. Im Handytest 50 Chips setzen, auf 10 ändern, neu laden und die Frage mit 10 Chips beantworten. Vor und nach dem Umbau prüfen, dass der bestätigte Betrag sichtbar ist und die Antwort wieder bearbeitet werden kann. Mit weniger als 10 Chips gilt der Rest als Mindesteinsatz. Commit `Show confirmed bets and answers at the table`.
3. **Rangliste** · `RanglisteLeiste.svelte` und `Rangliste.svelte` zeigen Platz, Chips und Spielstatus. Den Desktoptest in `browser/durchlauf.spec.ts` auf die aufklappbare Liste umstellen. Mit acht Spielern (Maximum laut Projektvision) den letzten Eintrag erreichen und zur Einsatzwahl zurückkehren. Commit `Open the standings from the player header`.
4. **Abnahme** · `npm run check` und `npm run test:browser`. Start und Runde bei 1920 × 1080, 1280 × 720 und 390 × 844 mit dem Entwurf vergleichen. Zwei Spieler gleichzeitig, leere Sitzung, Konto und fremde Ansichten prüfen. Pull Request zur Prüfung öffnen.
