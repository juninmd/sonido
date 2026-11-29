import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Drawer } from "../index";

const code = `function Demo() {
  const [snap, setSnap] = useState(0);
  return (
    <Drawer snapPoints={[0.5, 0.92]} onSnapChange={setSnap}>
      <Drawer.Trigger asChild>
        <Button variant="secondary">Opções da faixa</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Handle />
        <Drawer.Header>
          <Drawer.Title>Brasa lenta</Drawer.Title>
          <Drawer.Description>Coral & Violeta · parada {snap + 1} de 2</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          {["Adicionar à playlist", "Compartilhar", "Curtir", "Baixar", "Ver artista", "Timer de sono"].map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close asChild>
            <Button variant="ghost">Fechar</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Drawer> = {
  title: "Superfícies/Drawer",
  component: Drawer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Gaveta que sobe da base, com alça e pontos de parada (`snapPoints`, em fração da tela). Arraste para cima para abrir mais e para baixo para fechar; gesto rápido também vale, e a alça alterna as paradas pelo teclado. Com `responsive`, acima de 640px vira um diálogo centralizado. Partes: Trigger, Content, Handle, Header, Title, Description, Body, Footer e Close (Trigger e Close aceitam `asChild`).",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Drawer> = { render: () => <LiveExample code={code} /> };
