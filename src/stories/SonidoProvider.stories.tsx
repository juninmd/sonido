import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SonidoProvider } from "../index";

const code = `function Demo() {
  const [lang, setLang] = useState("en-US");
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  const [n, setN] = useState(1234.5);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {["pt-BR", "en-US", "es-AR", "ar-EG"].map((l) => (
          <Button key={l} size="sm" variant={l === lang ? "primary" : "secondary"} onClick={() => setLang(l)}>
            {l}
          </Button>
        ))}
      </div>
      <SonidoProvider locale={lang} dir={lang.startsWith("ar") ? "rtl" : "ltr"}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
          <Calendar value={dia} onChange={setDia} />
          <div style={{ display: "grid", gap: 12, width: 220 }}>
            <NumberInput label="Valor" value={n} onChange={setN} step={0.5} />
            <Combobox label="Busca" options={[]} value={null} onChange={() => {}} clearable />
          </div>
        </div>
      </SonidoProvider>
    </div>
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
