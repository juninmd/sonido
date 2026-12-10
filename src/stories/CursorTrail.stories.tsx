import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { CursorTrail } from "../index";

const code = `function Demo() {
  const [variant, setVariant] = useState("comet");
  return (
    <Stack gap="md">
      <div
        style={{
          position: "relative",
          height: 240,
          display: "grid",
          placeItems: "center",
          borderRadius: 16,
          border: "1px solid var(--sn-color-border-soft)",
          background: "var(--sn-color-surface)",
        }}
      >
        <CursorTrail variant={variant} />
        <Text weight="strong">Mexa o mouse aqui</Text>
      </div>
      <SegmentedControl
        label="Efeito"
        options={[
          { value: "comet", label: "Cometa" },
          { value: "sparks", label: "Faíscas" },
          { value: "ring", label: "Anel" },
        ]}
        value={variant}
        onChange={setVariant}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof CursorTrail> = {
  title: "Movimento/CursorTrail",
  component: CursorTrail,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Efeito decorativo que acompanha o mouse dentro de uma área: cometa, faíscas ou anel. Some no toque e com movimento reduzido.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof CursorTrail> = { render: () => <LiveExample code={code} /> };
