# Começar

[← Documentação](../README.md)

## Requisitos

- React 18 ou 19 (`react` e `react-dom` são dependências de par)
- Qualquer bundler com ESM: Vite, Next.js, Remix, Rsbuild, Parcel
- Node 20 ou mais novo para a CLI

## Opção 1: app novo com a CLI

```bash
npx @juninmd/sonido create meu-app --title "Minha Loja"
cd meu-app && npm install && npm run dev
```

Sai pronto um app Vite + React + TypeScript com:

- barra lateral que vira gaveta no celular e no tablet em pé e fica só com ícones no tablet deitado;
- rotas `/`, `/clientes`, `/checkout`, `/precos`, `/configuracoes`, `/entrar` e 404;
- as telas copiadas para `src/blocks` (o código é seu, edite à vontade);
- um `AGENTS.md` com as regras de UI para o seu agente de IA seguir.

Opções úteis: `--theme auto` (segue o claro/escuro do sistema), `--theme aurora`, `--locale en-US`.

## Opção 2: projeto que já existe

```bash
npm install @juninmd/sonido
```

Importe o CSS **uma vez**, na raiz do app:

```tsx
import "@juninmd/sonido/styles.css";
```

E coloque `class="sn-body"` no `<body>` para herdar fonte, cor e fundo do tema.

Ou deixe a CLI preparar tudo (provider, estilos, tema e `components.json`):

```bash
npx @juninmd/sonido init --theme auto
```

### Vite

```tsx
// src/main.tsx
import { createRoot } from "react-dom/client";
import { SonidoProvider } from "@juninmd/sonido";
import "@juninmd/sonido/styles.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <SonidoProvider locale="pt-BR">
    <App />
  </SonidoProvider>,
);
```

### Next.js (App Router)

O pacote já sai com `"use client"`, então os componentes funcionam direto em Server Components.

```tsx
// app/layout.tsx
import "@juninmd/sonido/styles.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <body className="sn-body">{children}</body>
    </html>
  );
}
```

## Com Tailwind v4

O Sonido não depende do Tailwind, mas convive com ele. Siga a ordem de camadas descrita em [Temas e tokens](temas.md#tailwind-v4).

## Fontes

Os tokens usam **Inter** no texto e **Bricolage Grotesque** nos títulos, com fallback para as fontes do sistema. Para usar as fontes do design:

```bash
npm install @fontsource-variable/inter @fontsource-variable/bricolage-grotesque
```

```ts
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
```

## Primeiro componente

```tsx
import { Button, Container, Grid, Section, Stat } from "@juninmd/sonido";

export function Semana() {
  return (
    <Container>
      <Section title="Sua semana" action={<Button>Nova meta</Button>}>
        <Grid min="200px" max={3}>
          <Stat label="Horas" value={86} />
          <Stat label="Lições" value={42} />
          <Stat label="Sequência" value={12} />
        </Grid>
      </Section>
    </Container>
  );
}
```

Monte o layout com `Container`, `Section`, `Stack` e `Grid` em vez de `div` com flex e margens à mão: o espaço segue a escala e nada vaza no celular.

## Pontos de entrada do pacote

| Import                         | O que é                                              |
| ------------------------------ | ---------------------------------------------------- |
| `@juninmd/sonido`              | Componentes, hooks e utilitários (ESM, tree-shaking) |
| `@juninmd/sonido/styles.css`   | Todo o CSS, com os tokens dos 8 temas                |
| `@juninmd/sonido/tokens`       | Tokens em JS (`color`, `space`, `duration`...)       |
| `@juninmd/sonido/tokens.css`   | Só as variáveis `--sn-*`                             |
| `@juninmd/sonido/tokens.json`  | Tokens no formato W3C DTCG (Figma, Style Dictionary) |
| `@juninmd/sonido/tailwind.css` | `@theme` do Tailwind v4 apontando para os tokens     |
| `@juninmd/sonido/theme`        | `createTheme`, `themeToCss`, `contrastRatio`         |

## Próximos passos

- [Catálogo de componentes](../componentes.md)
- [Temas e tokens](temas.md)
- [Telas prontas e CLI](cli-e-blocos.md)
