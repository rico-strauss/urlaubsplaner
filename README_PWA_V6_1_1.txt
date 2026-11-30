PWA V6.1.1 - ANMELDEBUTTON HOTFIX

Behoben: Den sichtbaren Buttons #btnSignIn und #btnSignOut fehlten in V6.1 die click-Event-Handler. Dadurch erschien beim Betätigen von „Microsoft anmelden“ keine Reaktion.

V6.1.1 bindet jetzt:
- #btnSignIn -> graphSignIn()
- #btnSignOut -> graphSignOut()
- sichtbare Fehlerausgabe über toast() und console.error()

Unverändert gehärtet:
- lokales @azure/msal-browser 2.38.4
- SHA-256 04cc3cecb337e7a8a1f29abcbfa7b58f25ffc7f25a61c8841d1ea867ac379cad
- Client-ID 0c69851d-0e41-457a-ad01-7966e0a05d68
- Redirect URI https://rico-strauss.github.io/urlaubsplaner/
- Graph Files.ReadWrite.AppFolder + User.Read
- ETag/If-Match Zwei-Geräte-Konfliktschutz
