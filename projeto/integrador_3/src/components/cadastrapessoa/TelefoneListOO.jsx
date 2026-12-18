import { Form, Input, Button, Row, Col } from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";

export default function TelefoneListOO() {
  return (
    <Form.List name="telefones">
      {(fields, { add, remove }) => (
        <>
          {fields.map(({ key, name }) => (
            <Row gutter={12} key={key} align="middle">
              <Col xs={6} md={4}>
                <Form.Item name={[name, "ddd"]} rules={[{ required: true, message: "DDD" }]}>
                  <Input placeholder="DDD" maxLength={2} />
                </Form.Item>
              </Col>
              <Col xs={14} md={10}>
                <Form.Item name={[name, "numero"]} rules={[{ required: true, message: "Número" }]}>
                  <Input placeholder="Número" maxLength={10} />
                </Form.Item>
              </Col>
              <Col xs={4}>
                <Form.Item>
                  <MinusCircleOutlined onClick={() => remove(name)} />
                </Form.Item>
              </Col>
            </Row>
          ))}
          <Button type="dashed" icon={<PlusOutlined />} onClick={() => add()}>
            Adicionar telefone
          </Button>
        </>
      )}
    </Form.List>
  );
}
