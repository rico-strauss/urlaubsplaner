Urlaubsplaner PWA V12.6 | Basis: V12.5.5.2 (bereitgestellte Einzeldateien)

Neu: zwei getrennte, dauerhaft sichtbare Authentifizierungsbuttons (Anmelden gruen, Abmelden rot), jeweils deaktiviert wenn nicht nutzbar; Kalender-App-Icon 192/512 px; Intervallauswahl 5, 10, 15, 30, 60 Sekunden oder nur manuell. Standard: 15 Sekunden, Speicherung lokal pro Browser/Geraet. Wechsel startet den Timer ohne Neuladen neu.

Unveraendert: OneDrive-Sync-Button, Cloud-Pull beim Login, PC-Master, Microsoft Entra-ID, Redirect, Kalender, Kontingente, persoenliche Einstellungen, Farben, Druck und JSON-Sicherung.

Wichtig: Intervallauswahl ist geraetespezifische lokale Einstellung; sie wird absichtlich nicht als Planungsfeld nach OneDrive uebertragen. Browser koennen Timer im Hintergrund drosseln.

Veroeffentlichung: zuerst JSON-Gesamtsicherung auf PC und Smartphone erstellen; ALLE Dateien aus diesem ZIP ins GitHub-Pages-Verzeichnis kopieren, alte PWA-Dateien im Root entsprechend ersetzen. Danach auf beiden Geraeten neu laden und Login, Logout, manuelle/automatische Synchronisierung und Kontingente pruefen. Keine Live-Graph- oder Android-Firefox-Tests in dieser Umgebung.
