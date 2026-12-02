import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Item } from "../index";

const code = `function Demo() {
  return (
    <Item.Group>
      <Item variant="outline">
        <Item.Media variant="icon">
          <Icon name="play" />
        </Item.Media>
        <Item.Content>
          <Item.Title>Aula 12: passado simples</Item.Title>
          <Item.Description>15 exercícios · 20 min</Item.Description>
        </Item.Content>
        <Item.Actions>
          <Button size="sm" variant="secondary">Abrir</Button>
        </Item.Actions>
      </Item>
      <Item variant="muted" size="sm">
        <Item.Content>
          <Item.Title>Lição concluída</Item.Title>
        </Item.Content>
      </Item>
    </Item.Group>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Item> = {
  title: "Dados/Item",
  component: Item,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Linha de lista com mídia, título, descrição e ações. Agrupe com \`Item.Group\`. Variantes \`outline\` e \`muted\`, tamanho \`sm\` para listas densas.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Item> = { render: () => <LiveExample code={code} /> };
