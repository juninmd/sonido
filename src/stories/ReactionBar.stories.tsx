import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ReactionBar } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <ReactionBar
        label="Reações ao post"
        reactions={{
          like: { count: 42, active: true },
          comment: { count: 7 },
          repost: { count: 3 },
          share: { count: 1280 },
        }}
        onReact={() => {}}
      />
      <ReactionBar
        label="Avalie a resposta"
        actions={["like", "share"]}
        reactions={{ like: { count: 0 }, share: { count: 1 } }}
        onReact={() => {}}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ReactionBar> = {
  title: "Assistente/ReactionBar",
  component: ReactionBar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Curtir, comentar, repostar e compartilhar numa pílula só, com contadores compactos que rolam ao mudar. Curtir e repostar são alternáveis (o coração preenche e conta sobe e desce); comentar e compartilhar só avisam via \`onReact\`. Cada botão é um toggle com o número no nome acessível.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ReactionBar> = { render: () => <LiveExample code={code} /> };
