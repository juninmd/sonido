import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ArtifactCard } from "../index";

const code = `function Demo() {
  const [active, setActive] = useState("relatorio");
  const items = [
    {
      id: "relatorio",
      title: "Relatório de vendas",
      kind: "html",
      kindLabel: "HTML",
      version: 2,
      subtitle: "Página editorial com gráficos",
    },
    {
      id: "fluxo",
      title: "Fluxo de aprovação",
      kind: "mermaid",
      kindLabel: "Mermaid",
      version: 1,
      subtitle: "Do pedido à entrega",
    },
    {
      id: "dados",
      title: "Métricas do trimestre",
      kind: "json",
      version: 3,
      subtitle: "Resumo em JSON",
    },
  ];
  return (
    <div style={{ display: "grid", gap: "var(--sn-space-3)", maxWidth: 460 }}>
      {items.map((item) => (
        <ArtifactCard
          key={item.id}
          title={item.title}
          kind={item.kind}
          kindLabel={item.kindLabel}
          version={item.version}
          subtitle={item.subtitle}
          active={active === item.id}
          onOpen={() => setActive(item.id)}
        />
      ))}
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ArtifactCard> = {
  title: "IA/ArtifactCard",
  component: ArtifactCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Cartão compacto para uma referência de artefato em uma conversa ou lista. Mostra título, tipo, versão e estado ativo, e abre com clique, Enter ou Espaço.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ArtifactCard> = { render: () => <LiveExample code={code} /> };
