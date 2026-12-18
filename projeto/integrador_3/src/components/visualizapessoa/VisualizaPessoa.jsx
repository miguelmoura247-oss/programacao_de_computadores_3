import { useNavigate, useParams } from "react-router-dom";
import { Card, Descriptions, Button, Space, Result } from "antd";
import dayjs from "dayjs";
import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";

export default function VisualizaPessoa() {
  const { tipo, id } = useParams();
  const navigate = useNavigate();
  const dao = tipo === "PF" ? PFDAOLocal : PJDAOLocal;

  // find(): devolve UM registro (o primeiro que combina)
  const p = dao.listar().find((x) => String(x.id) === String(id));

  if (!p) {
    return (
      <Result
        status="404"
        title="Registro não encontrado"
        extra={<Button onClick={() => navigate("/listar")}>Voltar</Button>}
      />
    );
  }

  const e = p.endereco;

  return (
    <Card
      title={`${tipo === "PF" ? "Pessoa Física" : "Pessoa Jurídica"}: ${p.nome}`}
      extra={
        <Space>
          <Button type="primary" onClick={() => navigate(`/editar/${tipo}/${id}`)}>Editar</Button>
          <Button onClick={() => navigate("/listar")}>Voltar</Button>
        </Space>
      }
    >
      <Descriptions bordered column={{ xs: 1, md: 2 }}>
        <Descriptions.Item label="Nome">{p.nome}</Descriptions.Item>

        {tipo === "PF" ? (
          <>
            <Descriptions.Item label="CPF">{p.cpf}</Descriptions.Item>
            <Descriptions.Item label="Data de nascimento">
              {p.dataNascimento ? dayjs(p.dataNascimento).format("DD/MM/YYYY") : "-"}
            </Descriptions.Item>
            <Descriptions.Item label="Profissão">{p.profissao ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Título de eleitor" span={2}>
              {p.titulo?.numero} (Zona {p.titulo?.zona}, Seção {p.titulo?.secao})
            </Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label="CNPJ">{p.cnpj}</Descriptions.Item>
            <Descriptions.Item label="Inscrição Estadual">{p.ie?.numero ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Razão social">{p.razaoSocial ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Nome fantasia">{p.nomeFantasia ?? "-"}</Descriptions.Item>
          </>
        )}

        <Descriptions.Item label="Endereço" span={2}>
          {e?.logradouro}, {e?.numero}
          {e?.complemento ? ` - ${e.complemento}` : ""} - {e?.bairro}, {e?.cidade}/{e?.uf} - CEP {e?.cep}
          {e?.regiao ? ` (Região ${e.regiao})` : ""}
        </Descriptions.Item>

        <Descriptions.Item label="Telefones" span={2}>
          {p.telefones?.length
            ? p.telefones.map((t, i) => <div key={i}>({t.ddd}) {t.numero}</div>)
            : "-"}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
