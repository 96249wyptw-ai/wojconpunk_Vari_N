# wojconpunk – Variante N (FBÄM)

Neuauflage von wojcon.de nach dem Konzept 2027. Das Original liegt unverändert im Repository `wojconpunk`.

Was hier anders ist:
- Kernsatz oben: „Lean ist gesunder Menschenverstand. Ich bringe ihn zurück in deine Halle.“
- Durchgehend Du-Form (Impressum und Datenschutz bleiben beim Sie).
- Call to Action überall: „Lade mich in deine Halle ein“ (Hallenrundgang / Muda-Walk).
- Neuer Abschnitt FBÄM (`#fbaem`): DOWNTIME-Poster, das N als Kern, FBAM am Beispiel der Vier-Tage-Woche.
- 9001 nur noch als Zusatz, Angebot mit Hallenrundgang, Einstiegspaket (3.750 €, BAFA-förderfähig) und „nach Absprache“.
- Downloads liegen auf timwood.de, hier nur ein Verweis.

---

# wojconpunk

Website von WOJcon – Lean- & Prozessberatung, Jörg Wojtun (Bonn / Rheinland).
**Bleistift. Papier. Taten.**

Statische Seite ohne Build-Schritt: `index.html` im Browser öffnen oder den Ordner auf einen beliebigen Webserver legen.

## Aufbau

- `index.html` – Startseite (One-Pager)
- `assets/wojcon.css` – Styles der Startseite
- `assets/fonts/` – Anton und Anonymous Pro, lokal eingebunden (SIL Open Font License, Lizenztexte liegen daneben)
- `assets/fonts.css` – Raleway (CI-Schrift, eingebettet)
- `.htaccess` – erzwingt HTTPS und www: alles wird per 301 auf https://www.wojcon.de weitergeleitet
- `assets/musiktipps.js` – Musiktipp-Rotation (ca. 5 Songs, zufällig je Seitenaufruf): nur diese Datei ändern und hochladen
- `assets/brand/` – Figürchen-Ablauf und Logo-Konstruktion (Vektor, aus der CI)
- `downloads/` – kostenlose TIMWOOD-Academy-Vorlagen
- `production-rebels/`, `timwood/` – Seiten der Netzwerkprojekte
- `docs/` – E-Mail-Signatur
- `llms.txt`, `robots.txt`, `sitemap.xml` – Suchmaschinen & KI-Crawler

Keine Cookies, kein Tracking, keine externen Schriften oder Karten.
