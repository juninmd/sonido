import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SonidoIcon } from "../index";

const code = `function Demo() {
  const [q, setQ] = useState("");
  const lista = sonidoIconNames.filter((n) => n.includes(q.trim().toLowerCase()));
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <TextField label="Buscar ícone" value={q} onChange={(e) => setQ(e.target.value)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))", gap: 8 }}>
        {lista.map((n) => (
          <div key={n} style={{ display: "grid", justifyItems: "center", gap: 6, padding: 10, color: "var(--sn-color-text)" }}>
            <SonidoIcon name={n} size={24} />
            <span style={{ fontSize: 13, color: "var(--sn-color-text-dim)" }}>{n}</span>
          </div>
        ))}
      </div>
      {lista.length === 0 && <p>Nenhum ícone com esse nome.</p>}
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SonidoIcon> = {
  title: "Exibição/SonidoIcon",
  component: SonidoIcon,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Ícones de traço 24×24 que herdam \`currentColor\`, então acompanham o tema e o contraste do texto. Decorativos por padrão (\`aria-hidden\`); passe \`label\` quando o ícone for a única informação de um controle. \`size="1em"\` acompanha o texto.`,
      },
    },
  },
};
export default meta;

export const Galeria: StoryObj<typeof SonidoIcon> = { render: () => <LiveExample code={code} /> };
