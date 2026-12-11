import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Label } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="lg" style={{ maxWidth: 360 }}>
      <Stack gap="sm">
        <Label htmlFor="nome" required>Nome completo</Label>
        <input id="nome" type="text" placeholder="Como aparece no cartão" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="apelido" optional>Apelido</Label>
        <input id="apelido" type="text" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="email" invalid required>E-mail</Label>
        <input id="email" type="email" defaultValue="ana@" aria-invalid="true" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="codigo" disabled>Código</Label>
        <input id="codigo" type="text" defaultValue="A1B2" disabled />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Label> = {
  title: "Formulários/Label",
  component: Label,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Rótulo de campo com a mesma tipografia do \`TextField\`. Ligue ao controle com \`htmlFor\` para que o clique e o leitor de tela o associem. \`required\` mostra o asterisco e anuncia "obrigatório"; \`optional\` mostra "opcional"; \`invalid\` usa a cor de perigo; \`disabled\` (ou um controle desabilitado dentro do rótulo) reduz a opacidade.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Label> = { render: () => <LiveExample code={code} /> };
