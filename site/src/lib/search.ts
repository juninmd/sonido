import { components, groupSlug, kebab, registry } from "./registry";

export interface SearchItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  keywords?: string;
  /** Caminho relativo à base do site, sem barra inicial. */
  path: string;
}

const PAGES: SearchItem[] = [
  { id: "p-home", label: "Início", group: "Páginas", path: "" },
  { id: "p-start", label: "Começar: instalar e usar", group: "Páginas", path: "comecar/", keywords: "install npm" },
  { id: "p-comp", label: "Todos os componentes", group: "Páginas", path: "componentes/" },
  { id: "p-blocks", label: "Blocos: telas prontas", group: "Páginas", path: "blocos/" },
  { id: "p-themes", label: "Temas e tokens", group: "Páginas", path: "temas/", keywords: "cores dark light" },
  { id: "p-ai", label: "IA, MCP e CLI", group: "Páginas", path: "ia/", keywords: "agente llms shadcn create" },
  { id: "p-utils", label: "Utilitários", group: "Páginas", path: "utilitarios/", keywords: "cpf cnpj pix formatar" },
  { id: "p-sb", label: "Storybook (playground)", group: "Páginas", path: "storybook/" },
];

const strip = (s: string) => s.replace(/`/g, "");

/** Índice da busca (⌘K): páginas, componentes, blocos e utilitários. */
export const searchIndex: SearchItem[] = [
  ...PAGES,
  ...components.map((c) => ({
    id: `c-${c.name}`,
    label: c.name,
    group: "Componentes",
    hint: c.group,
    keywords: `${strip(c.description)} ${(c.subcomponents ?? []).join(" ")}`,
    path: `componentes/${kebab(c.name)}/`,
  })),
  ...registry.blocks.map((b) => ({
    id: `b-${b.name}`,
    label: b.title,
    group: "Blocos",
    hint: b.name,
    keywords: strip(b.description),
    path: `blocos/#${b.name}`,
  })),
  ...registry.utilities
    .filter((u) => u.description)
    .map((u) => ({
      id: `u-${u.name}`,
      label: u.name,
      group: "Utilitários",
      keywords: strip(u.description).slice(0, 120),
      path: `utilitarios/#${u.name}`,
    })),
];

export { groupSlug };
