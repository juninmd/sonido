import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { WordWheel } from "../index";

const code = `function Demo() {
  const [picked, setPicked] = React.useState("—");
  const items = [
    ["Eleições", 98, "danger"], ["Dólar", 90, "warning"], ["Copa", 84, "success"], ["IA", 80, "accent"],
    ["Clima", 70, "info"], ["Bitcoin", 66, "gold"], ["Greve", 60, "neutral"], ["Cinema", 52, "violet"],
    ["Rock in Rio", 48, "aqua"], ["Selic", 44, "gold"], ["Foguete", 40, "info"], ["Vacina", 36, "success"],
  ].map(([label, score, tone]) => ({ id: label, label, score, tone }));
  return (
    <Stack gap="md" align="center">
      <WordWheel items={items} label="Termos em alta" onActivate={(w) => setPicked(w.item.label)} />
      <Text>Ativado: {picked}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof WordWheel> = {
  title: "Dados/WordWheel",
  component: WordWheel,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Roda de palavras: itens em três anéis que giram com inércia. Arraste, use as setas ou clique para trazer uma palavra ao ponteiro; clicar de novo (ou Enter) ativa. Sob reduced-motion assenta sem animar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof WordWheel> = { render: () => <LiveExample code={code} /> };
