---
titel: Nächste Session
status: aktiv
erstellt: 2026-12-28
tags: [session, übergabe]
---

# Nächste Session

Stand vom 2026-12-28. Gehört zu [[projects/quiz-poker/docs/Projektvision|Projektvision]], letztes Journal: [[projects/quiz-poker/docs/journal/Lernjournal Phase 4 - Spieltisch und Rangliste|Lernjournal Phase 4 - Spieltisch und Rangliste]].

## Stand bei Sessionende

- **Branch:** `main` (nach dem Merge von PR #45)
- **Offene PRs:** #44 Spieltisch für Startseite und Spielerrunde
- **Nicht committet:** nichts

## Vor dem Start

1. Codex im Projektordner starten. Für die Durchsicht von PR #44 den Arbeitszweig öffnen:

   ```bash
   cd ~/claude-ecosystem/projects/quiz-poker
   git switch feature/spieler-pult
   ```

## Wartet auf dich

- [ ] Gemeinsame Code-Durchsicht von [PR #44](https://github.com/Matzee3007/quiz-poker/pull/44) (blockiert: Merge von #44). GitHub meldet erfolgreiche Prüfung und keine Konflikte. Nach `npm run check` mit `/review` gegen `main` prüfen, Funde besprechen und erst danach übernehmen.
- [ ] Auf dem iPhone die Antwort mit eingeblendeter Tastatur prüfen (blockiert: nichts). Erwartet: Eingabefeld und „Bereit“ bleiben erreichbar.

- [ ] Alte Einladungs- und Passwort-Links neu verschicken (blockiert: nichts). Seit 2026-12-01 läuft quiz-poker unter
  `https://quiz-poker.matzee3007.workers.dev` (PR #39), Links auf `quiz-poker.quiz-poker.workers.dev` sind tot.
  - Befehl im eigenen Terminal, je Person: `npm run einladung` bzw. `npm run passwort-link`
  - Erwartet: Der gedruckte Link beginnt mit `https://quiz-poker.matzee3007.workers.dev`

## KI-Radar

- [ ] 2026-12-06 chrome-devtools-mcp einrichten: Claude sieht in der laufenden Web-App Konsole, Netzwerk, Performance-Traces und Barrierefreiheit; nur hier in `.mcp.json` mit fester Version statt `@latest` und `--isolated --no-usage-statistics --no-performance-crux` (Nutzungsdaten gehen sonst an Google), vorher im Repo von chrome-devtools-mcp `docs/configuration.md` lesen, ob `--isolated` wirklich ohne deine Anmeldungen läuft, und gegen Claude in Chrome und Playwright abgrenzen (https://github.com/ChromeDevTools/chrome-devtools-mcp)

## Womit es weitergeht

**Phase 4 – Spieleabend läuft.** Auf `main` ist die Startseite aus PR #35. Der neue Spieltisch für Start und Spielerrunde liegt in PR #44. Siehe das letzte Lernjournal und den Plan `docs/plaene/2026-12-28-spieler-pult.md` im Arbeitszweig.

Zuerst PR #44 durchsehen. Die Beispielrunde passte im lokalen Browser bei 1920 × 1080, 1280 × 720 und 390 × 844 ohne Scrollen. Der Planprüfer fand zwei Abweichungen vom Entwurf. Die Kopfzeile zeigt die laufende Runde ohne Gesamtzahl und der Schriftzug führt nicht zur Startseite. Der verschärfte Ranglistentest prüft den letzten Eintrag im sichtbaren Bereich und bestand. Die Rangliste ist für maximal acht Spieler ausgelegt.

Danach klären, ob der Spieleabend schon stattgefunden hat. Beobachtungen für den Feinschliff sammeln oder ein eigenes Quiz vorbereiten.

Offene Hinweise:

- Die Ansichten des Quiz-Masters, Editor und Konto sind am Handy noch nicht angepasst.
- Die Startseite mit Anmeldung auf dem neuen Spieltisch visuell prüfen.
- `worker/auth.test.ts` lief früher einmal in den Timeout von 5 Sekunden. Tritt das wieder auf, mit `fehler-diagnose` eingrenzen.
- `RanglisteLeiste.svelte` sucht die eigene Zeile ein zweites Mal (Review-Fund 10, bewusst gelassen).

Restpunkte als Vorschläge:

- Ungeprüft: Was sehen Spieler, wenn mitten im Spiel eine Grenze des kostenlosen Tarifs erreicht ist? Ein Wiederherstellen
  aus D1 einmal proben (aus [[Engineering for Vibe Coders - Auswertung]]).
- Test, dass ein Spieler vor der Auflösung keine Lösung über den WebSocket bekommt. Der Handy-Test prüft das nur an
  der Oberfläche (`not.toContainText("Canberra")`), nicht an den Nachrichten des Servers.
- Noch nicht geprüft aus dem Audit: Größe von Anfragen an Better Auth, Verlängerung der Raumlaufzeit durch wirkungslose
  Aktionen, Gesamtzahl gespeicherter Räume.
- `anfrage-zu-gross` sagt „Das Quiz ist zu groß“, auch bei Konto-Anfragen.
- Beim Start mit `/context` unter „Memory files“ nachsehen, ob Claude Code die `AGENTS.md` mitlädt (offen seit 2026-11-07).
- Ältere Restpunkte: doppelter Code in den Ansichten, Grenzen für Beitritte in einem Raum, `npm audit`, Ubuntu 26 in der
  CI, Verweis auf den Launcher in der Projektvision, Editor in mehreren Tabs, wrangler 4.164 verfügbar (installiert 4.157).

Im Blick behalten: Die Sitzungsabfrage braucht im Betrieb zum Teil mehr als 10 ms CPU (Nachmessungen in
[[projects/quiz-poker/docs/adr/0005-konten-mit-einladung-ohne-e-mail|ADR 0005]]). Treten Fehler 1102 auf, zuerst
`session.cookieCache` von Better Auth prüfen. Die GitHub Action `cron-pruefen` meldet einen ausgefallenen Lösch-Lauf als
roten Workflow.

**Aus dem Ecosystem (2026-11-17): MIT-Lizenz.** Das Repo ist seit 2026-11-16 öffentlich (siehe [[docs/GitHub-Profil|GitHub-Profil]]).
Eine `LICENSE` mit MIT-Lizenz im Wurzelordner anlegen, als Rechteinhaber `Matzee3007` (kein Klarname, Entscheidung im
GitHub-Profil), dazu in der README einen kurzen Abschnitt „Lizenz“. Eigener kleiner PR.

**Aus dem Ecosystem (2026-12-01): KI-Idee „Fragen-Workflow“** (aus einer Stellenanzeige als Lernkarte, Begriffe im
[KI-Kompass](https://claude.ai/artifact/3bW7k5dqcdV2GaVUJp6izD)). Die KI schlägt im Editor Fragen zu einem Thema vor, ein zweiter Schritt prüft sie (Fakten,
Schwierigkeit, Format), der Quizmaster gibt jede einzeln frei. Neue Fragen werden per Vektorsuche gegen die Sammlung auf
Doppelte geprüft, z. B. mit Cloudflare Vectorize. Lernziele: Workflow statt Agent, Human-in-the-Loop, Guardrails,
Embeddings, Vektordatenbank, Metadatenfilter. Die Seite ist öffentlich: Kosten- und Ratenlimit, Kennzeichnung
„KI-generiert“ (siehe [[KI-Wissen - Auswertung]]). Nur eine Idee: erst fragen, ob sie in Phase 4 passt, dann `/grill-with-docs`.

### Aus dem Ecosystem (2026-12-02): Stack-Pakete und `checks.sh`

Eigener kleiner PR, gern vor dem nächsten Schritt der Phase ([[0032-stack-pakete-als-lokaler-marktplatz|ADR 0032]], Plan [[docs/plaene/2026-12-02-stack-pakete|Stack-Pakete]]).

- [ ] In `.claude/settings.json` die Pakete einschalten (Block `enabledPlugins` anlegen oder ergänzen):

  ```json
  "enabledPlugins": {
    "web-ts@ecosystem-stacks": true
  }
  ```
- [ ] `checks.sh` nachrüsten (Regel „Erst das Skript, dann die KI“): `~/claude-ecosystem/vorlagen/projekt/checks.sh` kopieren, den Platzhalter durch `npm run check` ersetzen, `bash checks.sh` muss mit `checks.sh: alles grün` enden. In `CLAUDE.md` unter „Befehle“ nennen; läuft in der CI ein eigener Prüfbefehl, dort ebenfalls `bash checks.sh` nehmen.
- [ ] Prüfen: neue Session im Projekt starten, eine `.ts`- oder `.svelte`-Datei ändern lassen, die Statusmeldung „Prettier und ESLint prüfen die Datei …“ erscheint.

## Passende Skills

- `plan-schreiben`: Feinschliff nach dem Spieleabend planen
- `tdd`: Änderungen an Regeln und Server testgetrieben bauen
- `fehler-diagnose`: falls beim Spieleabend etwas kaputt war
