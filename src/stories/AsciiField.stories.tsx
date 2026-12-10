import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AsciiField } from "../index";

const code = `function Demo() {
  return (
    <Grid min="240px">
    <div
      style={{
        position: "relative",
        height: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        borderRadius: 16,
        border: "1px solid var(--sn-color-border-soft)",
        background: "var(--sn-color-bg)",
      }}
    >
        <AsciiField />
        <Text weight="strong" style={{ position: "relative" }}>
          Passe o mouse
        </Text>
      </div>
    <div
      style={{
        position: "relative",
        height: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        borderRadius: 16,
        border: "1px solid var(--sn-color-border-soft)",
        background: "var(--sn-color-bg)",
      }}
    >
        <AsciiField variant="wave" />
        <Text weight="strong" style={{ position: "relative" }}>
          Onda
        </Text>
      </div>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AsciiField> = {
  title: "Superfícies/AsciiField",
  component: AsciiField,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Fundo de caracteres em canvas: acende por onde o ponteiro passa ou corre em onda.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AsciiField> = { render: () => <LiveExample code={code} /> };
