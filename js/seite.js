// Let’s do a Meeting: kleine Laufzeit für Auswahl, Dialog, Kurs und die Bildfilme.
// data-if: nur sichtbar, wenn der Wert wahr ist | data-t: Text | data-b: Attribute | data-for: Liste | data-click, data-change: Aktionen
const lies = (pfad, werte) => pfad.split('.').reduce((a, k) => (a == null ? a : a[k]), werte);
const fuelle = (text, werte) => text.replace(/\{([^{}]+)\}/g, (_, p) => lies(p, werte) ?? '');
class Seite {
  constructor(props) { this.props = props || {}; }
  setState(neu) { this.state = { ...this.state, ...(typeof neu === 'function' ? neu(this.state) : neu) }; this.zeichne(); }
  zeichne() {
    const w = this.werte = this.renderVals();
    document.querySelectorAll('[data-if]').forEach((e) => { e.toggleAttribute('hidden', !e.dataset.if.split(' ').every((b) => lies(b, w))); });
    document.querySelectorAll('[data-t]').forEach((e) => { const t = fuelle(e.dataset.t, w); if (e.textContent !== t) e.textContent = t; });
    document.querySelectorAll('[data-b]').forEach((e) => e.dataset.b.split('|').forEach((x) => {
      const i = x.indexOf('='), name = x.slice(0, i), v = fuelle(x.slice(i + 1), w);
      if (name === 'value') { if (e.value !== v) e.value = v; } else if (e.getAttribute(name) !== v) e.setAttribute(name, v);
    }));
    document.querySelectorAll('template[data-for]').forEach((t) => {
      const liste = lies(t.dataset.for, w) || [], stand = JSON.stringify(liste);
      if (t.stand === stand) return;
      t.stand = stand;
      while (t.nextElementSibling && t.nextElementSibling.hasAttribute('data-z')) t.nextElementSibling.remove();
      const neu = document.createDocumentFragment();
      liste.forEach((z) => {
        const teil = t.content.cloneNode(true), hier = { ...w, [t.dataset.as]: z };
        teil.querySelectorAll('*').forEach((e) => { [...e.attributes].forEach((a) => { if (a.value.includes('{')) a.value = fuelle(a.value, hier); }); e.childNodes.forEach((k) => { if (k.nodeType === 3) k.data = fuelle(k.data, hier); }); });
        [...teil.children].forEach((e) => e.setAttribute('data-z', ''));
        neu.append(teil);
      });
      t.after(neu);
    });
  }
}
const starte = (Klasse) => {
  const seite = new Klasse({});
  seite.zeichne();
  if (seite.componentDidMount) seite.componentDidMount();
  document.addEventListener('click', (ev) => {
    const e = ev.target.closest('[data-click]');
    if (!e) return;
    lies(e.dataset.click, seite.werte)(ev);
    // Ist der Knopf danach verschwunden, geht der Fokus an die nächste passende Stelle
    if (!e.getClientRects().length) {
      const kasten = e.closest('.det'), raum = e.closest('.say, .g, .ku'), ziel = kasten ? kasten.previousElementSibling.querySelector('.bx') : raum && [...raum.querySelectorAll(raum.matches('.ku') ? '[role=alert] button, .sch h2' : raum.matches('.g') ? '.bx.op, .bx' : 'button, a')].find((x) => x.getClientRects().length);
      if (ziel) { if (ziel.tagName === 'H2') ziel.tabIndex = -1; ziel.focus({ preventScroll: true }); }
    }
  });
  document.addEventListener('input', (ev) => { const e = ev.target.closest('[data-change]'); if (e) lies(e.dataset.change, seite.werte)(ev); });
};
// Bildfilme: Zuerst steht das Startbild. Der Bildstreifen lädt erst, wenn er gebraucht wird, und spielt dann ab.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const spiele = (bild) => {
    if (!bild || bild.dataset.laedt) return;
    bild.dataset.laedt = '1';
    const streifen = new Image();
    streifen.onload = () => {
      bild.setAttribute('width', '6160');
      bild.setAttribute('href', bild.dataset.film);
      requestAnimationFrame(() => requestAnimationFrame(() => bild.classList.add('film')));
    };
    streifen.onerror = () => { delete bild.dataset.laedt; };
    streifen.src = bild.dataset.film;
  };
  document.querySelectorAll('.mini image[data-film]').forEach((bild) => {
    const kasten = bild.closest('a, button');
    ['pointerenter', 'focus', 'click'].forEach((art) => kasten.addEventListener(art, () => spiele(bild)));
  });
  const schau = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { spiele(x.target.querySelector('image[data-film]')); schau.unobserve(x.target); } }), { rootMargin: '0px 0px -80px' });
  document.querySelectorAll('.dsp').forEach((e) => {
    schau.observe(e);
    // Mit der Maus darüber läuft der Film noch einmal
    e.addEventListener('pointerenter', () => { const b = e.querySelector('image.film'); if (b) { b.classList.remove('film'); b.getBoundingClientRect(); b.classList.add('film'); } });
  });
})();
// E-Mail-Adresse: steht in den Dateien nur als „name [@] domain“, damit einfache Bots sie nicht einsammeln. Erst hier wird daraus ein Link.
document.querySelectorAll('a[data-post]').forEach((a) => {
  const adresse = a.textContent.replace(' [@] ', '@');
  a.href = 'mail' + 'to:' + adresse;
  if (a.dataset.post === 'offen') a.textContent = adresse;
});
