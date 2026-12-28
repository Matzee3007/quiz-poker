---
titel: Lernjournal Phase 4 - Spieltisch und Rangliste
status: aktiv
phase: 4
erstellt: 2026-12-28
tags: [lernjournal, phase-4, svelte, css, playwright, git]
---

# Lernjournal Phase 4: Spieltisch und Rangliste

Fortsetzung von [[projects/quiz-poker/docs/journal/Lernjournal Phase 4 - Startseite als Spieltisch|Lernjournal Phase 4 - Startseite als Spieltisch]]. Gehört zu [[projects/quiz-poker/docs/Projektvision|Projektvision]].

## Erledigt

- [x] Startseite mit Beitrittsformular auf dem Spieltisch, am Handy vor der Spielidee. Schrift lokal eingebunden (Commits `b800957`, `c0c2e29`).
- [x] Spielerrunde mit Chipwahl, Regler, Gewinnvorschau, Wartephase und Antwort (Commit `7ea0565`).
- [x] Rangliste mit Platz, Chipstand und Spielstatus als Dialog. Test mit acht Spielern bis zum letzten Eintrag (Commits `7beb82f`, `6be0f3a`).
- [x] [PR #44](https://github.com/Matzee3007/quiz-poker/pull/44) eröffnet. GitHub meldet erfolgreiche Prüfung und keine Konflikte.
- [x] Lokal 394 Projekttests und 15 Browserfälle bestanden. Nach der Verschärfung den Ranglistentest einzeln wiederholt.
- [x] Start, Einsatz, Warten, Frage und bestätigte Antwort bei 1920 × 1080, 1280 × 720 und 390 × 844 mit zwei Spielern gemessen. Die Beispielrunde passte jeweils ohne Scrollen. Screenshots unter `/private/tmp/quiz-poker-pult/app-*`.
- [x] Zwei Spieler gleichzeitig, leere Sitzung, Konto und Beitritt über Raumcode und Link geprüft. Die Tests für die Spieleransicht prüfen fremde Einsätze und Lösungen. Der Handytest prüft, dass „Canberra“ bis zur Auflösung verborgen bleibt.
- [ ] Gemeinsame Code-Durchsicht und Übernahme von PR #44.

## Entscheidungen

| Art | Entscheidung | Warum | Wer |
|---|---|---|---|
| Design | Dunkle Studiobühne im Stil „Pult“ aus Musik-App, mit grünem Filz und Pokerchips | Das Spiel soll auf dem Monitor und am Handy übersichtlich sein | Entwickler |
| Design | Die erste breite Fassung verwerfen und die Einsatzwahl auf dem Tisch zentrieren | Die getrennten Spalten wirkten auf einem 16:9-Monitor zu weit auseinander | Entwickler |
| Produkt | Beitritt am Handy zuerst, Schnellwahl vor dem Regler, bestätigten Einsatz bis zur Frage ändern können | Gäste sehen die nächste Aktion und den bestätigten Betrag | Entwickler |
| Produkt | Platz neben dem Chipstand und Rangliste per Knopf. Test mit acht Spielern | Das ist die Obergrenze der Partie. Der Entwurf mit 14 Namen zeigte das Scrollen | Entwickler |
| Technik | Barlow Semi Condensed lokal ausliefern | Die App braucht für die Schrift keinen externen Abruf | Entwickler |
| Design | Kopf zeigt „Runde 1“, Schriftzug bleibt ohne Link, Antwortknöpfe heißen „Bereit“ und „Bereit lösen und ändern“ | Die Spieleransicht enthält keine Gesamtrundenzahl. Die bisherigen Aktionen und Begriffe bleiben erhalten | ungefragt |
| Produkt | Spielstatus in die Rangliste integrieren | Wer schon gesetzt hat oder bereit ist, bleibt sichtbar | Entwickler |

## Befehle: Prüfen und veröffentlichen

```bash
npm run check
npm run test:browser -- --timeout=30000
npm run test:browser -- --project chromium -g 'Desktop:' --timeout=20000
git diff --check origin/main...HEAD
gh pr view 44 --json state,mergeable,statusCheckRollup
```

- `npm run check` prüft Code, Format, Typen, Tests und Build.
- `npm run test:browser` spielt die Abläufe mit Playwright durch. Der zweite Aufruf prüft gezielt die Rangliste.
- `git diff --check` findet Leerzeichenfehler im Branch.
- `gh pr view` zeigt den Stand der GitHub-Prüfung und mögliche Konflikte.

## Neu gelernt

### Auswahl und Bestätigung

Der Regler zeigt eine Auswahl. Erst die Antwort des Servers bestätigt den Einsatz. Im Test setzt Sophie 50, ändert auf 10 und wählt später 25 ohne Bestätigung. Bei der Frage müssen weiterhin 10 Chips stehen.

### Sichtbar im Dokument oder auf dem Bildschirm

Playwright kann ein Element als sichtbar einstufen, obwohl es außerhalb eines scrollbaren Ausschnitts liegt. Der Ranglistentest scrollt deshalb zum letzten Namen und prüft mit `toBeInViewport({ ratio: 1 })`, dass er vollständig im Blickfeld liegt.

## Fehler und Lösungen

### `EPERM: operation not permitted`

- **Wo:** Lokaler Serverstart für Playwright.
- **Ursache:** Cloudflare wollte Protokolle und Entwicklungsregistrierung außerhalb der erlaubten Ordner schreiben.
- **Lösung:** `WRANGLER_LOG_PATH` und `CLOUDFLARE_DEV_REGISTRY_PATH` für den Prüflauf auf temporäre Pfade setzen.
- **Prüfen:** Der Server startete und Playwright erreichte den Browserstart.

### `Abort trap: 6`

- **Wo:** WebKit beim Handytest.
- **Ursache:** Der Browser brach in der Sandbox beim Start ab. Die genaue interne Ursache blieb offen.
- **Lösung:** Den lokalen Browserlauf mit Freigabe außerhalb der Sandbox starten.
- **Prüfen:** Alle drei Handyfälle bestanden.

### `Permission denied (publickey)`

- **Wo:** Upload von `feature/spieler-pult`.
- **Ursache:** Der Schlüssel für die Git-Verbindung war in der Sandbox nicht verfügbar.
- **Lösung:** Die Anmeldung von `gh` für die verschlüsselte Webverbindung verwenden.
- **Prüfen:** GitHub nahm den Branch an und eröffnete PR #44.

### Einsatzknopf unterhalb des Bildschirms

- **Wo:** Erste Bildschirmprüfung der App bei 1280 × 720.
- **Ursache:** Beim Entfernen alter Stile fehlte die waagerechte Anordnung der Chips. Die Seite war 815 Pixel hoch.
- **Lösung:** Die Schnellwahl wieder als flexible Reihe anordnen.
- **Prüfen:** Die erneute Messung ergab 720 Pixel Höhe. Der Knopf und der Hinweis darunter waren sichtbar.

## Aus dem Chat

-

## Offene Fragen

- Soll die Kopfzeile später die Gesamtzahl der Runden zeigen? Dafür braucht die Spieleransicht diese Angabe.
- Wie verhält sich die Antwort mit eingeblendeter Tastatur auf dem echten iPhone?

## Nächste Schritte

1. PR #44 gemeinsam durchsehen und die Funde besprechen.
2. Nach Freigabe und erfolgreicher GitHub-Prüfung übernehmen. Die Bedienung auf dem iPhone prüfen.
