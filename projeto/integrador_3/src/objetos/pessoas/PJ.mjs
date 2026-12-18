import Pessoa from "./Pessoa.mjs";
import IE from "./IE.mjs";

export default class PJ extends Pessoa {
  #cnpj; #ie;
  #razaoSocial;  // NOVO
  #nomeFantasia; // NOVO

  setCnpj(v) {
    const d = String(v ?? "").replace(/\D/g, "");
    if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
    this.#cnpj = d; return true;
  }
  getCnpj() { return this.#cnpj; }

  setIe(i) { if (!(i instanceof IE)) return false; this.#ie = i; return true; }
  getIe() { return this.#ie; }

  setRazaoSocial(v) {
    if (typeof v !== "string" || v.trim().length < 2) return false;
    this.#razaoSocial = v.trim(); return true;
  }
  getRazaoSocial() { return this.#razaoSocial; }

  setNomeFantasia(v) {
    if (typeof v !== "string" || v.trim().length < 2) return false;
    this.#nomeFantasia = v.trim(); return true;
  }
  getNomeFantasia() { return this.#nomeFantasia; }
}
