class Component extends Seite {
constructor(p) { super(p); this.state = { open: -1, step: 0, f: 4 }; }
renderVals() {
const s = this.state, G = [[0, 1, 2, 3], [0, 2], [0, 3], [1], [0], [3], [0], [2], [1, 3], [3], [0, 1], [2], [0, 3], [0, 1], [2], [0, 3], [1], [2], [3], [1], [0, 3], [3], [0, 2], [0, 2], [3], [0]], set = (o) => () => this.setState(o), v = {};
G.forEach((g, i) => { v['v' + i] = s.f === 4 || g.includes(s.f); v['e' + i] = s.open === i; v['c' + i] = s.open === i ? 'op' : ''; v['t' + i] = set({ open: s.open === i ? -1 : i }); });
[0, 1, 2, 3, 4].forEach((k) => { v['f' + k] = s.f === k ? 'on' : ''; v['p' + k] = s.f === k; v['g' + k] = set({ f: k, open: -1 }); });
return { ...v, s0: s.step === 0, s1: s.step === 1, s2: s.step === 2, yes: set({ step: 2 }), nope: set({ step: 1 }) };
}
}
starte(Component);
