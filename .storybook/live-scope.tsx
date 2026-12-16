import * as React from "react";
import { z } from "zod";
import * as Sonido from "../src";
import { Icon } from "./doc-icon";

export { Icon };

// Escopo do editor ao vivo, sem nada do Storybook: usado pelas histórias e pelo site (site/).
const ICON_SNIPPET = `// Ícone de exemplo da documentação: troque pelo seu set (lucide-react, phosphor...).
const Icon = ({ name }) => <span aria-hidden>★</span>;
`;

const pick = (o: object) =>
  Object.fromEntries(Object.entries(o).filter(([k]) => /^[A-Za-z_$][\w$]*$/.test(k) && k !== "default"));

export const scope = { React, ...pick(React), ...pick(Sonido), Icon, z };

const EXPORTS = new Set(Object.keys(Sonido));
const HOOKS = ["useState", "useEffect", "useRef", "useMemo", "useCallback"];

/** Código pronto para colar: imports + exemplo, sem a chamada `render` do playground. */
export function toCopy(source: string) {
  // `React.useState` funciona no editor ao vivo (React está no escopo), mas não colado num arquivo: vira import.
  const code = source.replace(/\bReact\.(use[A-Z]\w*)/g, "$1");
  const ids = new Set(code.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []);
  const lib = [...EXPORTS].filter((n) => ids.has(n)).sort();
  const hooks = HOOKS.filter((h) => ids.has(h));
  const body = code.replace(/\n*render\(<Demo \/>\);?\s*$/, "\n").replace(/^function Demo\(/m, "export function Demo(");
  const lines = [];
  if (hooks.length) lines.push(`import { ${hooks.join(", ")} } from "react";`);
  if (lib.length) lines.push(`import { ${lib.join(", ")} } from "@juninmd/sonido";`);
  if (/\bz\./.test(code)) lines.push('import { z } from "zod";');
  lines.push('import "@juninmd/sonido/styles.css";');
  return `${lines.join("\n")}\n\n${ids.has("Icon") ? `${ICON_SNIPPET}\n` : ""}${body}`;
}
