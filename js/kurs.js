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
this.setState({ [k]: ok ? 'Kopiert. Du kannst den Text jetzt einfügen.' : 'Das Kopieren hat hier nicht geklappt. Markiere den Text und kopier ihn von Hand.' });
}
renderVals() {
const RG = ["Wir beginnen und enden pünktlich.", "In Remote-Meetings haben alle die Kamera an.", "Niemand bearbeitet nebenbei E-Mails.", "Unsere Telefone bleiben ausgeschaltet."], RQ = ["Hatten wir unser Ziel im Blick?", "Haben die Methoden funktioniert?", "Brauchen wir andere Rollen?", "Sind wir mit der Technik zufrieden?", "Braucht es dieses Meeting noch?"], O = ["Face-to-face", "Remote", "Hybrid"], F = ["warum", "ziel", "nicht", "gefuehl", "wo", "mit", "wer", "frist", "rf", "rd", "rt", "regel", "wacht", "dokuw", "dokuo", "tech", "test", "rueck", "name", "wann", "a0", "m0", "t0", "a1", "m1", "t1", "a2", "m2", "t2", "a3", "m3", "t3", "a4", "m4", "t4", "a5", "m5", "t5"];
const st = this.state, d = st.d, w = st.w, up = (o) => this.setState(o), ein = (o) => { this.setState(o); this.sichern(); };
const geh = (n, scroll) => () => { ein({ s: n, max: Math.max(st.max, n), frage: false, meldung: '', meldung2: '' }); if (scroll) setTimeout(() => { const e = document.getElementById('kurs'); if (e) e.scrollIntoView({ block: 'start' }); }, 30); };
const set = {}, dv = {};
F.forEach((k) => { dv[k] = d[k] || ''; set[k] = (e) => { const v = e.target.value; ein((x) => ({ d: { ...x.d, [k]: v } })); }; });
const on = {}, ist = {}, nimm = {}, N = { f: 3, e: 3, g: RG.length, q: RQ.length, c: 3 };
Object.keys(N).forEach((k) => { for (let i = 0; i < N[k]; i++) { const viele = 'gqc'.includes(k), a = viele ? (w[k] || []).includes(i) : w[k] === i; on[k + i] = a ? 'on' : ''; ist[k + i] = a; nimm[k + i] = () => ein({ w: { ...w, [k]: viele ? (a ? w[k].filter((x) => x !== i) : [...(w[k] || []), i]) : (a ? null : i) } }); } });
const I6 = [0, 1, 2, 3, 4, 5], da = I6.map((i) => !!(dv['a' + i] || dv['m' + i] || dv['t' + i]));
const ag = I6.filter((i) => da[i]).map((i) => [dv['a' + i], dv['m' + i], parseInt(dv['t' + i], 10) || 0]);
const agt = (l, kurz) => l.map((x) => [x[0], !kurz && x[1] && (x[0] ? '(' + x[1] + ')' : x[1]), x[2] ? x[2] + ' Min.' : ''].filter(Boolean).join(' ')).filter(Boolean).join('\n');
const min = ag.reduce((a, x) => a + x[2], 0), ort = w.f == null ? '' : O[w.f], zus = (...l) => l.filter(Boolean).join('\n');
const liste = (k, L, eigen) => zus(...(w[k] || []).slice().sort().map((i) => L[i]), eigen);
const rollen = zus(...[['Facilitation', dv.rf], ['Dokumentation', dv.rd], ['Tech-Support', dv.rt]].filter((x) => x[1]).map((x) => x.join(': ')));
const mein = { warum: dv.warum, ziel: dv.ziel, nicht: dv.nicht, ort: [ort, dv.wo].filter(Boolean).join(', '), gefuehl: dv.gefuehl, mit: dv.mit, ablauf: agt(ag), wer: dv.wer, rollen, regel: zus(liste('g', RG, dv.regel), dv.wacht && 'Daran erinnert: ' + dv.wacht), doku: zus(dv.dokuw, dv.dokuo), tech: zus(dv.tech, dv.test && 'Test: ' + dv.test), rueck: liste('q', RQ, dv.rueck) };
const bA = [["Vorstellen und Feedback", "I like, I wish", 35], ["Individuelle Überarbeitung", "", 15], ["Entscheidung", "", 45]], B = { ...{"warum": "Um über Lösungsvorschläge aus dem Team abzustimmen.", "ziel": "Wir haben Lösungsvorschläge gehört, Rückfragen geklärt und Feedback eingearbeitet. Wir haben abgestimmt, welchen der Vorschläge wir ausprobieren.", "nicht": "Neue Ideen und weitere Lösungsvorschläge entwickeln.", "ort": "Remote", "gefuehl": "Produktiv und pragmatisch", "mit": "Zugang zum digitalen Whiteboard", "wer": "Alle, die einen Lösungsvorschlag einbringen, und alle, die Feedback geben und abstimmen.", "rollen": "Facilitation und Dokumentation, möglichst ohne eigenen Lösungsvorschlag.", "regel": "Das Meeting beginnt und endet pünktlich, wir warten nicht auf verspätete Teilnehmende.", "doku": "Lösungsvorschläge, Feedback und der ausgewählte Vorschlag, transparent und in Echtzeit.", "tech": "Videokonferenz-Tool und digitales Whiteboard", "rueck": "Wollen wir erneut auf diese Weise abstimmen, oder gibt es andere Ideen?"}, ablauf: agt(bA) };
const Z = [['warum', 'Warum', 0, 'Warum wir uns treffen'], ['ziel', 'Ziel', 0, 'Was wir am Ende erreicht haben'], ['nicht', 'Heute nicht', 0, 'Was wir nicht machen'], ['ort', 'Ort', 1, 'Wo wir uns treffen'], ['gefuehl', 'Gefühl', 1, 'Wie es sich anfühlen soll'], ['mit', 'Ihr braucht', 1, 'Was alle brauchen'], ['ablauf', 'Agenda', 2, 'Agenda'], ['wer', 'Dabei sind', 3, 'Wer dabei ist'], ['rollen', 'Rollen', 4, 'Rollen'], ['regel', 'Regeln', 5, 'Regeln'], ['doku', 'Doku', 6, 'Dokumentation'], ['tech', 'Technik', 7, 'Technik'], ['rueck', 'Retro', 8, 'Retrospektive']];
const zeilen = Z.map(([k, n, i]) => { const v = st.bsp ? (i <= st.s ? B[k] : '') : mein[k]; return { k: n, v: v || (i === st.s ? 'Jetzt dran' : 'Schritt ' + (i + 1)), vc: v ? '' : 'leer', cl: i === st.s ? 'jetzt' : '' }; });
const bar = (st.bsp ? (st.s >= 2 ? bA : []) : ag).map((x) => x[2]).filter(Boolean);
const teil = (von, bis) => Z.filter((z) => z[0] !== 'ablauf' && z[2] >= von && z[2] <= bis && mein[z[0]]).map((z) => ({ k: z[3], v: mein[z[0]] }));
const planA = [...(dv.wann ? [{ k: 'Wann wir uns treffen', v: dv.wann }] : []), ...teil(0, 1)], planB = teil(3, 8), titel = dv.name || 'Mein Meeting';
const offen = Z.filter((z) => !mein[z[0]]).map((z) => z[0] === 'nicht' ? 'Was ihr nicht macht' : z[0] === 'mit' ? 'Was alle brauchen' : z[1]);
const block = (x) => x.k + '\n' + x.v, planText = ['MEETING-PLAN: ' + titel, ...planA.map(block), ...(ag.length ? ['Agenda\n' + agt(ag) + (min ? '\nZusammen ' + min + ' Minuten' : '')] : []), ...planB.map(block)].join('\n\n');
const satz = (k, v) => v ? k + '\n' + v : '';
const einladung = ['Hallo zusammen,', 'ich lade euch zu einem Meeting ein' + (dv.name ? ': ' + dv.name : '') + '.', satz('Warum wir uns treffen:', dv.warum), satz('Was wir am Ende erreicht haben:', dv.ziel), satz('Was wir nicht machen:', dv.nicht), satz('Wann:', dv.wann), satz('Wo:', mein.ort), satz('Was ihr dafür braucht:', dv.mit), satz('Agenda:', agt(ag, true)), 'Dein Beitrag:\n[Hier ergänzen]', satz('Rückmeldung bitte bis:', dv.frist), 'Bitte nur zusagen, wenn du auch wirklich teilnehmen kannst.'].filter(Boolean).join('\n\n');
const out = { d: dv, set, on, ist, nimm, zeilen, bar, hatBar: bar.length > 0, bsp: st.bsp, mein: !st.bsp, meinCl: st.bsp ? '' : 'on', bspCl: st.bsp ? 'on' : '', planTitel: st.bsp ? 'Das Beispiel' : 'Dein Meeting', zeigMein: () => up({ bsp: false }), zeigBeispiel: () => up({ bsp: true }),
planA, planB, titel, einladung, hatAg: ag.length > 0, agenda: ag.map((x) => ({ a: x[0], m: x[1], t: x[2] || '' })).concat(min ? [{ a: 'Zusammen', m: '', t: min }] : []), planLeer: offen.length === Z.length, hatOffen: offen.length > 0 && offen.length < Z.length, offen: offen.join(', '),
spText: st.sp === 2 ? 'Dein Browser erlaubt hier kein Speichern. Lass die Seite offen und sichere deinen Plan am Ende.' : st.sp === 1 ? 'Deine Notizen sind in diesem Browser gespeichert.' : 'Deine Notizen werden automatisch in diesem Browser gespeichert.',
raumCl: st.s === 9 ? 'raum fertig' : 'raum', nichtFertig: st.s !== 9, meldung: st.meldung || '', meldung2: st.meldung2 || '',
drucken: () => { let auf = false; const da = () => { auf = true; }; window.addEventListener('beforeprint', da); try { window.print(); } catch (e) { auf = false; } window.removeEventListener('beforeprint', da); up({ meldung: auf ? 'Tipp: Im Druckfenster kannst du auch „Als PDF sichern“ wählen.' : 'Das Drucken hat hier nicht geklappt. Kopier den Plan und füg ihn in ein Dokument ein.' }); },
datei: () => { try { const u = URL.createObjectURL(new Blob(['\ufeff' + planText], { type: 'text/plain;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = 'Meeting-Plan.txt'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); up({ meldung: 'Die Datei heißt Meeting-Plan.txt.' }); } catch (e) { up({ meldung: 'Das Sichern als Datei ist hier nicht möglich.' }); } },
kopPlan: () => this.kopieren(planText, 'meldung'), kopEinl: () => this.kopieren(einladung, 'meldung2'),
frage: !!st.frage, nichtFrage: !st.frage, fragen: () => up({ frage: true }), behalten: () => up({ frage: false }),
neu: () => { clearTimeout(this.uhr); try { window.localStorage.removeItem('ldm-kurs'); } catch (e) { /* nichts gespeichert */ } up({ s: 0, max: 0, bsp: false, w: {}, d: {}, sp: 0, frage: false, zurueck: false, meldung: '', meldung2: '' }); },
weiter: geh(Math.min(9, st.s + 1), true), zurueck: geh(Math.max(0, st.s - 1), true),
ortText: ['Gut, wenn es um Verbindung, Feedback oder schwierige Gespräche geht.', 'Gut, wenn möglichst viele teilnehmen sollen und der technische Aufwand gering bleiben soll.', 'Möglich, aber für Technik und Moderation am anspruchsvollsten. Plan dafür mehr Vorbereitung ein.'][w.f] || 'Wähl eine Form aus, dann bekommst du einen Hinweis dazu.',
einlText: ['Dann setz sie auf die Einladungsliste und schreib dazu, welchen Beitrag du dir erhoffst.', 'Dann braucht sie nicht teilzunehmen und gewinnt Zeit.', 'Dann schick ihr die Agenda und bitte sie, selbst zu entscheiden: „Kannst du in dem Meeting mit diesem Meeting-Purpose einen Beitrag leisten oder nicht?“'][w.e] || 'Kann sie einen Beitrag zum Meeting-Purpose leisten?',
rollenText: dv.rf && dv.rf.trim().toLowerCase() === dv.rd.trim().toLowerCase() ? 'Facilitation und Dokumentation gleichzeitig ist zu viel für eine Person. Verteil die beiden Rollen.' : '',
summe: min ? 'Zusammen sind das ' + min + ' Minuten.' + (min > 60 && !ag.some((x) => /pause/i.test(x[0] + x[1])) ? ' Plan bei dieser Länge eine Pause ein.' : '') : 'Die Gesamtzeit rechnet der Plan für dich aus.', keineAk: !da.some(Boolean) };
I6.forEach((i) => { out['ak' + i] = da[i]; out['an' + i] = dv['a' + i] || 'Aktivität ' + (i + 1); });
for (let i = 0; i < 10; i++) out['s' + i] = st.s === i;
for (let i = 0; i < 9; i++) { const j = st.s === i, v = !j && i < st.max; out['p' + i] = { jetzt: j, da: v, frei: !j && !v, cl: j ? 'jetzt' : '', cur: j ? 'step' : 'false', geh: geh(i, false) }; }
return out;
}
}
starte(Component);
