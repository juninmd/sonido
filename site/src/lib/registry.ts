// Gerado por `npm run registry` (o build:site roda antes). Só no build: nada disto vai para o navegador.
import data from "../../../dist/registry.json";

/**
 * Dados do site, lidos do catálogo gerado pelo `scripts/build-registry.mjs` (o mesmo que o servidor MCP e o
 * llms.txt usam). Assim número de componentes, props e exemplos nunca ficam velhos: saem do código.
 */

export interface Prop {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface Component {
  name: string;
  group: string;
  description: string;
  summary?: string;
  import: string;
  cssImport?: string;
  slots?: string[];
  props: Prop[];
  example?: string;
  docs?: string;
  story?: string;
  source: string;
  subcomponents?: string[];
  parent?: string;
}

export interface Utility {
  name: string;
  description: string;
  source: string;
}

export interface Block {
  name: string;
  title: string;
  description: string;
  file: string;
  export: string;
  add: string;
  uses: string[];
}

export interface Registry {
  name: string;
  version: string;
  homepage: string;
  install: string;
  setup: string[];
  themes: string[];
  density: string[];
  tailwind: string;
  tones: string[];
  components: Component[];
  utilities: Utility[];
  blocks: Block[];
}

export const registry = data as unknown as Registry;

/** Ordem e texto dos grupos no site. Grupo novo no código cai no fim, com a descrição genérica. */
export const GROUPS: { name: string; blurb: string }[] = [
  { name: "Ações", blurb: "Botões, menus e gestos que disparam algo." },
  { name: "Formulários", blurb: "Campos, máscaras do Brasil, datas e validação." },
  { name: "Layout", blurb: "Container, Section, Stack e Grid: espaço só da escala." },
  { name: "Exibição", blurb: "Texto, código, selos e mídia estática." },
  { name: "Feedback", blurb: "Carregando, erro, vazio, avisos e progresso." },
  { name: "Superfícies", blurb: "Cartões, vidro, diálogos e fundos atmosféricos." },
  { name: "Navegação", blurb: "Cabeçalhos, abas, barras laterais e paleta de comandos." },
  { name: "Dados", blurb: "Tabelas, gráficos em SVG e indicadores." },
  { name: "Widgets", blurb: "Peças prontas de app: clima, Pix, chamadas, mapas." },
  { name: "Mídia", blurb: "Players, legendas e galerias." },
  { name: "Movimento", blurb: "Animação com propósito, que some com movimento reduzido." },
  { name: "IA", blurb: "Peças para interfaces de agentes e chat." },
  { name: "Assistente", blurb: "Conversa, raciocínio, ferramentas e aprovação." },
  { name: "Temas", blurb: "Troca de tema, editor e provedores." },
];

export const kebab = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

export const groupSlug = (g: string) =>
  g
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, "-");

/** Componentes com página própria: todos os que têm exemplo (as partes sem exemplo aparecem na página do pai). */
export const components = registry.components.filter((c) => c.example).sort((a, b) => a.name.localeCompare(b.name));

const byName = new Map(registry.components.map((c) => [c.name, c]));
export const findComponent = (name: string) => byName.get(name);

export function groups() {
  const known = new Set(GROUPS.map((g) => g.name));
  const extra = [...new Set(components.map((c) => c.group))].filter((g) => !known.has(g));
  return [...GROUPS, ...extra.map((name) => ({ name, blurb: "" }))]
    .map((g) => ({ ...g, slug: groupSlug(g.name), items: components.filter((c) => c.group === g.name) }))
    .filter((g) => g.items.length > 0);
}

export { toLive } from "./live";

/** Texto de markdown leve (`código`) → HTML seguro. */
export function inline(md = "") {
  return md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

export const stats = {
  components: components.length,
  exports: registry.components.length,
  utilities: registry.utilities.length,
  themes: registry.themes.length,
  blocks: registry.blocks.length,
  version: registry.version,
};
