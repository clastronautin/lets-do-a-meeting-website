# Let’s do a Meeting

Fertige statische Website: HTML, CSS und etwas JavaScript, kein Build-Schritt nötig.
`index.html` liegt direkt im Hauptordner. Plesk holt das Repository und legt es im Webroot (`httpdocs`) ab.

## Seiten

- `index.html`: Startseite mit allen Methoden
- `kurs.html`: Kurs in 9 Schritten
- `unterstuetzung.html`: Mehr Unterstützung
- `methoden/`: eine Seite für jede der 26 Methoden
- `impressum.html` und `datenschutz.html`
- `about.html`, `methoden.html`, `kontakt.html`: leiten von den Adressen der alten Testseite weiter

## Weitere Ordner

- `css/`: `style.css` gilt für alle Seiten, dazu eine Datei je Seitenart
- `js/`: `seite.js` gilt für alle Seiten, dazu `start.js`, `kurs.js` und `methode.js`
- `bilder/`: `…-start.webp` ist das Startbild, `…-film.webp` der Bildstreifen für die Animation
- `fonts/`: Schrift Heal the Web (MPL-2.0, siehe `fonts/LIZENZ.txt`)

## Gut zu wissen

- Texte lassen sich direkt in den HTML-Dateien ändern.
- Die Website setzt keine Cookies und lädt nichts von anderen Servern.
- Notizen aus dem Kurs bleiben im Browser der Person (localStorage).
