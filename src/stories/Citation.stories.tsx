import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Citation } from "../index";

const code = `function Demo() {
  return (
    <Text>
      O prazo de devolução é de 7 dias corridos.
      <Citation
        index={1}
        title="Código de Defesa do Consumidor, art. 49"
        url="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"
        excerpt="O consumidor pode desistir do contrato no prazo de 7 dias."
      />
    </Text>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Citation> = {
  title: "IA/Citation",
  component: Citation,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Marca de fonte dentro de uma resposta, com trecho e link.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Citation> = { render: () => <LiveExample code={code} /> };
