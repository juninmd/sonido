import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { GridBackground } from "../index";

const code = `function Demo() {
  return (
    <div
      style={{
        position: "relative",
        height: 260,
        border: "1px solid var(--sn-color-border-soft)",
        borderRadius: 16,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        background: "var(--sn-color-bg)",
      }}
    >
      <GridBackground />
      <Text weight="strong">Grade fina atrás do conteúdo</Text>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof GridBackground> = {
  title: "Superfícies/GridBackground",
  component: GridBackground,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Fundo de grade fina em linhas de 1px com a cor da borda do tema, desvanecendo nas bordas e derivando devagar. Use dentro de um pai posicionado, atrás de heróis e seções. Com movimento reduzido, a deriva para.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof GridBackground> = { render: () => <LiveExample code={code} /> };

const dotsCode = code
  .replace("<GridBackground />", '<GridBackground variant="dots" />')
  .replace("Grade fina", "Pontos");

export const Pontos: StoryObj<typeof GridBackground> = { render: () => <LiveExample code={dotsCode} /> };
