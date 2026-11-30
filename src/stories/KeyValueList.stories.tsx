import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { KeyValueList } from "../index";

const code = `function Demo() {
  return (
    <KeyValueList
      label="Detalhes do arquivo"
      items={[
        { label: "Formato", value: "FLAC" },
        { label: "Duração", value: "4:18" },
        { label: "Tamanho", value: "38,4 MB" },
        { label: "Chave", value: "b7f3c1a9e2d4", mono: true },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof KeyValueList> = {
  title: "Dados/KeyValueList",
  component: KeyValueList,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Pares rótulo/valor com `dl`: duas colunas no desktop e empilhados no celular. `mono` para chaves, IDs e caminhos.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof KeyValueList> = { render: () => <LiveExample code={code} /> };
