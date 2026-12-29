import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AppHeader } from "../index";

const code = `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <AppHeader
      brand={<Text weight="strong">Sonido</Text>}
      brandIcon={<Icon name="film" />}
      brandHref="#"
      links={[
        { label: "Componentes", href: "#", current: true },
        { label: "Blocos", href: "#" },
        { label: "Temas", href: "#" },
      ]}
      search={<Button size="sm" variant="secondary" iconStart={<Icon name="search" />}>Buscar…</Button>}
      searchCompact={<Button size="icon" variant="secondary" aria-label="Buscar"><Icon name="search" /></Button>}
      actions={<Button size="sm" variant="primary">Instalar</Button>}
      onMenu={() => setOpen(!open)}
      menuOpen={open}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AppHeader> = {
  title: "Navegação/AppHeader",
  component: AppHeader,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Barra superior de uma linha para o app. Em tela larga mostra marca, links, busca e ações; abaixo de 720px a busca usa a versão compacta e abaixo de 560px a marca vira ícone e os links somem. Nada quebra em duas linhas. Use \`onMenu\` para abrir o menu lateral do celular.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AppHeader> = { render: () => <LiveExample code={code} /> };
