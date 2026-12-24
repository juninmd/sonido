import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ArtifactViewer } from "../index";

const code = `function Demo() {
  const [version, setVersion] = useState(2);
  const source = "<h1>Receita da semana</h1>\\n<p>Ingredientes e modo de preparo.</p>";
  return (
    <ArtifactViewer
      title="Receita da semana"
      kind="html"
      kindLabel="HTML"
      style={{ height: 460 }}
      versions={[
        { version: 1, label: "v1 rascunho", timestamp: "09:12" },
        { version: 2, label: "v2 revisada", timestamp: "10:40" },
      ]}
      activeVersion={version}
      onVersionChange={setVersion}
      code={source}
      onDownload={() => {}}
      onClose={() => {}}
    >
      <article>
        <h3>Receita da semana</h3>
        <p>Uma página simples para acompanhar o progresso do artefato.</p>
      </article>
    </ArtifactViewer>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ArtifactViewer> = {
  title: "IA/ArtifactViewer",
  component: ArtifactViewer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Moldura genérica para visualizar um artefato: cabeçalho com versões e abas de prévia e código, ações de copiar, baixar, tela cheia e fechar, e saída da tela cheia com Esc.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ArtifactViewer> = { render: () => <LiveExample code={code} /> };
