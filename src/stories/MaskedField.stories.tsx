import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { MaskedField } from "../index";

const code = `function Demo() {
  const [cpf, setCpf] = useState("12345678909");
  const [cnpj, setCnpj] = useState("11222333000100");
  const [cep, setCep] = useState("01310100");
  const [tel, setTel] = useState("11987654321");
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 300 }}>
      <MaskedField label="CPF" mask="cpf" value={cpf} onChange={setCpf} />
      <MaskedField label="CNPJ" mask="cnpj" value={cnpj} onChange={setCnpj} hint="Saia do campo: este CNPJ é inválido." />
      <MaskedField label="CEP" mask="cep" value={cep} onChange={setCep} />
      <MaskedField label="Celular" mask="phone" value={tel} onChange={setTel} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof MaskedField> = {
  title: "Formulários/MaskedField",
  component: MaskedField,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Máscaras brasileiras (CPF, CNPJ, CEP e telefone) com validação de dígito verificador ao sair do campo. Entrega só os dígitos.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof MaskedField> = { render: () => <LiveExample code={code} /> };
