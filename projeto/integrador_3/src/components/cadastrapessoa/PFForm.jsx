import { Form, Input, Row, Col, DatePicker } from "antd";
import dayjs from "dayjs";

const obrig = [{ required: true, message: "Obrigatório" }];

export default function PFForm() {
  return (
    <Row gutter={16}>
      <Col xs={24} md={12}>
        <Form.Item label="CPF" name="cpf" rules={obrig}>
          <Input maxLength={14} placeholder="000.000.000-00" />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        {/* NOVO: dataNascimento */}
        <Form.Item label="Data de nascimento" name="dataNascimento" rules={obrig}>
          <DatePicker
            style={{ width: "100%" }}
            format="DD/MM/YYYY"
            disabledDate={(d) => d && d.isAfter(dayjs())}
          />
        </Form.Item>
      </Col>
      <Col xs={24}>
        {/* NOVO: profissao */}
        <Form.Item label="Profissão" name="profissao" rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
      <Col xs={24} md={12}>
        <Form.Item label="Título de eleitor" name={["titulo", "numero"]} rules={obrig}>
          <Input maxLength={12} placeholder="12 dígitos" />
        </Form.Item>
      </Col>
      <Col xs={12} md={6}>
        <Form.Item label="Zona" name={["titulo", "zona"]} rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
      <Col xs={12} md={6}>
        <Form.Item label="Seção" name={["titulo", "secao"]} rules={obrig}>
          <Input />
        </Form.Item>
      </Col>
    </Row>
  );
}
