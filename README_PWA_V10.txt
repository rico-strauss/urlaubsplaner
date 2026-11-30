URLAUBSPLANER V10 - PWA AUF BASIS 6.1.4

Fachliche Basis: Urlaubsplaner_V10.html
PWA-Basis: stabile 6.1.4
Version: 10.0.0-pwa.1

Enthalten:
- vollständige V10-Fachlogik, Jahreswechsel, A3-Druck, Statistik, Ferien/Feiertage
- lokales @azure/msal-browser 2.38.4
- SHA-256: 04cc3cecb337e7a8a1f29abcbfa7b58f25ffc7f25a61c8841d1ea867ac379cad
- Client-ID: 0c69851d-0e41-457a-ad01-7966e0a05d68
- Redirect URI: https://rico-strauss.github.io/urlaubsplaner/
- Microsoft Graph User.Read + Files.ReadWrite.AppFolder
- AppFolder-Initialisierung vor Lesen/Schreiben
- Erststart-404 wird als fehlende Cloud-Datei behandelt
- ETag/If-Match-Konfliktschutz für zwei Geräte
- Desktop-Popup, Smartphone-Redirect, Silent Auto-Login
- lokaler Offline-Cache und neue Service-Worker-Version

Deployment: index.html, config.js, manifest.webmanifest, sw.js und vendor/msal-browser.min.js ins Root von rico-strauss/urlaubsplaner hochladen.
Vor Update: JSON-Gesamtsicherung und GitHub-Sicherung erstellen.
