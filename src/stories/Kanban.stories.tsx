import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Kanban } from "../index";

const code = `function Demo() {
  const [cards, setCards] = useState([
    { id: "1", column: "todo", title: "Conferir estoque" },
    { id: "2", column: "todo", title: "Responder avaliações" },
    { id: "3", column: "doing", title: "Montar pedido #1042" },
  ]);
  return (
    <Kanban
      label="Tarefas da loja"
      columns={[
        { id: "todo", title: "A fazer" },
        { id: "doing", title: "Fazendo" },
        { id: "done", title: "Feito" },
      ]}
      cards={cards}
      onMove={(id, column) => setCards(cards.map((c) => (c.id === id ? { ...c, column } : c)))}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Kanban> = {
  title: "Dados/Kanban",
  component: Kanban,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Quadro em colunas com arrastar e o seletor Mover para, que funciona no teclado e no toque.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Kanban> = { render: () => <LiveExample code={code} /> };
