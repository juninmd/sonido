import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ForceGraph } from "../index";

const code = `function Demo() {
  const [last, setLast] = React.useState("—");
  const nodes = [
    { id: "a", label: "Banco central mantém a Selic", group: "Economia" },
    { id: "b", label: "Dólar fecha em queda", group: "Economia" },
    { id: "c", label: "Bolsa renova máxima", group: "Economia" },
    { id: "d", label: "Seleção convoca elenco", group: "Esporte" },
    { id: "e", label: "Final da Copa tem recorde", group: "Esporte" },
    { id: "f", label: "Nova IA gera vídeo", group: "Tecnologia" },
  ];
  const edges = [
    { source: "a", target: "b", weight: 0.8 }, { source: "b", target: "c", weight: 0.6 },
    { source: "d", target: "e", weight: 0.9 }, { source: "a", target: "c", weight: 0.4 },
  ];
  return (
    <Stack gap="sm">
      <ForceGraph label="Correlação entre notícias" nodes={nodes} edges={edges} height={320} onNodeClick={(n) => setLast(n.label)} />
      <Text>Último clique: {last}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ForceGraph> = {
  title: "Dados/ForceGraph",
  component: ForceGraph,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Grafo de força em canvas, sem dependências. Nós agrupados por cor, arestas pesadas puxam os nós para perto; passe o mouse para ver o rótulo. Uma lista oculta dá acesso por teclado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ForceGraph> = { render: () => <LiveExample code={code} /> };
