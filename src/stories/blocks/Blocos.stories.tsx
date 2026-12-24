import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckoutPix, Customers, Dashboard, Login, NotFound, Overview, Pricing, Settings } from "../../../blocks";
import checkoutSrc from "../../../blocks/CheckoutPix.tsx?raw";
import customersSrc from "../../../blocks/Customers.tsx?raw";
import dashboardSrc from "../../../blocks/Dashboard.tsx?raw";
import loginSrc from "../../../blocks/Login.tsx?raw";
import notFoundSrc from "../../../blocks/NotFound.tsx?raw";
import overviewSrc from "../../../blocks/Overview.tsx?raw";
import pricingSrc from "../../../blocks/Pricing.tsx?raw";
import settingsSrc from "../../../blocks/Settings.tsx?raw";

const meta: Meta = {
  title: "Blocos/Telas prontas",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Telas inteiras feitas só com componentes do Sonido. Copie para o seu projeto com `npx @juninmd/sonido add <bloco>`: o código vira seu, para editar à vontade, e segue os 10 temas, o idioma e o RTL do `SonidoProvider`.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const story = (name: string, src: string, render: () => React.ReactElement): Story => ({
  render,
  parameters: {
    docs: {
      description: { story: `\`npx @juninmd/sonido add ${name}\`` },
      source: { code: src, language: "tsx" },
    },
  },
});

export const Painel = story("dashboard", dashboardSrc, () => <Dashboard />);
export const PainelErro = story("dashboard", dashboardSrc, () => <Dashboard status="error" />);
export const PainelCarregando = story("dashboard", dashboardSrc, () => <Dashboard status="loading" />);
export const VisaoGeral = story("overview", overviewSrc, () => <Overview />);
export const Entrar = story("login", loginSrc, () => <Login />);
export const CheckoutComPix = story("checkout-pix", checkoutSrc, () => <CheckoutPix />);
export const Configuracoes = story("settings", settingsSrc, () => <Settings />);
export const Clientes = story("customers", customersSrc, () => <Customers />);
export const Precos = story("pricing", pricingSrc, () => <Pricing />);
export const ClientesComErro = story("customers", customersSrc, () => <Customers status="error" />);
export const Pagina404 = story("not-found", notFoundSrc, () => <NotFound path="/loja/produto-antigo" />);
