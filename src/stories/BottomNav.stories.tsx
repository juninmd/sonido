import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { BottomNav } from "../index";

const code = `function Demo() {
  const [page, setPage] = useState("home");
  return (
    <div style={{ maxWidth: 390 }}>
      <BottomNav
        label="Principal"
        value={page}
        onChange={setPage}
        items={[
          { id: "home", label: "Início", icon: "⌂" },
          { id: "orders", label: "Pedidos", icon: "≡", badge: 3 },
          { id: "cash", label: "Caixa", icon: "$" },
          { id: "more", label: "Mais", icon: "⋯" },
        ]}
      />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof BottomNav> = {
  title: "Navegação/BottomNav",
  component: BottomNav,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Navegação de rodapé para telas pequenas.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof BottomNav> = { render: () => <LiveExample code={code} /> };
