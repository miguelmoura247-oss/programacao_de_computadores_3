const CHAVE = "pessoasFisicas";

export default class PFDAOLocal {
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
  static toPlain(pf) {
    const e = pf.getEndereco();
    return {
      nome: pf.getNome(),
      endereco: {
        cep: e?.getCep(), logradouro: e?.getLogradouro(), numero: e?.getNumero(),
        complemento: e?.getComplemento(), bairro: e?.getBairro(),
        cidade: e?.getCidade(), uf: e?.getUf(), regiao: e?.getRegiao(),
      },
      telefones: (pf.getTelefones() || []).map((t) => ({ ddd: t.getDdd(), numero: t.getNumero() })),
      cpf: pf.getCpf(),
      titulo: {
        numero: pf.getTitulo()?.getNumero(), zona: pf.getTitulo()?.getZona(), secao: pf.getTitulo()?.getSecao(),
      },
      dataNascimento: pf.getDataNascimento(), // NOVO
      profissao: pf.getProfissao(),           // NOVO
    };
  }

  static salvar(pf) {
    const lista = this.listar();
    const novo = { id: this.gerarId(), ...this.toPlain(pf) };
    lista.push(novo);
    this.#gravar(lista);
    return novo;
  }

  static atualizar(id, novoPF) {
    const lista = this.listar().map((p) =>
      String(p.id) === String(id) ? { id: p.id, ...this.toPlain(novoPF) } : p
    );
    this.#gravar(lista);
  }

  static excluir(id) {
    this.#gravar(this.listar().filter((p) => String(p.id) !== String(id)));
  }
}
