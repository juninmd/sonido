import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SiteFooter } from "../index";

const code = `function Demo() {
  return (
    <SiteFooter
      brand="Loja Sonido"
      description="Vendas, estoque e clientes em um só lugar."
      columns={[
        { title: "Produto", links: [{ label: "Preços", href: "#precos" }, { label: "Novidades", href: "#novidades" }] },
        { title: "Ajuda", links: [{ label: "Central", href: "#ajuda" }, { label: "Contato", href: "#contato" }] },
      ]}
      note="© 2026 Loja Sonido"
      wordmark="SONIDO"
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SiteFooter> = {
  title: "Navegação/SiteFooter",
  component: SiteFooter,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Rodapé de site com marca, colunas de links, linha legal e nome grande opcional.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SiteFooter> = { render: () => <LiveExample code={code} /> };
