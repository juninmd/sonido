import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Avatar } from "../index";

const code = `function Demo() {
  const n = [
    "Ana Lima",
    "Bruno Reis",
    "Carla Souza",
    "Diego Alves",
    "Eva Martins",
    "Fábio Nunes",
  ];
  return (
    <Stack direction="row" gap="xl">
      <Avatar name="Antonio Junior" size={56} status="online" ring />
      <Avatar name="Ana Lima" status="away" />
      <Avatar
        name="—"
        icon={
          <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden>
            <path d="M8 4v6m8-6v6M6 10h12v3a6 6 0 0 1-12 0z" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
          </svg>
        }
      />
      <Avatar name="Bruno Reis" status="busy" />
      <AvatarGroup max={4}>
        {n.map((x) => (
          <Avatar key={x} name={x} />
        ))}
      </AvatarGroup>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Avatar> = {
  title: "Exibição/Avatar",
  component: Avatar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Foto ou iniciais com cor estável derivada do nome, status e anel. \`referrerPolicy\` vai para o \`<img>\`. \`AvatarGroup\` empilha e mostra +N. \`icon\` substitui as iniciais quando não há foto nem iniciais úteis (ex.: logo de addon sem nome).`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Avatar> = { render: () => <LiveExample code={code} /> };
