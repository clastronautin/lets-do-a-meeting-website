// Blättert auf den Methodenseiten durch die Beispielfragen (stehen in data-fragen)
const FRAGEN = JSON.parse(document.querySelector('[data-fragen]').dataset.fragen);
class Methode extends Seite {
  constructor(p) { super(p); this.state = { i: 0 }; }
  renderVals() { return { q: FRAGEN[this.state.i], next: () => this.setState({ i: (this.state.i + 1) % FRAGEN.length }) }; }
}
starte(Methode);
