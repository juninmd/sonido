import { Sidebar } from "@juninmd/sonido";
import { type ReactNode, useEffect } from "react";
import { AppShell, type AppShellLink } from "./blocks/AppShell";
import { CheckoutPix } from "./blocks/CheckoutPix";
import { Customers } from "./blocks/Customers";
import { Dashboard } from "./blocks/Dashboard";
import { Icon } from "./blocks/icons";
import { Login } from "./blocks/Login";
import { NotFound } from "./blocks/NotFound";
import { Pricing } from "./blocks/Pricing";
import { Settings } from "./blocks/Settings";
import { navigate, usePath } from "./router";

const BRAND = "{{title}}";

/** Links da barra lateral. A ordem aqui é a ordem na tela. */
const LINKS: AppShellLink[] = [
  { href: "/", label: "Visão geral", icon: <Icon name="home" /> },
  { href: "/clientes", label: "Clientes", icon: <Icon name="users" /> },
  { href: "/checkout", label: "Checkout", icon: <Icon name="cart" /> },
  { href: "/precos", label: "Preços", icon: <Icon name="coin" /> },
  { href: "/configuracoes", label: "Configurações", icon: <Icon name="gear" /> },
];

/** Rotas dentro da casca (com barra lateral). Adicione uma tela: uma linha aqui e outra em LINKS. */
const ROUTES: Record<string, () => ReactNode> = {
  "/": () => <Dashboard nav={false} brand={BRAND} />,
  "/clientes": () => <Customers />,
  "/checkout": () => <CheckoutPix />,
  "/precos": () => <Pricing />,
  "/configuracoes": () => <Settings />,
};

export function App() {
  const path = usePath();
  const title = path === "/entrar" ? "Entrar" : (LINKS.find((l) => l.href === path)?.label ?? "Página não encontrada");

  useEffect(() => {
    document.title = `${title} · ${BRAND}`;
  }, [title]);

  // Telas sem a casca (sem barra lateral).
  if (path === "/entrar") return <Login onSubmit={async () => navigate("/")} />;

  const page = ROUTES[path];
  return (
    <AppShell
      brand={BRAND}
      links={LINKS}
      current={path}
      onNavigate={navigate}
      footer={
        <Sidebar.Item
          href="/entrar"
          icon={<Icon name="lock" />}
          onClick={(e) => {
            e.preventDefault();
            navigate("/entrar");
          }}
        >
          Sair
        </Sidebar.Item>
      }
    >
      {page ? page() : <NotFound embedded path={path} onHome={() => navigate("/")} />}
    </AppShell>
  );
}
