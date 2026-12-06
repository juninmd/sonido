import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FilterMenu } from "../index";

const code = `function Demo() {
  const [filters, setFilters] = useState({ etapa: ["novo"] });
  const groups = [
    {
      id: "etapa",
      label: "Etapa",
      options: [
        { id: "novo", label: "Lead novo" },
        { id: "qualificado", label: "Qualificado" },
        { id: "ganho", label: "Ganho" },
      ],
    },
    {
      id: "tamanho",
      label: "Tamanho da conta",
      chipPrefix: "Conta: ",
      options: [
        { id: "pequena", label: "Até R$ 5 mil" },
        { id: "media", label: "R$ 5 a 50 mil" },
        { id: "grande", label: "Acima de R$ 50 mil" },
      ],
    },
    {
      id: "regiao",
      label: "Região",
      options: [
        { id: "sul", label: "Sul" },
        { id: "sudeste", label: "Sudeste" },
        { id: "nordeste", label: "Nordeste" },
      ],
    },
  ];
  return <FilterMenu groups={groups} value={filters} onChange={setFilters} defaultOpen={["etapa", "tamanho"]} />;
}

render(<Demo />);
`;

const meta: Meta<typeof FilterMenu> = {
  title: "Formulários/FilterMenu",
  component: FilterMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Filtros agrupados com escolhas removíveis no topo, grupos recolhíveis e limpar tudo. O painel tem um foco só de tabulação: as setas andam pelas linhas, Espaço seleciona, seta para a direita abre o grupo e para a esquerda volta ao cabeçalho. Para uma escolha única de lista curta, use \`Select\` ou \`SegmentedControl\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FilterMenu> = { render: () => <LiveExample code={code} /> };
