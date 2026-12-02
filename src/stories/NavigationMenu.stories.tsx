import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { NavigationMenu } from "../index";

const code = `function Demo() {
  return (
    <NavigationMenu>
      <NavigationMenu.List>
        <NavigationMenu.Item value="produtos">
          <NavigationMenu.Trigger>Produtos</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <Stack gap="xs">
              <NavigationMenu.Link href="#componentes">Componentes</NavigationMenu.Link>
              <NavigationMenu.Link href="#tokens">Tokens</NavigationMenu.Link>
            </Stack>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="recursos">
          <NavigationMenu.Trigger>Recursos</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <Stack gap="xs">
              <NavigationMenu.Link href="#docs">Documentação</NavigationMenu.Link>
              <NavigationMenu.Link href="#changelog">Changelog</NavigationMenu.Link>
            </Stack>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#precos" active>
            Preços
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.Viewport />
      <NavigationMenu.Indicator />
    </NavigationMenu>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof NavigationMenu> = {
  title: "Navegação/NavigationMenu",
  component: NavigationMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Navegação com painéis: clique abre o painel de um item, hover troca entre itens abertos, setas vão entre gatilhos, Esc fecha e devolve o foco. `NavigationMenu.Viewport` (opcional) mostra o painel aberto num lugar só, sob a barra, e `NavigationMenu.Indicator` (opcional) marca o item aberto. `NavigationMenu.Link` com `active` marca a página atual.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof NavigationMenu> = { render: () => <LiveExample code={code} /> };
