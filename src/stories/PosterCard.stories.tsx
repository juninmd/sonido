import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { PosterCard } from "../index";

const code = `const filmes = [
  { titulo: "Horizonte Vermelho", ano: 2026, nota: 8.4 },
  { titulo: "Duas Luas", ano: 2025, nota: 7.9 },
  { titulo: "O Mapa Invertido", ano: 2024, nota: 9.1 },
  { titulo: "Maré Alta", ano: 2023, nota: 7.2 },
];
function Demo() {
  return (
    <Grid min="156px" max={4} gap="md">
      {filmes.map((f, i) => (
        <PosterCard
          key={f.titulo}
          title={f.titulo}
          meta={\`\${f.ano} · Filme\`}
          score={f.nota}
          progress={i === 0 ? 0.42 : undefined}
          progressLabel={i === 0 ? "42% assistido" : undefined}
          badge={i === 1 ? "Novo" : undefined}
          watched={i === 3}
          watchedLabel="Assistido"
          onOpen={() => {}}
        />
      ))}
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof PosterCard> = {
  title: "Superfícies/PosterCard",
  component: PosterCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cartão de mídia para prateleiras e grades: arte 2:3 (ou 16:9) com selo, nota e barra de progresso, mais nome e fatos. Vira link com \`href\` ou botão com \`onOpen\`; \`watched\` esmaece a arte e anuncia o estado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof PosterCard> = { render: () => <LiveExample code={code} /> };
