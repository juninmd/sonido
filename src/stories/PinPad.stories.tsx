import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { PinPad } from "../index";

const code = `function Demo() {
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <Stack gap="sm">
      <PinPad
        label="PIN do caixa (teste 1234)"
        error={error}
        onComplete={(pin) => {
          setOk(pin === "1234");
          setError(pin === "1234" ? "" : "PIN incorreto");
        }}
      />
      <Text tone="dim" size="xs">
        {ok ? "Caixa liberado." : "Caixa bloqueado."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof PinPad> = {
  title: "Formulários/PinPad",
  component: PinPad,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Teclado numérico na tela para PIN em caixa e quiosque; aceita o teclado físico e nunca anuncia os dígitos.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof PinPad> = { render: () => <LiveExample code={code} /> };
