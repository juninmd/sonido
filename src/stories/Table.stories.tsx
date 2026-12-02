import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Table } from "../index";

const code = `function Demo() {
  return (
    <Table>
      <Table.Caption>Vendas do mês</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Produto</Table.Head>
          <Table.Head>Qtd.</Table.Head>
          <Table.Head>Total</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row data-state="selected">
          <Table.Cell>Camiseta</Table.Cell>
          <Table.Cell>3</Table.Cell>
          <Table.Cell>R$ 150,00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Boné</Table.Cell>
          <Table.Cell>1</Table.Cell>
          <Table.Cell>R$ 45,00</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell>Total</Table.Cell>
          <Table.Cell>4</Table.Cell>
          <Table.Cell>R$ 195,00</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Table> = {
  title: "Dados/Table",
  component: Table,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Tabela HTML em partes (\`Table.Header\`, \`Table.Body\`, \`Table.Footer\`, \`Table.Row\`, \`Table.Head\`, \`Table.Cell\`, \`Table.Caption\`). Para ordenação e seleção, use \`DataTable\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Table> = { render: () => <LiveExample code={code} /> };
