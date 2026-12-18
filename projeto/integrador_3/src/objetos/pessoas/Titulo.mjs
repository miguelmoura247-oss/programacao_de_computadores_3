export default class Titulo {
  #numero; #zona; #secao;

  setNumero(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length !== 12) return false;
    this.#numero = d; return true;
  }
  getNumero() { return this.#numero; }

  setZona(v) { const d = String(v ?? "").replace(/\D/g, ""); if (!d) return false; this.#zona = d; return true; }
  getZona() { return this.#zona; }

  setSecao(v) { const d = String(v ?? "").replace(/\D/g, ""); if (!d) return false; this.#secao = d; return true; }
  getSecao() { return this.#secao; }
}
