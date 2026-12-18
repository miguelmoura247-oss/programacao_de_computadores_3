import Pessoa from "./Pessoa.mjs";
import Titulo from "./Titulo.mjs";

export default class PF extends Pessoa {
  #cpf; #titulo;
  #dataNascimento; // NOVO
  #profissao;      // NOVO

  setCpf(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    this.#cpf = d; return true;
  }
  getCpf() { return this.#cpf; }

  setTitulo(t) { if (!(t instanceof Titulo)) return false; this.#titulo = t; return true; }
  getTitulo() { return this.#titulo; }

  // formato "YYYY-MM-DD", não pode ser futura
  setDataNascimento(v) {
    if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    const d = new Date(v);
    if (isNaN(d) || d > new Date()) return false;
    this.#dataNascimento = v; return true;
  }
  getDataNascimento() { return this.#dataNascimento; }

  setProfissao(v) {
    if (typeof v !== "string" || v.trim().length < 2) return false;
    this.#profissao = v.trim(); return true;
  }
  getProfissao() { return this.#profissao; }
}
