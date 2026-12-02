import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DropdownMenu } from "../index";

const code = `function Demo() {
  const [side, setSide] = useState(true);
  const [view, setView] = useState("lista");
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack direction="row" align="start">
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Conta</DropdownMenu.Label>
          <DropdownMenu.Item onSelect={() => setLast("Perfil")}>
            Perfil
            <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
          <DropdownMenu.Item disabled>Configurações</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.CheckboxItem checked={side} onCheckedChange={setSide}>
            Barra lateral
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Label>Visão</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={view} onValueChange={setView}>
            <DropdownMenu.RadioItem value="lista">Lista</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="grade">Grade</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
          <DropdownMenu.Separator />
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Compartilhar</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item onSelect={() => setLast("E-mail")}>E-mail</DropdownMenu.Item>
              <DropdownMenu.Item onSelect={() => setLast("Link")}>Copiar link</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="destructive" onSelect={() => setLast("Sair")}>
            Sair
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DropdownMenu> = {
  title: "Navegação/DropdownMenu",
  component: DropdownMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Menu suspenso com itens, marcar, rádio, submenus, rótulos e atalhos. Setas navegam, Esc devolve o foco ao gatilho, clique fora fecha. Use `DropdownMenu.Content` com `align` para alinhar à direita.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DropdownMenu> = { render: () => <LiveExample code={code} /> };
