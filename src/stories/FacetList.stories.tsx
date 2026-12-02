import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FacetList } from "../index";

const code = `const plataformas = [
  { id: "ps2", label: "PlayStation 2", count: 42, color: "#2f4ea1" },
  { id: "snes", label: "Super Nintendo", count: 31, color: "#7b5ea7" },
  { id: "gc", label: "GameCube", count: 18, color: "#5b4b9a" },
  { id: "gba", label: "Game Boy Advance", count: 15, color: "#4b3f8f" },
  { id: "md", label: "Mega Drive", count: 12, color: "#1f1f1f" },
  { id: "n64", label: "Nintendo 64", count: 9, color: "#2f8f4b" },
  { id: "psp", label: "PSP", count: 7, color: "#333a4a" },
  { id: "pc", label: "PC", count: 120, color: "#3b6ea5" },
  { id: "dc", label: "Dreamcast", count: 4, color: "#e06b2f" },
];

function Demo() {
  const [value, setValue] = useState(null);
  return (
    <FacetList title="Plataformas" facets={plataformas} value={value} onChange={setValue} />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof FacetList> = {
  title: "Dados/FacetList",
  component: FacetList,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Filtro de escolha única com miniatura e contagem. Clicar de novo limpa. Com mais de \`searchMin\` linhas ganha busca sem acento.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FacetList> = { render: () => <LiveExample code={code} /> };
