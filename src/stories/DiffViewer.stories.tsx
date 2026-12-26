import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DiffViewer } from "../index";

const code = `function Demo() {
  const diff = [
    "diff --git a/src/utils/prazo.ts b/src/utils/prazo.ts",
    "index 3f2a1c0..8e4b7d2 100644",
    "--- a/src/utils/prazo.ts",
    "+++ b/src/utils/prazo.ts",
    "@@ -1,4 +1,10 @@",
    " export function diasUteis(inicio: Date, fim: Date): number {",
    "-  const dias = Math.round((fim.getTime() - inicio.getTime()) / 86400000);",
    "-  return dias;",
    "+  let dias = 0;",
    "+  const cursor = new Date(inicio);",
    "+  while (cursor < fim) {",
    "+    const dow = cursor.getDay();",
    "+    if (dow !== 0 && dow !== 6) dias += 1;",
    "+    cursor.setDate(cursor.getDate() + 1);",
    "+  }",
    "+  return dias;",
    " }",
    "",
    "diff --git a/src/test/prazo.test.ts b/src/test/prazo.test.ts",
    "new file mode 100644",
    "--- /dev/null",
    "+++ b/src/test/prazo.test.ts",
    "@@ -0,0 +1,6 @@",
    "+import { expect, it } from \\"vitest\\";",
    "+import { diasUteis } from \\"../utils/prazo\\";",
    "+",
    "+it(\\"conta apenas dias úteis\\", () => {",
    "+  expect(diasUteis(new Date(2026, 11, 18), new Date(2026, 11, 28))).toBe(8);",
    "+});",
  ].join("\\n");
  return (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <DiffViewer diff={diff} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DiffViewer> = {
  title: "Exibição/DiffViewer",
  component: DiffViewer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Mostra um diff unificado com um ou vários arquivos: cabeçalho com caminho e contagem de adições/remoções, numeração antiga e nova, destaque de linhas alteradas e estado vazio ou binário. O texto é renderizado como código, sem interpretar HTML.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DiffViewer> = { render: () => <LiveExample code={code} /> };
