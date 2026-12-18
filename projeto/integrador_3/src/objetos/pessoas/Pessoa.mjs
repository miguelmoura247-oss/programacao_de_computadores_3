import Endereco from "./Endereco.mjs";
import Telefone from "./Telefone.mjs";

export default class Pessoa {
  #nome; #endereco; #telefones = [];

  setNome(v) {
    if (typeof v !== "string" || v.trim().length < 2) return false;
    this.#nome = v.trim(); return true;
  }
  getNome() { return this.#nome; }

  setEndereco(e) { if (!(e instanceof Endereco)) return false; this.#endereco = e; return true; }
  getEndereco() { return this.#endereco; }

  setTelefones(lista) {
    if (!Array.isArray(lista) || !lista.every((t) => t instanceof Telefone)) return false;
    this.#telefones = lista; return true;
  }
  getTelefones() { return this.#telefones; }
}
