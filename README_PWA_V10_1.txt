URLAUBSPLANER V10.1 - FELDGENAUE SYNCHRONISATION

Basis: Urlaubsplaner_FINAL_VERSION_P1_Feldgenau 3.html + stabile PWA 6.1.4
Version: 10.1.0

Korrekturen:
- Platzhalter HIER_CLIENT_ID_DER_ENTRA_APP_EINTRAGEN vollständig entfernt.
- Client-ID fest in config.js: 0c69851d-0e41-457a-ad01-7966e0a05d68
- Personal und Config werden rekursiv pro Feld versioniert und zusammengeführt.
- Kontingente aller Jahre sind Teil von personal.kontingente und werden feldgenau synchronisiert.
- Name, Bundesland, Jahr, Arbeitszeit, Arbeitstage, Tagesstunden, regionale Feiertage, TV-Regeln, Folgejanuar und Farben werden feldgenau synchronisiert.
- Kalenderkonfiguration (Ferien/Sondertage) wird feldgenau synchronisiert.
- Planung wird weiterhin pro Datum synchronisiert.
- ETag/If-Match und HTTP-412-Retry bleiben aktiv.
- AppFolder wird vor Dateizugriff initialisiert.
- Lokales MSAL 2.38.4, SHA-256 04cc3cecb337e7a8a1f29abcbfa7b58f25ffc7f25a61c8841d1ea867ac379cad

Deployment: alle Dateien einschließlich vendor/msal-browser.min.js ins Repository-Root hochladen.
