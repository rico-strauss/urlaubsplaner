PWA V6.2.1 Mobile LoginFix
Basis: Dienst_Urlaub_Freizeitplanung_HBG_Silberstraße_Mobile_PWA_LoginFix 1.html
Client-ID: 0cc72668-ae9a-4563-914a-a52c30426fb7
Authority: consumers
App: https://anett-strauss.github.io/Dienst_Urlaubsplanung_HBG_Silberstrasse/
SPA Redirect: https://anett-strauss.github.io/Dienst_Urlaubsplanung_HBG_Silberstrasse/redirect.html
MSAL 5.19.0 lokal im Repository-Root

Mobile Auth:
- installierte/Standalone-PWA: loginRedirect und acquireTokenRedirect
- normaler Browser: loginPopup und acquireTokenPopup
- Redirect-URI: redirect.html
- Logout: App-Root

Vor Update: JSON-Gesamtsicherung. Nach Upload: GitHub Actions abwarten und Cache/Service Worker bereinigen.
