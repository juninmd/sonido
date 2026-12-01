import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SwipeRow } from "../index";

const code = `const pessoas = [
  { nome: "Marina Lopes", msg: "Mandou a mixagem final" },
  { nome: "Caio Prado", msg: "Comentou em Vidro fosco" },
  { nome: "Rita Sá", msg: "Convite para a sessão de sábado" },
];

function Demo() {
  const [aviso, setAviso] = useState("");
  return (
    <Stack gap="sm" style={{ maxWidth: 440 }}>
      {pessoas.map((p) => (
        <SwipeRow
          key={p.nome}
          itemLabel={p.nome}
          actions={[
            { label: "Arquivar", onSelect: () => setAviso(\`Arquivado: \${p.nome}\`) },
            { label: "Excluir", tone: "danger", onSelect: () => setAviso(\`Excluído: \${p.nome}\`) },
          ]}
        >
          <Stack direction="row" gap="sm" align="center" wrap={false}>
            <Avatar name={p.nome} size={36} />
            <Stack gap="none">
              <Text weight="strong">{p.nome}</Text>
              <Text size="xs" tone="dim">{p.msg}</Text>
            </Stack>
          </Stack>
        </SwipeRow>
      ))}
      <Text size="xs" tone="dim" aria-live="polite">{aviso}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SwipeRow> = {
  title: "Ações/SwipeRow",
  component: SwipeRow,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Linha que revela ações ao ser arrastada para o lado, como em apps de celular. O botão ⋯ abre as mesmas ações, então arrastar nunca é o único caminho (WCAG 2.5.7).`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SwipeRow> = { render: () => <LiveExample code={code} /> };
