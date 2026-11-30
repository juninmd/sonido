import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { StreakFlame } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <StreakFlame
        count={12}
        days={[true, true, false, true, true, true, true]}
        caption="Continue assim para não perder a sequência."
      />
      <StreakFlame
        count={1}
        variant="compact"
        days={[false, false, false, false, false, false, true]}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof StreakFlame> = {
  title: "Aprendizagem/StreakFlame",
  component: StreakFlame,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Sequência de estudo: chama, contagem de dias no idioma do provider e a moldura dos últimos sete dias. A variante compacta cabe em barras laterais.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof StreakFlame> = { render: () => <LiveExample code={code} /> };
