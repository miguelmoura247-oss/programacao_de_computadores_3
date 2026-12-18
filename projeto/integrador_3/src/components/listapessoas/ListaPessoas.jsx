import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Select, Input, Table, Button, Space, Popconfirm, message } from "antd";
import dayjs from "dayjs";
import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";

export default function ListaPessoas() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState("PF");
  const [filtro, setFiltro] = useState("");
  const [, recarregar] = useState(0);

  const dao = tipo === "PF" ? PFDAOLocal : PJDAOLocal;

  // filter(): devolve VÁRIOS registros que combinam com o filtro
  const dados = dao
    .listar()
    .filter((p) => p.nome?.toLowerCase().includes(filtro.toLowerCase()));

  function excluir(id) {
    dao.excluir(id);
    message.success("Registro excluído");
    recarregar((n) => n + 1);
  }

  const colunas = [
    { title: "Nome", dataIndex: "nome" },
    tipo === "PF"
      ? { title: "CPF", dataIndex: "cpf" }
      : { title: "CNPJ", dataIndex: "cnpj" },
    // DESAFIO EXTRA: coluna dinâmica com o novo atributo
    tipo === "PF"
      ? {
          title: "Profissão",
          dataIndex: "profissao",
          responsive: ["md"],
        }
      : {
          title: "Razão social",
          dataIndex: "razaoSocial",
          responsive: ["md"],
        },
    ...(tipo === "PF"
      ? [{
          title: "Nascimento",
          dataIndex: "dataNascimento",
          responsive: ["lg"],
          render: (v) => (v ? dayjs(v).format("DD/MM/YYYY") : "-"),
        }]
      : [{ title: "Nome fantasia", dataIndex: "nomeFantasia", responsive: ["lg"] }]),
    {
      title: "Ações",
      render: (_, r) => (
        <Space wrap>
          <Button size="small" onClick={() => navigate(`/visualizar/${tipo}/${r.id}`)}>Visualizar</Button>
          <Button size="small" onClick={() => navigate(`/editar/${tipo}/${r.id}`)}>Editar</Button>
          <Popconfirm
            title="Excluir este registro?"
            okText="Sim"
            cancelText="Não"
            onConfirm={() => excluir(r.id)}
          >
            <Button size="small" danger>Excluir</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Pessoas cadastradas">
      <Space wrap style={{ marginBottom: 16 }}>
        <Select
          value={tipo}
          onChange={setTipo}
          style={{ width: 180 }}
          options={[
            { value: "PF", label: "Pessoa Física" },
            { value: "PJ", label: "Pessoa Jurídica" },
          ]}
        />
        <Input.Search
          allowClear
          placeholder="Filtrar por nome"
          onChange={(e) => setFiltro(e.target.value)}
          style={{ width: 260 }}
        />
      </Space>
      <Table
        rowKey="id"
        columns={colunas}
        dataSource={dados}
        pagination={{ pageSize: 5 }}
        scroll={{ x: true }}
      />
    </Card>
  );
}
