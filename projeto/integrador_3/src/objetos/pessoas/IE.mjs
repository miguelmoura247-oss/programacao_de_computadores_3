export default class IE {
  #numero;

  setNumero(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length < 8 || d.length > 14) return false;
    this.#numero = d; return true;
  }
  getNumero() { return this.#numero; }
}
