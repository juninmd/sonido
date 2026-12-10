import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ShaderBackground } from "../index";

const code = `function Demo() {
  const [variant, setVariant] = useState("aurora");
  return (
    <Stack gap="md">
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
        <ShaderBackground variant={variant} />
        <Text weight="strong" style={{ position: "relative" }}>
          Conteúdo sobre o fundo
        </Text>
      </div>
      <SegmentedControl
        label="Efeito"
        options={[
          { value: "aurora", label: "Aurora" },
          { value: "waves", label: "Ondas" },
          { value: "plasma", label: "Plasma" },
        ]}
        value={variant}
        onChange={setVariant}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ShaderBackground> = {
  title: "Superfícies/ShaderBackground",
  component: ShaderBackground,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Fundo animado em WebGL com as cores do tema: aurora, ondas ou plasma. Pausa fora da tela, vira quadro parado com movimento reduzido e degradê onde não há WebGL.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ShaderBackground> = { render: () => <LiveExample code={code} /> };
