import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ProgressBar } from "../index";

const code = `function Demo() {
  return (
    <Stack style={{ maxWidth: 460 }}>
      <ProgressBar value={0.62} label="Conquistas" showValue />
      <ProgressBar value={0.35} label="Meta da semana" showValue tone="accent" />
      <ProgressBar value={0.9} label="Download" tone="aqua" size="sm" />
      <ProgressBar label="Sincronizando" size="sm" />
      <div style={{ position: "relative", maxWidth: 160 }}>
        <Artwork title="Horizonte Vermelho" decorative />
        <ProgressBar value={0.42} label="42% assistido" size="sm" overlay />
      </div>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ProgressBar> = {
  title: "Dados/ProgressBar",
  component: ProgressBar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Progresso linear. \`signature\` para conquista, \`accent\` para metas, \`aqua\` para transferências. Sem \`value\` fica indeterminado. \`overlay\` cola a barra no pé de um elemento posicionado, como a capa de um cartão (use com \`size="sm"\`).`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ProgressBar> = { render: () => <LiveExample code={code} /> };
