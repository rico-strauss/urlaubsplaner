Urlaubsplaner V12.5.3 - Vollstaendiger Zustandsabgleich

Basis: beigefuegte V12.5.2.
Aenderungen: alle Top-Level-Bereiche werden in die Feld-Merge-Logik aufgenommen; lokale Aenderungen erhalten Feld-Zeitstempel beim Speichern; neue Geraete uebernehmen vollstaendigen Cloud-Zustand; ausstehende Aenderungen bleiben nach parallel laufenden Uploads vorgemerkt; neue Service-Worker-Version.

ACHTUNG: Vor Update auf BEIDEN Geraeten jeweils JSON-Gesamtsicherung erstellen. Zuerst das Geraet mit dem vollstaendigsten Datenstand synchronisieren, dann erst weitere Geraete. Automatische Konfliktauflosung ist kein Ersatz fuer Sicherungen. Nicht gleichzeitige Erstinitialisierung.

GitHub Pages: alle Dateien in das veroeffentlichte Root laden. Entra ID 0c69851d-0e41-457a-ad01-7966e0a05d68; SPA Redirect https://rico-strauss.github.io/urlaubsplaner/redirect.html.

Test: auf Geraet A Kontingent, Farbwert, Arbeitszeit, Ferien/Sondertag, Kalenderplan aendern; nach Sync Geraet B neu starten und Werte vergleichen; dann B -> A. Offline-Aenderung und Konflikte gesondert pruefen. Reale OneDrive-Tests nicht ausgefuehrt.
