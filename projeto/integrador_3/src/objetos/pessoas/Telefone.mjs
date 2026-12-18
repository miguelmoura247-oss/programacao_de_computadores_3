export default class Telefone {
  #ddd; #numero;

  setDdd(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length !== 2) return false;
    this.#ddd = d; return true;
  }
  getDdd() { return this.#ddd; }

  setNumero(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length < 8 || d.length > 9) return false;
    this.#numero = d; return true;
  }
  getNumero() { return this.#numero; }
}
