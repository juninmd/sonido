import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Fieldset } from "../index";

const code = `function Demo() {
  return (
    <Fieldset legend="Endereço de entrega" description="Usamos só para este pedido.">
      <TextField label="Rua" autoComplete="street-address" />
      <TextField label="Cidade" autoComplete="address-level2" />
    </Fieldset>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Fieldset> = {
  title: "Formulários/Fieldset",
  component: Fieldset,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Agrupa campos relacionados com legenda; disabled desliga todos de uma vez.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Fieldset> = { render: () => <LiveExample code={code} /> };
