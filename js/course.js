class Component extends Seite {
constructor(p) { super(p); this.state = { s: 0, max: 0, bsp: false, w: {}, d: {}, sp: 0 }; }
componentDidMount() {
try { const x = JSON.parse(window.localStorage.getItem('ldm-kurs') || 'null'); const art = (performance.getEntriesByType('navigation')[0] || {}).type; if (x && x.d) { const s = x.hier || art === 'reload' ? x.s || 0 : 0; window.localStorage.setItem('ldm-kurs', JSON.stringify({ s, max: x.max || 0, w: x.w || {}, d: x.d })); this.setState({ s, max: x.max || 0, w: x.w || {}, d: x.d, sp: 1, zurueck: true }); } } catch (e) { this.setState({ sp: 2 }); }
document.addEventListener('click', (ev) => { if (!ev.target.closest || !ev.target.closest('.spr a[hreflang]')) return; const { s, max, w, d } = this.state; if (max || Object.keys(d).length || Object.keys(w).length) try { window.localStorage.setItem('ldm-kurs', JSON.stringify({ s, max, w, d, hier: 1 })); } catch (e) { /* ohne Speicher beginnt die andere Sprache vorn */ } }, true);
}
sichern() {
clearTimeout(this.uhr);
this.uhr = setTimeout(() => { const { s, max, w, d, sp } = this.state; let n = 1; try { window.localStorage.setItem('ldm-kurs', JSON.stringify({ s, max, w, d })); } catch (e) { n = 2; } if (n !== sp) this.setState({ sp: n }); }, 150);
}
async kopieren(text, k) {
let ok = false;
try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { ok = false; }
this.setState({ [k]: ok ? 'Copied. You can paste the text now.' : 'Copying didn’t work here. Select the text and copy it by hand.' });
}
renderVals() {
const RG = ["We start and end on time.", "In remote meetings, everyone has their camera on.", "Nobody answers emails on the side.", "Our phones stay switched off."], RQ = ["Did we keep our goal in view?", "Did the methods work?", "Do we need other roles?", "Are we happy with the tech?", "Do we still need this meeting?"], O = ["Face-to-face", "Remote", "Hybrid"], F = ["warum", "ziel", "nicht", "gefuehl", "wo", "mit", "wer", "frist", "rf", "rd", "rt", "regel", "wacht", "dokuw", "dokuo", "tech", "test", "rueck", "name", "wann", "a0", "m0", "t0", "a1", "m1", "t1", "a2", "m2", "t2", "a3", "m3", "t3", "a4", "m4", "t4", "a5", "m5", "t5"];
const st = this.state, d = st.d, w = st.w, up = (o) => this.setState(o), ein = (o) => { this.setState(o); this.sichern(); };
const geh = (n, scroll) => () => { ein({ s: n, max: Math.max(st.max, n), frage: false, meldung: '', meldung2: '' }); if (scroll) setTimeout(() => { const e = document.getElementById('kurs'); if (e) e.scrollIntoView({ block: 'start' }); }, 30); };
const set = {}, dv = {};
F.forEach((k) => { dv[k] = d[k] || ''; set[k] = (e) => { const v = e.target.value; ein((x) => ({ d: { ...x.d, [k]: v } })); }; });
const on = {}, ist = {}, nimm = {}, N = { f: 3, e: 3, g: RG.length, q: RQ.length, c: 3 };
Object.keys(N).forEach((k) => { for (let i = 0; i < N[k]; i++) { const viele = 'gqc'.includes(k), a = viele ? (w[k] || []).includes(i) : w[k] === i; on[k + i] = a ? 'on' : ''; ist[k + i] = a; nimm[k + i] = () => ein({ w: { ...w, [k]: viele ? (a ? w[k].filter((x) => x !== i) : [...(w[k] || []), i]) : (a ? null : i) } }); } });
const I6 = [0, 1, 2, 3, 4, 5], da = I6.map((i) => !!(dv['a' + i] || dv['m' + i] || dv['t' + i]));
const ag = I6.filter((i) => da[i]).map((i) => [dv['a' + i], dv['m' + i], parseInt(dv['t' + i], 10) || 0]);
const agt = (l, kurz) => l.map((x) => [x[0], !kurz && x[1] && (x[0] ? '(' + x[1] + ')' : x[1]), x[2] ? x[2] + ' min.' : ''].filter(Boolean).join(' ')).filter(Boolean).join('\n');
const min = ag.reduce((a, x) => a + x[2], 0), ort = w.f == null ? '' : O[w.f], zus = (...l) => l.filter(Boolean).join('\n');
const liste = (k, L, eigen) => zus(...(w[k] || []).slice().sort().map((i) => L[i]), eigen);
const rollen = zus(...[['Facilitation', dv.rf], ['Documentation', dv.rd], ['Tech support', dv.rt]].filter((x) => x[1]).map((x) => x.join(': ')));
const mein = { warum: dv.warum, ziel: dv.ziel, nicht: dv.nicht, ort: [ort, dv.wo].filter(Boolean).join(', '), gefuehl: dv.gefuehl, mit: dv.mit, ablauf: agt(ag), wer: dv.wer, rollen, regel: zus(liste('g', RG, dv.regel), dv.wacht && 'Reminder by: ' + dv.wacht), doku: zus(dv.dokuw, dv.dokuo), tech: zus(dv.tech, dv.test && 'Test: ' + dv.test), rueck: liste('q', RQ, dv.rueck) };
const bA = [["Presentation and feedback", "I like, I wish", 35], ["Individual revision", "", 15], ["Decision", "", 45]], B = { ...{"warum": "To vote on proposed solutions from the team.", "ziel": "We have heard proposed solutions, answered questions and worked in feedback. We have voted on which of the proposals we will try out.", "nicht": "Develop new ideas and further solutions.", "ort": "Remote", "gefuehl": "Productive and pragmatic", "mit": "Access to the digital whiteboard", "wer": "Everyone who proposes a solution, and everyone who gives feedback and votes.", "rollen": "Facilitation and documentation, if possible by people without a proposal of their own.", "regel": "The meeting starts and ends on time; we don’t wait for latecomers.", "doku": "Proposed solutions, feedback and the selected proposal, transparently and in real time.", "tech": "Video conferencing tool and digital whiteboard", "rueck": "Do we want to vote this way again, or are there other ideas?"}, ablauf: agt(bA) };
const Z = [['warum', 'Why', 0, 'Why we are meeting'], ['ziel', 'Goal', 0, 'What we will have achieved by the end'], ['nicht', 'Not today', 0, 'What we won’t do'], ['ort', 'Place', 1, 'Where we are meeting'], ['gefuehl', 'Feeling', 1, 'How it should feel'], ['mit', 'You need', 1, 'What everyone needs'], ['ablauf', 'Agenda', 2, 'Agenda'], ['wer', 'Who’s in', 3, 'Who takes part'], ['rollen', 'Roles', 4, 'Roles'], ['regel', 'Rules', 5, 'Rules'], ['doku', 'Notes', 6, 'Documentation'], ['tech', 'Tech', 7, 'Tech'], ['rueck', 'Retro', 8, 'Retrospective']];
const zeilen = Z.map(([k, n, i]) => { const v = st.bsp ? (i <= st.s ? B[k] : '') : mein[k]; return { k: n, v: v || (i === st.s ? 'Up now' : 'Step ' + (i + 1)), vc: v ? '' : 'leer', cl: i === st.s ? 'jetzt' : '' }; });
const bar = (st.bsp ? (st.s >= 2 ? bA : []) : ag).map((x) => x[2]).filter(Boolean);
const teil = (von, bis) => Z.filter((z) => z[0] !== 'ablauf' && z[2] >= von && z[2] <= bis && mein[z[0]]).map((z) => ({ k: z[3], v: mein[z[0]] }));
const planA = [...(dv.wann ? [{ k: 'When we are meeting', v: dv.wann }] : []), ...teil(0, 1)], planB = teil(3, 8), titel = dv.name || 'My meeting';
const offen = Z.filter((z) => !mein[z[0]]).map((z) => z[0] === 'nicht' ? 'What you won’t do' : z[0] === 'mit' ? 'What everyone needs' : z[1]);
const block = (x) => x.k + '\n' + x.v, planText = ['MEETING-PLAN: ' + titel, ...planA.map(block), ...(ag.length ? ['Agenda\n' + agt(ag) + (min ? '\n' + min + ' minutes in total' : '')] : []), ...planB.map(block)].join('\n\n');
const satz = (k, v) => v ? k + '\n' + v : '';
const einladung = ['Hello everyone,', 'I would like to invite you to a meeting' + (dv.name ? ': ' + dv.name : '') + '.', satz('Why we are meeting:', dv.warum), satz('What we will have achieved by the end:', dv.ziel), satz('What we won’t do:', dv.nicht), satz('When:', dv.wann), satz('Where:', mein.ort), satz('What you need for it:', dv.mit), satz('Agenda:', agt(ag, true)), 'Your contribution:\n[Add here]', satz('Please reply by:', dv.frist), 'Please only accept if you can really take part.'].filter(Boolean).join('\n\n');
const out = { d: dv, set, on, ist, nimm, zeilen, bar, hatBar: bar.length > 0, bsp: st.bsp, mein: !st.bsp, meinCl: st.bsp ? '' : 'on', bspCl: st.bsp ? 'on' : '', planTitel: st.bsp ? 'The example' : 'Your meeting', zeigMein: () => up({ bsp: false }), zeigBeispiel: () => up({ bsp: true }),
planA, planB, titel, einladung, hatAg: ag.length > 0, agenda: ag.map((x) => ({ a: x[0], m: x[1], t: x[2] || '' })).concat(min ? [{ a: 'Total', m: '', t: min }] : []), planLeer: offen.length === Z.length, hatOffen: offen.length > 0 && offen.length < Z.length, offen: offen.join(', '),
spText: st.sp === 2 ? 'Your browser doesn’t allow saving here. Keep the page open and save your plan at the end.' : st.sp === 1 ? 'Your notes are saved in this browser.' : 'Your notes are saved automatically in this browser.',
raumCl: st.s === 9 ? 'raum fertig' : 'raum', nichtFertig: st.s !== 9, meldung: st.meldung || '', meldung2: st.meldung2 || '',
drucken: () => { let auf = false; const da = () => { auf = true; }; window.addEventListener('beforeprint', da); try { window.print(); } catch (e) { auf = false; } window.removeEventListener('beforeprint', da); up({ meldung: auf ? 'Tip: in the print window, you can also choose “Save as PDF”.' : 'Printing didn’t work here. Copy the plan and paste it into a document.' }); },
datei: () => { try { const u = URL.createObjectURL(new Blob(['\ufeff' + planText], { type: 'text/plain;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = 'Meeting-Plan.txt'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); up({ meldung: 'The file is called Meeting-Plan.txt.' }); } catch (e) { up({ meldung: 'Saving as a file isn’t possible here.' }); } },
kopPlan: () => this.kopieren(planText, 'meldung'), kopEinl: () => this.kopieren(einladung, 'meldung2'),
frage: !!st.frage, nichtFrage: !st.frage, fragen: () => up({ frage: true }), behalten: () => up({ frage: false }),
neu: () => { clearTimeout(this.uhr); try { window.localStorage.removeItem('ldm-kurs'); } catch (e) { /* nichts gespeichert */ } up({ s: 0, max: 0, bsp: false, w: {}, d: {}, sp: 0, frage: false, zurueck: false, meldung: '', meldung2: '' }); },
weiter: geh(Math.min(9, st.s + 1), true), zurueck: geh(Math.max(0, st.s - 1), true),
ortText: ['Good for connection, feedback or difficult conversations.', 'Good if as many people as possible should take part and the technical effort should stay low.', 'Possible, but the most demanding for tech and facilitation. Plan more time to prepare.'][w.f] || 'Choose a format and you’ll get a tip on it.',
einlText: ['Then put them on the invitation list and note what contribution you’re hoping for.', 'Then they don’t need to take part and gain some time.', 'Then send them the agenda and ask them to decide for themselves: “Can you contribute to a meeting with this purpose or not?”'][w.e] || 'Can they contribute to the meeting purpose?',
rollenText: dv.rf && dv.rf.trim().toLowerCase() === dv.rd.trim().toLowerCase() ? 'Facilitation and documentation at the same time are too much for one person. Split the two roles.' : '',
summe: min ? 'That’s ' + min + ' minutes in total.' + (min > 60 && !ag.some((x) => /break|pause/i.test(x[0] + x[1])) ? ' Plan a break for a meeting this long.' : '') : 'The plan works out the total time for you.', keineAk: !da.some(Boolean) };
I6.forEach((i) => { out['ak' + i] = da[i]; out['an' + i] = dv['a' + i] || 'Activity ' + (i + 1); });
for (let i = 0; i < 10; i++) out['s' + i] = st.s === i;
for (let i = 0; i < 9; i++) { const j = st.s === i, v = !j && i < st.max; out['p' + i] = { jetzt: j, da: v, frei: !j && !v, cl: j ? 'jetzt' : '', cur: j ? 'step' : 'false', geh: geh(i, false) }; }
return out;
}
}
starte(Component);
