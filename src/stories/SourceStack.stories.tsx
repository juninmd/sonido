import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SourceStack } from "../index";

const code = `function Demo() {
  const links = [
    { id: "1", source: "Folha", title: "Selic fica em 10,5% após reunião do Copom", url: "#", meta: "há 2 h" },
    { id: "2", source: "InfoMoney", title: "Copom mantém juros e sinaliza cautela", url: "#", meta: "há 3 h" },
    { id: "3", source: "Valor", title: "Decisão do BC divide analistas", url: "#", meta: "há 5 h" },
    { id: "4", source: "Estadão", title: "Juros seguem altos", url: "#", meta: "ontem" },
  ];
  return <SourceStack source="G1" count={5} links={links} />;
}

render(<Demo />);
`;

const meta: Meta<typeof SourceStack> = {
  title: "Superfícies/SourceStack",
  component: SourceStack,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `A mesma história em outras fontes, a um clique de distância: linha com os primeiros nomes e lista expansível de links. Some com menos de duas fontes.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SourceStack> = { render: () => <LiveExample code={code} /> };
