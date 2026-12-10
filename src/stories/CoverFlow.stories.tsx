import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { CoverFlow } from "../index";

const code = `function Demo() {
  const items = ["Verão", "Outono", "Inverno", "Primavera", "Festas"].map((title) => ({
    id: title,
    title,
    content: (
      <Stack align="center" justify="center" style={{ height: "100%" }}>
        <Text weight="strong">{title}</Text>
      </Stack>
    ),
  }));
  return <CoverFlow label="Coleções" items={items} />;
}

render(<Demo />);
`;

const meta: Meta<typeof CoverFlow> = {
  title: "Mídia/CoverFlow",
  component: CoverFlow,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Carrossel em perspectiva, com setas, teclado e arrasto.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof CoverFlow> = { render: () => <LiveExample code={code} /> };
