import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckoutPix, Dashboard, Login, Settings } from "../../../blocks";
import checkoutSrc from "../../../blocks/CheckoutPix.tsx?raw";
import dashboardSrc from "../../../blocks/Dashboard.tsx?raw";
import loginSrc from "../../../blocks/Login.tsx?raw";
import settingsSrc from "../../../blocks/Settings.tsx?raw";

const meta: Meta = {
  title: "Blocos/Telas prontas",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Telas inteiras feitas só com componentes do Sonido. Copie para o seu projeto com `npx @juninmd/sonido add <bloco>`: o código vira seu, para editar à vontade, e segue os 8 temas, o idioma e o RTL do `SonidoProvider`.",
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
export const Entrar = story("login", loginSrc, () => <Login />);
export const CheckoutComPix = story("checkout-pix", checkoutSrc, () => <CheckoutPix />);
export const Configuracoes = story("settings", settingsSrc, () => <Settings />);
