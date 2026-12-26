# Let’s do a Meeting

Fertige statische Website: HTML, CSS und etwas JavaScript, kein Build-Schritt nötig.
`index.html` liegt direkt im Hauptordner. Plesk holt das Repository und legt es im Webroot (`httpdocs`) ab.

## Seiten

- `index.html`: Startseite mit allen Methoden
- `kurs.html`: Kurs in 9 Schritten
- `unterstuetzung.html`: Mehr Unterstützung, mit sechs Projekten zum Aufklappen
- `methoden/`: eine Seite für jede der 26 Methoden
- `ratgeber/`: „Häufige Fragen zu Meetings“, eine Übersicht und zehn Artikel (englisch: `en/guide/`)
- `impressum.html` und `datenschutz.html`
- `en/`: alle Seiten auf Englisch, gleicher Aufbau (`en/index.html`, `en/course.html`, `en/support.html`, `en/methods/`, `en/imprint.html`, `en/privacy.html`)
- `about.html`, `methoden.html`, `kontakt.html`: leiten von den Adressen der alten Testseite weiter
- Ordner wie `werkstatt/` oder `newsletter/`: leiten von den Adressen der alten WordPress-Website weiter
- `sitemap.xml` und `robots.txt`: Seitenliste für Suchmaschinen

## Weitere Ordner

- `css/`: `style.css` gilt für alle Seiten, dazu eine Datei je Seitenart
- `js/`: `seite.js` gilt für alle Seiten, dazu `start.js`, `kurs.js` (englisch: `course.js`), `methode.js` und `unterstuetzung.js`
- `bilder/`: `…-start.webp` ist das Startbild, `…-film.webp` der Bildstreifen für die Animation. Die Fotos der Projekte heißen nach dem Projekt, zum Beispiel `open-tower-1.webp`
- `fonts/`: Schrift Heal the Web (MPL-2.0, siehe `fonts/LIZENZ.txt`)

## Gut zu wissen

- Texte lassen sich direkt in den HTML-Dateien ändern.
- Die Website setzt keine Cookies und lädt nichts von anderen Servern.
- Beide Sprachen haben eigene Dateien. Eine Textänderung auf Deutsch ändert die englische Seite nicht mit.
- Die E-Mail-Adresse steht als `mail [@] …` in den Dateien, `js/seite.js` macht daraus den Link.
- Notizen aus dem Kurs bleiben im Browser der Person (localStorage).
