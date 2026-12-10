import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { PasswordField } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="lg">
      <PasswordField label="Senha atual" />
      <PasswordField label="Nova senha" strength />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof PasswordField> = {
  title: "Formulários/PasswordField",
  component: PasswordField,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Senha com botão de mostrar e, no cadastro, medidor de força com os requisitos marcados ao digitar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof PasswordField> = { render: () => <LiveExample code={code} /> };
