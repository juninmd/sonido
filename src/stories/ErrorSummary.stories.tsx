import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ErrorSummary } from "../index";

const code = `function Demo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("ana@");
  const [errors, setErrors] = useState([
    { fieldId: "cadastro-nome", label: "Nome", message: "Informe seu nome." },
    { fieldId: "cadastro-email", label: "E-mail", message: "Digite um e-mail válido." },
  ]);
  const errorFor = (id) => errors.find((item) => item.fieldId === id)?.message;
  function submit(event) {
    event.preventDefault();
    const next = [];
    if (!name.trim()) next.push({ fieldId: "cadastro-nome", label: "Nome", message: "Informe seu nome." });
    if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
      next.push({ fieldId: "cadastro-email", label: "E-mail", message: "Digite um e-mail válido." });
    }
    setErrors(next);
  }
  return (
    <Stack gap="lg" style={{ maxWidth: 440 }}>
      <ErrorSummary errors={errors} />
      <form onSubmit={submit} noValidate>
        <Stack gap="md">
          <TextField
            id="cadastro-nome"
            label="Nome"
            value={name}
            error={errorFor("cadastro-nome")}
            onChange={(event) => setName(event.target.value)}
          />
          <TextField
            id="cadastro-email"
            label="E-mail"
            type="email"
            value={email}
            error={errorFor("cadastro-email")}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Stack direction="row">
            <Button type="submit">Criar conta</Button>
          </Stack>
        </Stack>
      </form>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ErrorSummary> = {
  title: "Formulários/ErrorSummary",
  component: ErrorSummary,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Resumo de erros de formulário no topo da tela. Recebe o foco ao aparecer, lista os problemas e leva cada link ao campo correspondente. Use junto dos erros inline dos campos para cumprir o padrão de sumário de erros da WCAG.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ErrorSummary> = { render: () => <LiveExample code={code} /> };
