import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Field } from "../index";

const code = `function Demo() {
  const [email, setEmail] = useState("ana@");
  const invalid = !email.includes(".");
  return (
    <Field.Group style={{ maxWidth: 420 }}>
      <Field invalid={invalid}>
        <Field.Label htmlFor="email">E-mail</Field.Label>
        <InputGroup>
          <InputGroup.Addon>@</InputGroup.Addon>
          <InputGroup.Input
            id="email"
            value={email}
            aria-invalid={invalid}
            aria-describedby="email-ajuda email-erro"
            onChange={(e) => setEmail(e.target.value)}
          />
        </InputGroup>
        <Field.Description id="email-ajuda">Usaremos só para avisar sobre a conta.</Field.Description>
        <Field.Error id="email-erro" errors={invalid ? [{ message: "Falta o domínio, ex.: ana@exemplo.com" }] : []} />
      </Field>
      <Field orientation="horizontal">
        <Switch defaultChecked label="Receber avisos por e-mail" />
      </Field>
    </Field.Group>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Field> = {
  title: "Formulários/Field",
  component: Field,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Bloco de formulário com rótulo, descrição e erro, ligados por \`id\` e \`aria-describedby\`. Monte com \`Field.Group\` quando houver vários campos.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Field> = { render: () => <LiveExample code={code} /> };
