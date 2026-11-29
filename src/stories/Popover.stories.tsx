import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Popover } from "../index";

const code = `function Demo() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Popover
        label="Compartilhar"
        trigger={(p) => (
          <Button variant="secondary" {...p}>
            Compartilhar
          </Button>
        )}
      >
        {(close) => (
          <div style={{ display: "grid", gap: 10 }}>
            <strong>Compartilhar lista</strong>
            <TextField label="Link" defaultValue="https://sonido.dev/l/42" />
            <Button onClick={close}>Copiar e fechar</Button>
          </div>
        )}
      </Popover>
      <Popover
        label="Ajuda"
        placement="bottom-end"
        trigger={(p) => (
          <Button variant="ghost" {...p}>
            O que é isso?
          </Button>
        )}
      >
        <p style={{ margin: 0 }}>Alinha pelo fim do gatilho com placement="bottom-end".</p>
      </Popover>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Popover> = {
  title: "Superfícies/Popover",
  component: Popover,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Camada flutuante ancorada no gatilho. Vira para cima quando falta espaço, fecha com Esc ou clique fora e devolve o foco. É a base do \`DatePicker\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Popover> = { render: () => <LiveExample code={code} /> };
