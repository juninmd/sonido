import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Badge } from "../index";

const code = `function Demo() {
  const t = [
    "neutral",
    "accent",
    "violet",
    "aqua",
    "gold",
    "info",
    "success",
    "warning",
    "danger",
  ];
  return (
    <Stack>
      <Stack direction="row">
        {t.map((x) => (
          <Badge key={x} tone={x}>
            {x}
          </Badge>
        ))}
      </Stack>
      <Stack direction="row">
        <Badge tone="success" dot>
          Instalado
        </Badge>
        <Badge tone="accent" live>
          Ao vivo
        </Badge>
        <Badge tone="gold" appearance="solid" icon={<Icon name="star" size={14} />}>
          4.8
        </Badge>
        <Badge tone="accent" appearance="solid">
          Novo
        </Badge>
        <Badge tone="info" appearance="solid">
          Info
        </Badge>
        <Badge appearance="count">12</Badge>
        <Badge appearance="count">248</Badge>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Badge> = {
  title: "Exibição/Badge",
  component: Badge,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Pílula para status, contagem ou categoria. O tom segue a função da cor: \`accent\` ação, \`aqua\` progresso, \`gold\` destaque, estados para sucesso/aviso/erro.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Badge> = { render: () => <LiveExample code={code} /> };
