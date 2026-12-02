import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ButtonGroup } from "../index";

const code = `function Demo() {
  return (
    <Stack>
      <ButtonGroup aria-label="Zoom">
        <Button variant="secondary">−</Button>
        <ButtonGroup.Text>100%</ButtonGroup.Text>
        <Button variant="secondary">+</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Salvar">
        <Button>Salvar</Button>
        <ButtonGroup.Separator />
        <Button variant="secondary">Mais opções</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical" aria-label="Ordenar">
        <Button variant="secondary">Recentes</Button>
        <Button variant="secondary">Antigos</Button>
      </ButtonGroup>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ButtonGroup> = {
  title: "Ações/ButtonGroup",
  component: ButtonGroup,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Junta botões relacionados numa peça só, com as bordas encostadas. \`ButtonGroup.Separator\` põe um divisor entre dois botões e \`ButtonGroup.Text\` mostra um rótulo estático.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ButtonGroup> = { render: () => <LiveExample code={code} /> };
