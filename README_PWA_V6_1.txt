GEHÄRTETE PWA V6.1

Basis: Urlaubsplaner_FINAL_VERSION.html
MSAL: @azure/msal-browser 2.38.4, lokal gebündelt
SHA-256 vendor/msal-browser.min.js: 04cc3cecb337e7a8a1f29abcbfa7b58f25ffc7f25a61c8841d1ea867ac379cad
Client-ID: 0c69851d-0e41-457a-ad01-7966e0a05d68
Kanonische SPA Redirect URI: https://rico-strauss.github.io/urlaubsplaner/
Graph: User.Read + Files.ReadWrite.AppFolder
Cloud-Datei: urlaubsplaner-state.json

Härtung:
- Kein CDN-Fallback; MSAL muss lokal erfolgreich laden.
- PublicClientApplication erst nach lokalem Scriptload.
- initialize() wird vor handleRedirectPromise() abgewartet.
- Redirect-Ergebnis wird ausgewertet und Account aktiv gesetzt.
- Silent Token vor initialem OneDrive-Pull.
- Desktop Popup, Smartphone Redirect, Popup-Fehler mit Redirect-Fallback.
- Nur eine Redirect-Strategie; redirect.html ist nicht Teil dieses Pakets.
- Service Worker precacht die lokale MSAL-Datei.

Deployment: Alle Dateien einschließlich vendor/msal-browser.min.js ins Repository-Root hochladen. Entra benötigt exakt die oben genannte URI als SPA Redirect URI.
