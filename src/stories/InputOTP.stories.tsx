import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { InputOTP } from "../index";

const code = `function Demo() {
  const [code, setCode] = useState("");
  return (
    <Stack gap="md">
      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        onComplete={(c) => console.log("código completo", c)}
        aria-label="Código de verificação"
      >
        <InputOTP.Group>
          <InputOTP.Slot index={0} />
          <InputOTP.Slot index={1} />
          <InputOTP.Slot index={2} />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot index={3} />
          <InputOTP.Slot index={4} />
          <InputOTP.Slot index={5} />
        </InputOTP.Group>
      </InputOTP>
      <Text>{code.length === 6 ? "Código completo: " + code : "Digite os 6 dígitos, cole o código ou use as setas."}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof InputOTP> = {
  title: "Formulários/InputOTP",
  component: InputOTP,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Código de uso único em caixinhas. Aceita colar o código inteiro, setas para mover o cursor e backspace; o celular sugere o código recebido por SMS (\`autocomplete="one-time-code"\`). Por padrão só aceita dígitos: use \`pattern\` para outros caracteres.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof InputOTP> = { render: () => <LiveExample code={code} /> };
