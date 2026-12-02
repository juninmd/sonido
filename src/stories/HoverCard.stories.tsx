import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { HoverCard } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <Text size="sm">
        Veja o perfil de{" "}
        <HoverCard openDelay={400} closeDelay={200}>
          <HoverCard.Trigger>
            <a href="#perfil">@ana.souza</a>
          </HoverCard.Trigger>
          <HoverCard.Content align="start">
            <Stack gap="xs">
              <Text weight="strong">Ana Souza</Text>
              <Text tone="dim" size="xs">
                Designer de produto. Entrou em 2021.
              </Text>
            </Stack>
          </HoverCard.Content>
        </HoverCard>{" "}
        na equipe.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof HoverCard> = {
  title: "Superfícies/HoverCard",
  component: HoverCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Cartão de pré-visualização: abre com o ponteiro após `openDelay` ms ou na hora com o foco no gatilho, fecha após `closeDelay` ms ao sair. Esc fecha. Use para informação extra, não para ações.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof HoverCard> = { render: () => <LiveExample code={code} /> };
