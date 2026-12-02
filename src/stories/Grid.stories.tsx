import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Grid } from "../index";

const code = `function Demo() {
  return (
    <Grid min="200px" max={4} gap="lg">
      <Grid.Item span={2}>
        <Stat label="Horas no mês" value={86} />
      </Grid.Item>
      <Stat label="Gasto" value={342.9} format={(n) => formatBrl(n)} />
      <Stat label="Conquistas" value={1284} />
      <Stat label="Amigos online" value={12} />
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Grid> = {
  title: "Layout/Grid",
  component: Grid,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Grade responsiva sem media query: \`min\` é a largura mínima da coluna e \`max\` o limite de colunas. Cai para 1 coluna no celular sem rolagem lateral, e cartões da mesma linha ficam com a mesma altura. \`<Grid.Item span={2}>\` ocupa mais de uma coluna a partir de 640px (no celular volta a 1); mantenha \`span\` até o número de colunas da grade.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Grid> = { render: () => <LiveExample code={code} /> };
