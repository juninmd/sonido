import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import "../index";

const code = `function Demo() {
  const { pref, setPref, animate } = useMotionPref();
  const [n, setN] = useState(0);
  const contar = () => {
    const t0 = performance.now();
    const passo = (agora) => {
      const v = countValue(0, 48213, agora - t0, animate ? 1400 : 0);
      setN(v);
      if (v < 48213) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  return (
    <Stack gap="lg" style={{ maxWidth: 420 }}>
      <RadioGroup
        label="Movimento"
        value={pref}
        onChange={setPref}
        options={Object.entries(MOTION_PREF_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <div style={{ font: "800 var(--sn-text-display) / 1 var(--sn-font-display)", fontVariantNumeric: "tabular-nums" }}>
        {Math.round(n).toLocaleString("pt-BR")}
      </div>
      <Stack direction="row" wrap={false}>
        <Button size="sm" onClick={contar}>Contar com easeOutCubic</Button>
        <Text tone="dim" size="xs">{animate ? "Animando" : "Sem animação"}</Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta = {
  title: "Movimento/useMotionPref",
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Preferência de movimento salva no navegador e compartilhada entre componentes: Sistema segue o reduced-motion, Sempre força animação, Nunca desliga. BlackHole e flyTo já obedecem. Inclui easeOutCubic e countValue para contagens.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj = { render: () => <LiveExample code={code} /> };
