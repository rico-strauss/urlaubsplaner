PWA V6.1.4 - OneDrive AppFolder 404 Hotfix

Korrektur:
- GET /me/drive/special/approot initialisiert den App-Ordner vor jedem Lesen/Schreiben.
- 404 beim ersten Lesen von urlaubsplaner-state.json gilt als normaler Erststart.
- AnschlieÃŸend wird die Datei per PUT im AppFolder angelegt.
- Lokales MSAL 2.38.4, Client-ID, Redirect-URI, Fehlerhandling und ETag/If-Match bleiben erhalten.

Deployment: Alle erzeugten Dateien und den Ordner vendor ins Repository-Root hochladen.
