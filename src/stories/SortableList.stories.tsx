import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SortableList } from "../index";

const code = `function Demo() {
  const [items, setItems] = useState([
    { id: "1", label: "Nightcall", meta: "4:18" },
    { id: "2", label: "Midnight City", meta: "4:03" },
    { id: "3", label: "Intro", meta: "2:08" },
  ]);
  const move = (from, to) => {
    const next = items.slice();
    const moved = next.splice(from, 1)[0];
    next.splice(to, 0, moved);
    setItems(next);
  };
  return (
    <SortableList
      label="Fila de reprodução"
      items={items}
      onReorder={move}
      onRemove={(id) => setItems(items.filter((item) => item.id !== id))}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SortableList> = {
  title: "Ações/SortableList",
  component: SortableList,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Lista com ordem ajustável: arraste uma linha ou use os botões de subir e descer, que funcionam no teclado. O app controla o array e recebe as posições de origem e destino.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SortableList> = { render: () => <LiveExample code={code} /> };
