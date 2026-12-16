import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";
import { themes } from "storybook/theming";
import { SONIDO_THEMES, SonidoProvider } from "../src";
import { LiveDocsPage } from "./live";

function applyTheme(theme?: string) {
  document.body.classList.add("sn-body");
  const root = document.documentElement;
  if (!theme || theme === "dark") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

// As páginas de docs (LiveDocsPage) ficam fora de qualquer história, então o decorator não roda lá.
// Por isso o tema também segue o canal de globals, valendo para histórias e docs.
if (typeof window !== "undefined") {
  const channel = addons.getChannel();
  const onGlobals = (e: { globals?: Record<string, unknown> }) => applyTheme(e?.globals?.theme as string | undefined);
  channel.on(SET_GLOBALS, onGlobals);
  channel.on(GLOBALS_UPDATED, onGlobals);
}

const withTheme: Decorator = (Story, ctx) => {
  const theme = ctx.globals.theme as string;
  useEffect(() => applyTheme(theme), [theme]);
  return <Story />;
};

// Idioma e direção vêm da barra de ferramentas: toda história roda dentro do SonidoProvider.
const withLocale: Decorator = (Story, ctx) => {
  const locale = (ctx.globals.locale as string) || "pt-BR";
  const dir = (ctx.globals.dir as "ltr" | "rtl") || "ltr";
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [dir, locale]);
  return (
    <SonidoProvider locale={locale} dir={dir}>
      <Story />
    </SonidoProvider>
  );
};

const preview: Preview = {
  decorators: [withLocale, withTheme],
  globalTypes: {
    theme: {
      description: "Tema do Sonido",
      toolbar: {
        title: "Tema",
        icon: "paintbrush",
        items: SONIDO_THEMES.map((t) => ({ value: t.id, title: t.label })),
        dynamicTitle: true,
      },
    },
    locale: {
      description: "Idioma dos textos internos, datas e números",
      toolbar: {
        title: "Idioma",
        icon: "globe",
        items: [
          { value: "pt-BR", title: "Português" },
          { value: "en-US", title: "English" },
          { value: "es-AR", title: "Español" },
        ],
        dynamicTitle: true,
      },
    },
    dir: {
      description: "Direção do texto",
      toolbar: {
        title: "Direção",
        icon: "transfer",
        items: [
          { value: "ltr", title: "LTR" },
          { value: "rtl", title: "RTL" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "dark", locale: "pt-BR", dir: "ltr" },
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    a11y: { test: "error" },
    docs: { page: LiveDocsPage, codePanel: true, theme: themes.dark },
    options: {
      storySort: {
        order: [
          "Começar",
          "Ações",
          "Formulários",
          "Exibição",
          "Feedback",
          "Superfícies",
          "Navegação",
          "Layout",
          "Dados",
          "Mídia",
          "Widgets",
          "Assistente",
          "IA",
          "Movimento",
          "Temas",
          "Blocos",
        ],
      },
    },
  },
  tags: ["autodocs"],
};

export default preview;
