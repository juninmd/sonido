import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FloatingHeader } from "../index";

const code = `function Demo() {
  return (
    <FloatingHeader
      brand={<Text weight="strong">Sonido</Text>}
      brandHref="#"
      links={[
        { label: "Componentes", href: "#", current: true },
        { label: "Blocos", href: "#" },
        { label: "Temas", href: "#" },
      ]}
      actions={<Button size="sm" variant="primary">Instalar</Button>}
      menuExtra={<Button size="sm" variant="primary">Instalar</Button>}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof FloatingHeader> = {
  title: "Navegação/FloatingHeader",
  component: FloatingHeader,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cabeçalho em pílula de vidro que flutua sobre o conteúdo. Usa container query: quando o pai fica abaixo de 460px, os links viram um menu compacto que fecha com Esc.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FloatingHeader> = { render: () => <LiveExample code={code} /> };
