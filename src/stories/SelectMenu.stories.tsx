import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SelectMenu } from "../index";

const code = `function Demo() {
  const [lang, setLang] = useState("pt");
  const [status, setStatus] = useState("playing");
  const [region, setRegion] = useState("");
  return (
    <Stack gap="lg" style={{ maxWidth: 320 }}>
      <SelectMenu
        label="Idioma"
        value={lang}
        onChange={setLang}
        hint="Usado nas legendas."
        options={[
          { value: "pt", label: "Português", description: "Brasil" },
          { value: "en", label: "Inglês", description: "Estados Unidos" },
          { value: "es", label: "Espanhol" },
          { value: "ja", label: "Japonês (em breve)", disabled: true },
        ]}
      />
      <SelectMenu
        compact
        hideLabel
        label="Status de Hollow Knight"
        value={status}
        onChange={setStatus}
        options={[
          { value: "backlog", label: "Na fila" },
          { value: "playing", label: "Jogando" },
          { value: "done", label: "Zerado" },
        ]}
      />
      <SelectMenu
        label="Região de cobrança"
        placeholder="Selecione"
        value={region}
        onChange={setRegion}
        name="regiao"
        error={region ? undefined : "Escolha a região para calcular o imposto."}
        options={[
          { value: "br", label: "Brasil" },
          { value: "pt", label: "Portugal" },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SelectMenu> = {
  title: "Formulários/SelectMenu",
  component: SelectMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Select personalizado: a lista abre com o visual do tema (vidro, ícone, descrição e marca de escolhido). Segue o padrão select-only combobox do WAI-ARIA: setas, Home, End, Enter, Espaço, Esc e busca por digitação, como o \`<select>\` nativo. Com \`name\`, o valor entra em formulários por um campo oculto. Para formulários simples no celular o \`Select\` nativo continua sendo a melhor escolha.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SelectMenu> = {
  render: () => <LiveExample code={code} />,
};
