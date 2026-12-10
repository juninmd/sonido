import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { LikeButton } from "../index";

const code = `function Demo() {
  return (
    <Stack direction="row">
      <LikeButton count={128} />
      <LikeButton defaultLiked count={2400} />
      <LikeButton label="Salvar nos favoritos" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof LikeButton> = {
  title: "Ações/LikeButton",
  component: LikeButton,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Coração que enche e solta faíscas ao curtir, com contador e aria-pressed.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof LikeButton> = { render: () => <LiveExample code={code} /> };
