import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ThemeGenerator } from "../index";

const code = `function Demo() {
  return <ThemeGenerator defaultColor="#0ea5e9" />;
}

render(<Demo />);
`;

const meta: Meta<typeof ThemeGenerator> = {
  title: "Temas/ThemeGenerator",
  component: ThemeGenerator,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Uma cor de marca vira um tema completo. O contraste de cada par é conferido (WCAG AA) e o CSS sai pronto para colar. Também existe como função: \`createTheme({ accent })\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ThemeGenerator> = { render: () => <LiveExample code={code} /> };
