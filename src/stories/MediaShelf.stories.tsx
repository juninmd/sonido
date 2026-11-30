import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { MediaShelf } from "../index";

const code = `const filmes = [
  "Horizonte Vermelho",
  "Duas Luas",
  "O Mapa Invertido",
  "Maré Alta",
  "Arquivo Morto",
  "Cidade Nula",
  "Sol de Inverno",
  "Rota 9",
];
function Demo() {
  return (
    <Stack gap="lg">
      <MediaShelf
        title="Continuar assistindo"
        action={<Button variant="link" size="sm">Ver tudo</Button>}
        itemWidth={148}
      >
        {filmes.map((f) => (
          <PosterCard key={f} title={f} onOpen={() => {}} meta="T2 · Ep 5" progress={0.35} />
        ))}
      </MediaShelf>
      <MediaShelf title="Carregando" loading skeletonCount={5} itemWidth={148} />
      <MediaShelf
        title="Sem itens"
        empty
        emptyTitle="Nada por aqui"
        emptyDescription="Marque um título como assistindo para ele aparecer."
        itemWidth={148}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof MediaShelf> = {
  title: "Superfícies/MediaShelf",
  component: MediaShelf,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `O \`Carousel\` com os quatro estados de uma região de dados: esqueletos no formato do pôster ao carregar, erro com "tentar de novo", vazio com ação e o conteúdo pronto. Para qualquer prateleira que vem da rede.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof MediaShelf> = { render: () => <LiveExample code={code} /> };
