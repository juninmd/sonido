import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Artwork } from "../index";

const code = `function Demo() {
  const t = ["Hollow Knight", "Outer Wilds", "Celeste", "Disco Elysium", "Hades"];
  return (
    <Grid min="120px" gap="md">
      {t.map((x, i) => (
        <Stack key={x} gap="sm">
          <Artwork
            title={x}
            referrerPolicy="no-referrer"
            badge={
              i === 0 ? (
                <Badge tone="gold" appearance="solid">
                  4.9
                </Badge>
              ) : null
            }
          />
          <Text size="xs" weight="strong">{x}</Text>
        </Stack>
      ))}
      <Stack gap="sm">
        <Artwork title="Miniatura fixa" ratio="square" width={64} />
        <Text size="xs" weight="strong">largura 64 px</Text>
      </Stack>
      <Stack gap="sm">
        <Artwork
          title="Fallback"
          src="https://exemplo.invalid/capa-que-falha.png"
          fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10'%3E%3Crect width='10' height='10' fill='%237c5cff'/%3E%3C/svg%3E"
        />
        <Text size="xs" weight="strong">Fallback em cadeia</Text>
      </Stack>
      <Stack gap="sm">
        <Artwork
          title="Caixa larga"
          fit="contain"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90'%3E%3Cdefs%3E%3ClinearGradient id='g'%3E%3Cstop stop-color='%23ff7a59'/%3E%3Cstop offset='1' stop-color='%237c5cff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='160' height='90' fill='url(%23g)'/%3E%3C/svg%3E"
        />
        <Text size="xs" weight="strong">fit="contain"</Text>
      </Stack>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Artwork> = {
  title: "Superfícies/Artwork",
  component: Artwork,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Capa de jogo, filme ou curso. Enquanto a imagem carrega (ou se falhar), mostra um gradiente com cor estável derivada do título (djb2) e as iniciais. \`badge\` vai no canto; \`referrerPolicy\` vai para o \`<img>\` (ex.: CDNs que bloqueiam hotlink). \`fit="contain"\` mostra a arte inteira sobre uma cópia desfocada. \`width\` (número em px ou CSS) fixa a largura de miniaturas, sem CSS externo.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Artwork> = { render: () => <LiveExample code={code} /> };
