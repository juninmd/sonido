import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TreeView } from "../index";

const code = `function Demo() {
  const [sel, setSel] = useState("button");
  const items = [
    {
      id: "src",
      label: "src",
      meta: "12",
      children: [
        {
          id: "components",
          label: "components",
          children: [
            { id: "button", label: "Button.tsx", meta: "2 KB" },
            { id: "dialog", label: "Dialog.tsx", meta: "3 KB" },
          ],
        },
        { id: "tokens", label: "tokens.css", meta: "9 KB" },
      ],
    },
    { id: "readme", label: "README.md", meta: "6 KB" },
  ];
  return (
    <div style={{ maxWidth: 320 }}>
      <TreeView label="Arquivos" items={items} selected={sel} onSelect={setSel} defaultExpanded={["src", "components"]} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TreeView> = {
  title: "Navegação/TreeView",
  component: TreeView,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Árvore (padrão tree ARIA): setas abrem, fecham e navegam; Home/End; digitar uma letra pula para o item.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TreeView> = { render: () => <LiveExample code={code} /> };
