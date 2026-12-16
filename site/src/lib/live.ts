/** Exemplo pronto para colar (com imports) → código do editor ao vivo (escopo global, `render`). */
export function toLive(example: string) {
  return `${example
    .replace(/^import [^\n]*\n/gm, "")
    .replace(/^\/\/ Ícone de exemplo[^\n]*\nconst Icon = [^\n]*\n/m, "")
    .replace(/^export default function Demo\(/m, "function Demo(")
    .trim()}\n\nrender(<Demo />);\n`;
}
