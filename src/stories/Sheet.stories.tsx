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

const sidesCode = `function Demo() {
  const sides = ["right", "left", "top", "bottom"];
  return (
    <Stack direction="row" gap="sm">
      {sides.map((side) => (
        <Sheet key={side} side={side}>
          <Sheet.Trigger asChild>
            <Button variant="secondary">{side}</Button>
          </Sheet.Trigger>
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>Painel {side}</Sheet.Title>
              <Sheet.Description>Entra e sai pelo mesmo lado.</Sheet.Description>
            </Sheet.Header>
            <Sheet.Footer>
              <Sheet.Close asChild>
                <Button variant="secondary">Fechar</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      ))}
    </Stack>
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

export const Lados: StoryObj<typeof Sheet> = {
  parameters: { sonido: { code: sidesCode } },
  render: () => <LiveExample code={sidesCode} />,
};
