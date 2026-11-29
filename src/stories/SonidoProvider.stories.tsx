import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SonidoProvider } from "../index";

const code = `function Demo() {
  const [lang, setLang] = useState("en-US");
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  const [n, setN] = useState(1234.5);
  return (
    <Stack gap="lg">
      <Stack direction="row" wrap={false} gap="sm" align="stretch">
        {["pt-BR", "en-US", "es-AR", "ar-EG"].map((l) => (
          <Button key={l} size="sm" variant={l === lang ? "primary" : "secondary"} onClick={() => setLang(l)}>
            {l}
          </Button>
        ))}
      </Stack>
      <SonidoProvider locale={lang} dir={lang.startsWith("ar") ? "rtl" : "ltr"}>
        <Stack direction="row" gap="xl" align="start">
          <Calendar value={dia} onChange={setDia} />
          <Stack style={{ width: 220 }}>
            <NumberInput label="Valor" value={n} onChange={setN} step={0.5} />
            <Combobox label="Busca" options={[]} value={null} onChange={() => {}} clearable />
          </Stack>
        </Stack>
      </SonidoProvider>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SonidoProvider> = {
  title: "Temas/SonidoProvider",
  component: SonidoProvider,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Configura idioma (datas, números e textos internos), direção (\`rtl\`) e traduções de todos os componentes abaixo dele. Idiomas embutidos: pt, en e es.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SonidoProvider> = { render: () => <LiveExample code={code} /> };
