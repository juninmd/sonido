import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SonidoIcon } from "../index";

const code = `function Demo() {
  const [q, setQ] = useState("");
  const lista = sonidoIconNames.filter((n) => n.includes(q.trim().toLowerCase()));
  return (
    <Stack gap="md" style={{ maxWidth: 520 }}>
      <TextField label="Buscar ícone" value={q} onChange={(e) => setQ(e.target.value)} />
      <Grid min="88px" gap="sm">
        {lista.map((n) => (
          <Stack key={n} gap="sm" style={{ alignItems: "center" }}>
            <SonidoIcon name={n} size={24} />
            <Text tone="dim" size="xs">{n}</Text>
          </Stack>
        ))}
      </Grid>
      {lista.length === 0 && <Text tone="dim">Nenhum ícone com esse nome.</Text>}
    </Stack>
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
