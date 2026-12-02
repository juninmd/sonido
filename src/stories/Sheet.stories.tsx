import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Sheet } from "../index";

const code = `function Demo() {
  return (
    <Sheet>
      <Sheet.Trigger asChild>
        <Button>Abrir painel</Button>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Filtros</Sheet.Title>
          <Sheet.Description>Ajuste a lista de clientes.</Sheet.Description>
        </Sheet.Header>
        <Sheet.Footer>
          <Sheet.Close asChild>
            <Button variant="secondary">Fechar</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}
render(<Demo />);`;

const meta: Meta<typeof Sheet> = {
  title: "Ações/Sheet",
  component: Sheet,
  parameters: {
    sonido: { code },
    docs: {
      description: { component: 'Painel lateral do shadcn: é o `Dialog` com `variant="drawer"` e as mesmas partes.' },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Sheet> = { render: () => <LiveExample code={code} /> };
