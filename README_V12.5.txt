Urlaubsplaner PWA V12.5 - 10.12.2026

Grundlage: Urlaubsplaner_V10_GT_Farbe_REPARIERT.html (Planungslogik)
PWA/Auth-Basis: Neue Mobile-LoginFix PWA V6.2.1 (MSAL 5.19.0, Redirect-Bridge, Manifest, Service Worker)

Entra Client-ID: 0cc72668-ae9a-4563-914a-a52c30426fb7
Authority: consumers
SPA Redirect: https://anett-strauss.github.io/Dienst_Urlaubsplanung_HBG_Silberstrasse/redirect.html
Root: https://anett-strauss.github.io/Dienst_Urlaubsplanung_HBG_Silberstrasse/
Graph-Berechtigung: Files.ReadWrite.AppFolder
Cloud-Datei: urlaubsplaner-state.json

V12.5 verwendet die bereitgestellte HTML als führende Planungsansicht. Die Mehrpersonen-Dienstplanoberfläche der V6.2.1 ist NICHT integriert; die HTML-Vorlage enthält diese Funktion nicht.

Installation: 1. Vorher Gesamtsicherung JSON erstellen. 2. ZIP entpacken, Dateien ins GitHub-Pages-Repository-Root kopieren. 3. Deployment abwarten. 4. App auf PC/Android neu laden, bei Bedarf alten Service Worker/Cache entfernen. 5. MSAL-Anmeldung und OneDrive-Sync auf beiden Geräten prüfen.

Tests: JavaScript-Syntax und Paketstruktur statisch prüfbar. Live-Authentifizierung, Graph-Berechtigung, Offline-Sync und reale Android-PWA erfordern Gerätetests. Vor Produktivbetrieb nicht ohne Sicherung aktualisieren.
