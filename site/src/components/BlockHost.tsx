import { type ComponentType, lazy, Suspense, useState } from "react";
import type { AppShellLink } from "../../../blocks/AppShell";
import { Icon } from "../../../blocks/icons";

// Cada bloco num pedaço próprio: a página de um bloco só baixa aquele bloco.
const pick = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })));

const Dashboard = pick(() => import("../../../blocks/Dashboard"), "Dashboard");
const Customers = pick(() => import("../../../blocks/Customers"), "Customers");
const CheckoutPix = pick(() => import("../../../blocks/CheckoutPix"), "CheckoutPix");
const Pricing = pick(() => import("../../../blocks/Pricing"), "Pricing");
const Settings = pick(() => import("../../../blocks/Settings"), "Settings");
const Login = pick(() => import("../../../blocks/Login"), "Login");
const Overview = pick(() => import("../../../blocks/Overview"), "Overview");
const DataTableRecipe = pick(() => import("../../../blocks/DataTableRecipe"), "DataTableRecipe");
const NotFound = lazy(() =>
  import("../../../blocks/NotFound").then((m) => ({
    default: () => <m.NotFound path="/loja/produto-antigo" homeHref={import.meta.env.BASE_URL} />,
  })),
);
const AppShellDemo = lazy(() => import("../../../blocks/AppShell").then((m) => ({ default: shellDemo(m.AppShell) })));

const LINKS: AppShellLink[] = [
  { href: "/", label: "Visão geral", icon: <Icon name="home" /> },
  { href: "/clientes", label: "Clientes", icon: <Icon name="users" /> },
  { href: "/precos", label: "Preços", icon: <Icon name="coin" /> },
  { href: "/configuracoes", label: "Configurações", icon: <Icon name="gear" /> },
];

/** A casca com navegação de verdade entre as telas (sem roteador: estado local). */
function shellDemo(AppShell: typeof import("../../../blocks/AppShell").AppShell) {
  return function Demo() {
    const [path, setPath] = useState("/");
    const page: Record<string, ComponentType> = {
      "/": Overview,
      "/clientes": Customers,
      "/precos": Pricing,
      "/configuracoes": Settings,
    };
    const Page = page[path] ?? Overview;
    return (
      <AppShell brand="Minha Loja" links={LINKS} current={path} onNavigate={setPath}>
        <Suspense fallback={null}>
          <Page />
        </Suspense>
      </AppShell>
    );
  };
}

const BLOCKS: Record<string, ComponentType> = {
  AppShell: AppShellDemo,
  Dashboard,
  Login,
  CheckoutPix,
  Settings,
  Customers,
  Pricing,
  NotFound,
  DataTableRecipe,
  Overview,
};

/** Renderiza um bloco pronto pelo nome do export (o mesmo do registry). */
export default function BlockHost({ name }: { name: string }) {
  const Block = BLOCKS[name];
  if (!Block) return null;
  return (
    <Suspense fallback={null}>
      <Block />
    </Suspense>
  );
}
