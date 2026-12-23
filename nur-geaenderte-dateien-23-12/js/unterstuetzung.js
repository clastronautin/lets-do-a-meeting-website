class Component extends Seite {
constructor(p) { super(p); this.state = { open: -1, foto: 0 }; }
// Liegt der geöffnete Kasten zu weit unten im Fenster, rückt die Seite ein Stück nach
zeige(ev) {
const kachel = ev && ev.target && ev.target.closest && ev.target.closest('article');
if (!kachel) return;
setTimeout(() => {
const kasten = kachel.parentElement.querySelector('.det:not([hidden])');
if (!kasten) return;
const oben = kasten.getBoundingClientRect().top, hoch = window.innerHeight;
if (oben > hoch * 0.55) window.scrollBy({ top: oben - hoch * 0.25, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}, 60);
}
renderVals() {
const s = this.state, v = {}, set = (o) => () => this.setState(o);
// Anzahl der Fotos je Projekt
[5, 13, 8, 10, 10, 11].forEach((n, i) => {
v['e' + i] = s.open === i; v['c' + i] = s.open === i ? 'op' : ''; v['t' + i] = (ev) => { this.setState({ open: s.open === i ? -1 : i, foto: 0 }); if (s.open !== i) this.zeige(ev); };
for (let j = 0; j < n; j += 1) { const da = j === (s.open === i ? s.foto : 0); v['z' + i + '_' + j] = da; v['k' + i + '_' + j] = da ? 'on' : ''; v['w' + i + '_' + j] = set({ foto: j }); }
});
return v;
}
}
starte(Component);
