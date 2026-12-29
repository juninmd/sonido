import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";
import { themes } from "storybook/theming";
import { SONIDO_THEMES, SonidoProvider } from "../src";
import { applyDensity, applyTheme, normalizeGlobals } from "./globals";
import { LiveDocsPage } from "./live";

const withTheme: Decorator = (Story, ctx) => {
  const { theme } = normalizeGlobals(ctx.globals as Record<string, unknown>);
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
  return <Story />;
};

// Idioma, direção e densidade vêm da barra de ferramentas: toda história roda dentro do SonidoProvider.
const withLocale: Decorator = (Story, ctx) => {
  const { locale, dir, density } = normalizeGlobals(ctx.globals as Record<string, unknown>);
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    applyDensity(density);
  }, [dir, locale, density]);
  return (
    <SonidoProvider locale={locale} dir={dir} density={density}>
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
        items: [
          { value: "auto", title: "Automático (sistema)" },
          ...SONIDO_THEMES.map((t) => ({ value: t.id, title: t.label })),
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: "Densidade dos controles, células e cartões",
      toolbar: {
        title: "Densidade",
        icon: "component",
        items: [
          { value: "compact", title: "Compacta" },
          { value: "comfortable", title: "Confortável" },
          { value: "spacious", title: "Espaçosa" },
        ],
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
  initialGlobals: { theme: "dark", density: "comfortable", locale: "pt-BR", dir: "ltr" },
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
