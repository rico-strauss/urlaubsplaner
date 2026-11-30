PWA V6.1.3 - VOLLPRÜFUNG UND ROBUSTES FEHLERHANDLING

Behoben/ergänzt:
- graphAuthUI und Button-Handler vollständig vorhanden
- Sperre gegen parallele Login-/Logout-Interaktionen
- verständliche Fehlerdialoge mit Fehlercode, Hinweis und technischen Details
- Zeitlimits: Silent Token 30 s, Graph 45 s, interaktiver Login 120 s
- Offline-Erkennung vor Anmeldung und Graph-Zugriff
- Popup-Fallback auf Redirect
- kontrollierte Behandlung von interaction_required/login_required/consent_required
- Graph-HTTP-Status und Antworttext werden erhalten
- AbortController für hängende Graph-Anfragen
- sichtbare Sync-Fehler, lokale Änderungen bleiben ausstehend
- Fehlerbehandlung für Initialisierung, Schulferien und unbehandelte Promises
- neue Service-Worker-Cache-Version

Unverändert:
Client-ID 0c69851d-0e41-457a-ad01-7966e0a05d68
Redirect URI https://rico-strauss.github.io/urlaubsplaner/
Lokales MSAL 2.38.4 SHA-256 04cc3cecb337e7a8a1f29abcbfa7b58f25ffc7f25a61c8841d1ea867ac379cad
