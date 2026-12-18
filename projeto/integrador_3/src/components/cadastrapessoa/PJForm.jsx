import { Form, Input, Row, Col } from "antd";

const obrig = [{ required: true, message: "Obrigatório" }];

export default function PJForm() {
  return (
    <Row gutter={16}>
      <Col xs={24} md={12}>
        <Form.Item label="CNPJ" name="cnpj" rules={obrig}>
          <Input maxLength={18} placeholder="00.000.000/0000-00" />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item label="Inscrição Estadual" name={["ie", "numero"]} rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        {/* NOVO: razaoSocial */}
        <Form.Item label="Razão social" name="razaoSocial" rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        {/* NOVO: nomeFantasia */}
        <Form.Item label="Nome fantasia" name="nomeFantasia" rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
    </Row>
  );
}
