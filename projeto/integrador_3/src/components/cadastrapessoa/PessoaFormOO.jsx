import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Form, Input, Radio, Button, Card, Divider, message } from "antd";
import dayjs from "dayjs";

import EnderecoFormEX from "./EnderecoFormEX.jsx";
import TelefoneListOO from "./TelefoneListOO.jsx";
import PFForm from "./PFForm.jsx";
import PJForm from "./PJForm.jsx";

import PF from "../../objetos/pessoas/PF.mjs";
import PJ from "../../objetos/pessoas/PJ.mjs";
import Endereco from "../../objetos/pessoas/Endereco.mjs";
import Telefone from "../../objetos/pessoas/Telefone.mjs";
import Titulo from "../../objetos/pessoas/Titulo.mjs";
import IE from "../../objetos/pessoas/IE.mjs";
import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";

export default function PessoaFormOO() {
  const { tipo: tipoParam, id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const editando = Boolean(id); // rota /editar/:tipo/:id => edição
  const [tipoSel, setTipoSel] = useState("PF");
  const tipo = editando ? tipoParam : tipoSel;
  const dao = tipo === "PF" ? PFDAOLocal : PJDAOLocal;

  // Edição: carrega dados no formulário
  useEffect(() => {
    if (!editando) return;
    const reg = dao.listar().find((p) => String(p.id) === String(id));
    if (!reg) {
      message.error("Registro não encontrado");
      navigate("/listar");
      return;
    }
    form.setFieldsValue({
      ...reg,
      dataNascimento: reg.dataNascimento ? dayjs(reg.dataNascimento) : null,
    });
  }, [id, tipo]); // eslint-disable-line

  function onFinish(v) {
    const erros = [];
    const chk = (ok, campo) => { if (!ok) erros.push(campo); };

    const en = v.endereco || {};
    const end = new Endereco();
    chk(end.setCep(en.cep), "CEP");
    chk(end.setLogradouro(en.logradouro), "Logradouro");
    chk(end.setNumero(en.numero), "Número");
    chk(end.setComplemento(en.complemento), "Complemento");
    chk(end.setBairro(en.bairro), "Bairro");
    chk(end.setCidade(en.cidade), "Cidade");
    chk(end.setUf(en.uf), "UF");

    const tels = (v.telefones || []).map((t) => {
      const tel = new Telefone();
      chk(tel.setDdd(t?.ddd), "DDD");
      chk(tel.setNumero(t?.numero), "Telefone");
      return tel;
    });

    let pessoa;
    if (tipo === "PF") {
      pessoa = new PF();
      chk(pessoa.setCpf(v.cpf), "CPF");
      const tit = new Titulo();
      chk(tit.setNumero(v.titulo?.numero), "Título (número)");
      chk(tit.setZona(v.titulo?.zona), "Zona");
      chk(tit.setSecao(v.titulo?.secao), "Seção");
      pessoa.setTitulo(tit);
      // DatePicker devolve dayjs -> converte para string
      chk(pessoa.setDataNascimento(v.dataNascimento ? v.dataNascimento.format("YYYY-MM-DD") : ""), "Data de nascimento");
      chk(pessoa.setProfissao(v.profissao), "Profissão");
    } else {
      pessoa = new PJ();
      chk(pessoa.setCnpj(v.cnpj), "CNPJ");
      const ie = new IE();
      chk(ie.setNumero(v.ie?.numero), "Inscrição Estadual");
      pessoa.setIe(ie);
      chk(pessoa.setRazaoSocial(v.razaoSocial), "Razão social");
      chk(pessoa.setNomeFantasia(v.nomeFantasia), "Nome fantasia");
    }
    chk(pessoa.setNome(v.nome), "Nome");
    pessoa.setEndereco(end);
    pessoa.setTelefones(tels);

    if (erros.length) {
      message.error("Valor inválido em: " + [...new Set(erros)].join(", "));
      return;
    }

    if (editando) {
      dao.atualizar(id, pessoa);
      message.success("Atualizado com sucesso");
    } else {
      dao.salvar(pessoa);
      message.success("Cadastrado com sucesso");
    }
    navigate("/listar");
  }

  return (
    <Card title={editando ? `Editar ${tipo}` : "Cadastrar pessoa"}>
      {!editando && (
        <Radio.Group
          value={tipoSel}
          onChange={(e) => setTipoSel(e.target.value)}
          style={{ marginBottom: 16 }}
        >
          <Radio.Button value="PF">Pessoa Física</Radio.Button>
          <Radio.Button value="PJ">Pessoa Jurídica</Radio.Button>
        </Radio.Group>
      )}

      <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ telefones: [{}] }}>
        <Form.Item label="Nome" name="nome" rules={[{ required: true, message: "Obrigatório" }]}>
          <Input />
        </Form.Item>

        {tipo === "PF" ? <PFForm /> : <PJForm />}

        <Divider orientation="left">Endereço</Divider>
        <EnderecoFormEX />

        <Divider orientation="left">Telefones</Divider>
        <TelefoneListOO />

        <Divider />
        <Button type="primary" htmlType="submit">
          {editando ? "Salvar alterações" : "Cadastrar"}
        </Button>
        <Button style={{ marginLeft: 8 }} onClick={() => navigate("/listar")}>
          Cancelar
        </Button>
      </Form>
    </Card>
  );
}
