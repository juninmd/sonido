import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Sidebar } from "../index";

const code = `function Demo() {
  const [page, setPage] = useState("inicio");
  const items = [
    ["inicio", "Início", "home"],
    ["biblioteca", "Biblioteca", "grid", 12],
    ["favoritos", "Favoritos", "heart"],
    ["relatorios", "Relatórios", "chart", "novo"],
  ];
  return (
    <div style={{ height: 420, "--sn-sidebar-height": "420px", border: "1px solid var(--sn-color-border)", borderRadius: 16, overflow: "hidden" }}>
      <SidebarProvider breakpoint={520} style={{ height: "100%" }}>
        <Sidebar style={{ height: "100%", position: "relative" }}>
          <Sidebar.Header>
            <strong style={{ padding: "0 10px" }}>Sonido</strong>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group label="Menu">
              {items.map(([key, label, icon, badge]) => (
                <Sidebar.Item
                  key={key}
                  href={"#" + key}
                  icon={<Icon name={icon} />}
                  badge={badge}
                  active={page === key}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(key);
                  }}
                >
                  {label}
                </Sidebar.Item>
              ))}
            </Sidebar.Group>
          </Sidebar.Content>
          <Sidebar.Footer>
            <Sidebar.Item href="#conta" icon={<Icon name="user" />}>
              Antonio
            </Sidebar.Item>
          </Sidebar.Footer>
        </Sidebar>
        <Sidebar.Inset style={{ padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Sidebar.Trigger />
            <Kbd>Ctrl</Kbd> + <Kbd>B</Kbd>
          </div>
          <h3>Página: {page}</h3>
        </Sidebar.Inset>
      </SidebarProvider>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Sidebar> = {
  title: "Navegação/Sidebar",
  component: Sidebar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Barra lateral de app em partes: `Sidebar.Header`, `Sidebar.Content`, `Sidebar.Group`, `Sidebar.Item` (com `icon`, `badge`, `active` e `asChild` para o link do seu router), `Sidebar.Footer`, `Sidebar.Trigger` e `Sidebar.Inset`. Recolhe para só ícones com Ctrl+B e vira gaveta abaixo do `breakpoint`. Estado em `useSidebar()`.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Sidebar> = { render: () => <LiveExample code={code} /> };
