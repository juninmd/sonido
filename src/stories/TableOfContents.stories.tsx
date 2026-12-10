import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TableOfContents } from "../index";

const code = `function Demo() {
  const sections = [
    { id: "toc-entrega", label: "Entrega" },
    { id: "toc-prazos", label: "Prazos", level: 2 },
    { id: "toc-troca", label: "Troca e devolução" },
  ];
  return (
    <Grid min="220px">
      <TableOfContents items={sections} />
      <Stack gap="xl">
        {sections.map((s) => (
          <Stack key={s.id} gap="xs" id={s.id} style={{ minHeight: 200 }}>
            <Text weight="strong">{s.label}</Text>
            <Text tone="dim">Detalhes sobre esta seção.</Text>
          </Stack>
        ))}
      </Stack>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TableOfContents> = {
  title: "Navegação/TableOfContents",
  component: TableOfContents,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Índice da página que marca a seção visível enquanto a pessoa rola.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TableOfContents> = { render: () => <LiveExample code={code} /> };
