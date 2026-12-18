const CHAVE = "pessoasJuridicas";

export default class PJDAOLocal {
  static listar() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || []; }
    catch { return []; }
  }

  static #gravar(lista) { localStorage.setItem(CHAVE, JSON.stringify(lista)); }

  static gerarId() {
    const lista = this.listar();
    return lista.length ? Math.max(...lista.map((p) => p.id)) + 1 : 1;
  }

  // Converte o objeto de domínio (campos privados) em objeto simples (JSON)
  static toPlain(pj) {
    const e = pj.getEndereco();
    return {
      nome: pj.getNome(),
      endereco: {
        cep: e?.getCep(), logradouro: e?.getLogradouro(), numero: e?.getNumero(),
        complemento: e?.getComplemento(), bairro: e?.getBairro(),
        cidade: e?.getCidade(), uf: e?.getUf(), regiao: e?.getRegiao(),
      },
      telefones: (pj.getTelefones() || []).map((t) => ({ ddd: t.getDdd(), numero: t.getNumero() })),
      cnpj: pj.getCnpj(),
      ie: { numero: pj.getIe()?.getNumero() },
      razaoSocial: pj.getRazaoSocial(),       // NOVO
      nomeFantasia: pj.getNomeFantasia(),     // NOVO
    };
  }

  static salvar(pj) {
    const lista = this.listar();
    const novo = { id: this.gerarId(), ...this.toPlain(pj) };
    lista.push(novo);
    this.#gravar(lista);
    return novo;
  }

  static atualizar(id, novoPJ) {
    const lista = this.listar().map((p) =>
      String(p.id) === String(id) ? { id: p.id, ...this.toPlain(novoPJ) } : p
    );
    this.#gravar(lista);
  }

  static excluir(id) {
    this.#gravar(this.listar().filter((p) => String(p.id) !== String(id)));
  }
}
