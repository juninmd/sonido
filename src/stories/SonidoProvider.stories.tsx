import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SonidoProvider } from "../index";

const code = `function Demo() {
  const [lang, setLang] = useState("en-US");
  const [density, setDensity] = useState("comfortable");
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  const [n, setN] = useState(1234.5);
  return (
    <Stack gap="lg">
      <Stack direction="row" gap="sm" align="center">
        {["pt-BR", "en-US", "es-AR", "ar-EG"].map((l) => (
          <Button key={l} size="sm" variant={l === lang ? "primary" : "secondary"} onClick={() => setLang(l)}>
            {l}
          </Button>
        ))}
        {["compact", "comfortable", "spacious"].map((d) => (
          <Button key={d} size="sm" variant={d === density ? "primary" : "ghost"} onClick={() => setDensity(d)}>
            {d}
          </Button>
        ))}
      </Stack>
      <SonidoProvider locale={lang} dir={lang.startsWith("ar") ? "rtl" : "ltr"} density={density}>
        <Stack direction="row" gap="xl" align="start">
          <Calendar value={dia} onChange={setDia} />
          <Card>
            <Stack gap="md">
              <NumberInput label="Valor" value={n} onChange={setN} step={0.5} />
              <Combobox label="Busca" options={[]} value={null} onChange={() => {}} clearable />
              <Button>Aplicar</Button>
            </Stack>
          </Card>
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
