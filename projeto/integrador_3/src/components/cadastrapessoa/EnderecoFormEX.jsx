import { useState } from "react";
import { Form, Input, Row, Col, Spin, message } from "antd";
import { regiaoPorUF } from "../../objetos/pessoas/Endereco.mjs";

export default function EnderecoFormEX() {
  const form = Form.useFormInstance();
  const [buscando, setBuscando] = useState(false);

  async function buscarCep(e) {
    const cep = e.target.value.replace(/\D/g, "");
    if (cep.length !== 8) return;
    setBuscando(true);
    try {
      const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const d = await resp.json();
      if (d.erro) {
        message.error("CEP não encontrado");
        return;
      }
      form.setFieldsValue({
        endereco: {
          logradouro: d.logradouro,
          bairro: d.bairro,
          cidade: d.localidade,
          uf: d.uf,
          regiao: regiaoPorUF(d.uf),
        },
      });
    } catch {
      message.error("Erro ao consultar o ViaCEP");
    } finally {
      setBuscando(false);
    }
  }

  const obrig = [{ required: true, message: "Obrigatório" }];

  return (
    <Spin spinning={buscando} tip="Buscando CEP...">
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item label="CEP" name={["endereco", "cep"]} rules={obrig}>
            <Input maxLength={9} placeholder="00000-000" onBlur={buscarCep} />
          </Form.Item>
        </Col>
        <Col xs={24} md={16}>
          <Form.Item label="Logradouro" name={["endereco", "logradouro"]} rules={obrig}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={12} md={6}>
          <Form.Item label="Número" name={["endereco", "numero"]} rules={obrig}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={12} md={18}>
          <Form.Item label="Complemento" name={["endereco", "complemento"]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="Bairro" name={["endereco", "bairro"]} rules={obrig}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={12} md={8}>
          <Form.Item label="Cidade" name={["endereco", "cidade"]} rules={obrig}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={6} md={4}>
          <Form.Item label="UF" name={["endereco", "uf"]} rules={obrig}>
            <Input maxLength={2} />
          </Form.Item>
        </Col>
        <Col xs={18} md={4}>
          <Form.Item label="Região" name={["endereco", "regiao"]}>
            <Input disabled />
          </Form.Item>
        </Col>
      </Row>
    </Spin>
  );
}
