import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ContextMenu } from "../index";

const code = `function Demo() {
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack gap="md">
      <ContextMenu>
        <ContextMenu.Trigger>
          <Card>
            <Text size="sm">Clique direito aqui, ou foque e pressione Shift+F10</Text>
          </Card>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onSelect={() => setLast("Copiar")}>
            Copiar
            <ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Item onSelect={() => setLast("Colar")}>
            Colar
            <ContextMenu.Shortcut>⌘V</ContextMenu.Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Sub>
            <ContextMenu.SubTrigger>Mover para</ContextMenu.SubTrigger>
            <ContextMenu.SubContent>
              <ContextMenu.Item onSelect={() => setLast("Arquivo")}>Arquivados</ContextMenu.Item>
              <ContextMenu.Item onSelect={() => setLast("Lixeira")}>Lixeira</ContextMenu.Item>
            </ContextMenu.SubContent>
          </ContextMenu.Sub>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive" onSelect={() => setLast("Excluir")}>
            Excluir
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ContextMenu> = {
  title: "Navegação/ContextMenu",
  component: ContextMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Menu de contexto: abre com clique direito ou Shift+F10 sobre o gatilho, na posição do ponteiro (ou do foco). Mesmas peças do DropdownMenu; Esc devolve o foco ao elemento que estava focado.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ContextMenu> = { render: () => <LiveExample code={code} /> };
