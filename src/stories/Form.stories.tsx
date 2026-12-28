import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Form } from "../index";

const code = `const cadastro = z.object({
  nome: z.string().min(3, "O nome precisa de pelo menos 3 letras"),
  email: z.string().email("Digite um e-mail válido, como voce@exemplo.com"),
  cpf: z.string().refine(isValidCpf, "CPF inválido. Confira os 11 dígitos"),
  plano: z.enum(["livre", "pro", "time"]),
  termos: z.literal(true, { error: "Aceite os termos para continuar" }),
});

function Demo() {
  const [enviado, setEnviado] = useState(null);
  const form = useForm({
    schema: cadastro,
    defaultValues: { nome: "", email: "", cpf: "", plano: "livre", termos: false },
  });
  return (
    <Form
      form={form}
      onSubmit={async (dados) => {
        await new Promise((r) => setTimeout(r, 600));
        setEnviado(dados);
      }}
      style={{ maxWidth: 420 }}
    >
      <Form.Summary />
      <Form.Field name="nome">
        <TextField label="Nome" autoComplete="name" />
      </Form.Field>
      <Form.Field name="email">
        <TextField label="E-mail" type="email" autoComplete="email" />
      </Form.Field>
      <Form.Field name="cpf">
        <MaskedField label="CPF" mask="cpf" validate={false} />
      </Form.Field>
      <Form.Field name="plano">
        <Select
          label="Plano"
          options={[
            { value: "livre", label: "Livre · R$ 0" },
            { value: "pro", label: "Pro · R$ 39/mês" },
            { value: "time", label: "Time · R$ 129/mês" },
          ]}
        />
      </Form.Field>
      <Form.Field name="termos">
        <Checkbox label="Li e aceito os termos de uso" />
      </Form.Field>
      <Form.Message name="termos" />
      <Form.Submit>Criar conta</Form.Submit>
      {enviado && <Alert tone="success" title="Conta criada">{JSON.stringify(enviado)}</Alert>}
    </Form>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Form> = {
  title: "Formulários/Form",
  component: Form,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Formulário guiado por schema: o zod (ou qualquer objeto com `safeParse`) é a fonte única de regras, mensagens e tipos. `useForm` guarda o estado e valida ao sair do campo; `Form.Field` liga o controle (injeta valor, `onChange` e `error` nos componentes do Sonido, ou `aria-invalid` nos nativos); `Form.Summary` mostra o resumo de erros com links após o primeiro envio inválido; `Form.Submit` mostra carregando enquanto o envio roda. O zod não é dependência do Sonido: instale no seu app.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Form> = { render: () => <LiveExample code={code} /> };
