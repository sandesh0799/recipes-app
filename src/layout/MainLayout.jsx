import { Layout, Menu, Typography } from "antd";
import { Link, useLocation } from "react-router-dom";
import AppRoutes from "../routes/AppRoutes";

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const menuItems = [
  { key: "home", label: <Link to="/">Home</Link>, path: "/" },
  { key: "about", label: <Link to="/about">About</Link>, path: "/about" },
  {
    key: "contact",
    label: <Link to="/contact">Contact</Link>,
    path: "/contact",
  },
];

const findSelectedKey = (items, path) => {
  const found = items.find((item) => item.path === path);
  return found ? found.key : "";
};

const HEADER_HEIGHT = 64;
const FOOTER_HEIGHT = 70;

const MainLayout = () => {
  const location = useLocation();
  const selectedKey = findSelectedKey(menuItems, location.pathname);

  return (
    <Layout style={{ minHeight: "100vh", position: "relative" }}>
      <Header
        style={{
          position: "fixed",
          zIndex: 1000,
          top: 0,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          backgroundColor: "#fff",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
          height: HEADER_HEIGHT,
          lineHeight: `${HEADER_HEIGHT}px`,
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <img
            src="/logo.jpg"
            alt="Logo"
            style={{
              height: 50,
            }}
          />
        </Link>

        <Menu
          theme="light"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={menuItems}
          style={{
            flex: 1,
            justifyContent: "flex-end",
            borderBottom: "none",
            minWidth: 0,
          }}
        />
      </Header>

      <Content
        style={{
          position: "fixed",
          top: HEADER_HEIGHT,
          bottom: FOOTER_HEIGHT,
          left: 0,
          right: 0,
          overflowY: "auto",
          padding: "24px",
          backgroundColor: "#fff",
        }}
      >
        <AppRoutes />
      </Content>

      <Footer
        style={{
          position: "fixed",
          bottom: 0,
          width: "100%",
          height: FOOTER_HEIGHT,
          lineHeight: `${FOOTER_HEIGHT}px`,
          textAlign: "center",
          backgroundColor: "#f0f2f5",
          padding: "0 24px",
          boxShadow: "0 -2px 8px rgba(0, 0, 0, 0.05)",
          zIndex: 1000,
        }}
      >
        RP ©{new Date().getFullYear()}
      </Footer>
    </Layout>
  );
};

export default MainLayout;
