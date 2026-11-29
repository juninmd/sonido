import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Section } from "../index";

const code = `function Demo() {
  return (
    <>
      <Section
        spacing="sm"
        title="Jogando agora"
        description="Os três jogos com mais horas nesta semana."
        action={<Button variant="ghost">Ver biblioteca</Button>}
      >
        <Grid min="180px" max={3}>
          <Card>Hollow Knight</Card>
          <Card>Outer Wilds</Card>
          <Card>Celeste</Card>
        </Grid>
      </Section>
      <Section spacing="sm" title="Conquistas" level={3}>
        <ProgressBar label="Hollow Knight" value={62} />
      </Section>
    </>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Section> = {
  title: "Layout/Section",
  component: Section,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Bloco de página com título, descrição, uma ação e ritmo vertical da escala (\`spacing\`). Começa direto no título, sem sobrelinha, selo ou numeração decorativa. Seções vizinhas não somam o espaço duas vezes.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Section> = { render: () => <LiveExample code={code} /> };
