import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Flashcard } from "../index";

const code = `function Demo() {
  const [index, setIndex] = useState(0);
  const cards = [
    { front: "casa", back: "house" },
    { front: "azul", back: "blue" },
  ];
  const card = cards[index % cards.length];
  return (
    <Flashcard
      key={index}
      label={card.front}
      front={card.front}
      back={card.back}
      onAnswer={() => setIndex(index + 1)}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Flashcard> = {
  title: "Aprendizagem/Flashcard",
  component: Flashcard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Cartão de estudo com frente e verso: virar revela a resposta e, com `onAnswer`, aparecem os botões Ainda não e Aprendi. O cartão pode ser controlado por `flipped`.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Flashcard> = { render: () => <LiveExample code={code} /> };
