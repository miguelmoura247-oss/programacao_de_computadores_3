import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Layout, Menu, Drawer, Button, Grid } from "antd";
import { MenuOutlined } from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

const itens = [
  { key: "/cadastrar", label: "Cadastrar" },
  { key: "/listar", label: "Listar" },
];

export default function MainLayout() {
  const [aberto, setAberto] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const telas = Grid.useBreakpoint();
  const mobile = !telas.md;

  const ativo = itens.find((i) => pathname.startsWith(i.key))?.key;

  function ir({ key }) {
    navigate(key);
    setAberto(false);
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          position: "fixed", top: 0, width: "100%", zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}
      >
        <div style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>CRUD de Pessoas</div>

        {mobile ? (
          <Button type="text" style={{ color: "#fff" }} icon={<MenuOutlined />} onClick={() => setAberto(true)} />
        ) : (
          <Menu
            theme="dark" mode="horizontal" items={itens}
            selectedKeys={ativo ? [ativo] : []} onClick={ir}
            style={{ flex: 1, minWidth: 0, justifyContent: "flex-end" }}
          />
        )}
      </Header>

      <Drawer title="Menu" placement="left" open={aberto} onClose={() => setAberto(false)}>
        <Menu mode="vertical" items={itens} selectedKeys={ativo ? [ativo] : []} onClick={ir} />
      </Drawer>

      <Content style={{ padding: "88px 16px 24px", maxWidth: 1000, width: "100%", margin: "0 auto" }}>
        {/* Aqui aparece a página da rota filha */}
        <Outlet />
      </Content>

      <Footer style={{ textAlign: "center" }}>Exercício Integrador 03 - ReactJS</Footer>
    </Layout>
  );
}
