const REGIOES = {
  Norte: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
  Nordeste: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
  "Centro-Oeste": ["DF", "GO", "MT", "MS"],
  Sudeste: ["ES", "MG", "RJ", "SP"],
  Sul: ["PR", "RS", "SC"],
};

export function regiaoPorUF(uf) {
  const u = String(uf || "").toUpperCase();
  return Object.keys(REGIOES).find((r) => REGIOES[r].includes(u)) || "";
}

const texto = (v) => typeof v === "string" && v.trim().length > 0;

export default class Endereco {
  #cep; #logradouro; #numero; #complemento = ""; #bairro; #cidade; #uf; #regiao = "";

  setCep(v) {
    const d = String(v || "").replace(/\D/g, "");
    if (d.length !== 8) return false;
    this.#cep = d; return true;
  }
  getCep() { return this.#cep; }

  setLogradouro(v) { if (!texto(v)) return false; this.#logradouro = v.trim(); return true; }
  getLogradouro() { return this.#logradouro; }

  setNumero(v) { const s = String(v ?? "").trim(); if (!s) return false; this.#numero = s; return true; }
  getNumero() { return this.#numero; }

  setComplemento(v) { this.#complemento = String(v || "").trim(); return true; } // opcional
  getComplemento() { return this.#complemento; }

  setBairro(v) { if (!texto(v)) return false; this.#bairro = v.trim(); return true; }
  getBairro() { return this.#bairro; }

  setCidade(v) { if (!texto(v)) return false; this.#cidade = v.trim(); return true; }
  getCidade() { return this.#cidade; }

  setUf(v) {
    const u = String(v || "").trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(u)) return false;
    this.#uf = u;
    this.#regiao = regiaoPorUF(u);
    return true;
  }
  getUf() { return this.#uf; }
  getRegiao() { return this.#regiao; }
}
