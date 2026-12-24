import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TestimonialWall } from "../index";

const code = `function Demo() {
  const items = [
    { quote: "Trocamos três kits internos inacabados por ele num sprint. O contraste nos 10 temas era o que faltava.", name: "Lena Hartmann", role: "Líder de design", company: "Fieldnote", rating: 5, verified: true },
    { quote: "O movimento é a parte que ninguém percebe, e é exatamente esse o ponto.", name: "Jonas Weber", role: "Engenheiro staff", company: "Ledgerline", rating: 5 },
    { quote: "Migrei o painel inteiro num fim de semana. Os exemplos da documentação são copiáveis de verdade.", name: "Marina Duarte", role: "Desenvolvedora front-end", company: "Aurora", rating: 5, verified: true },
    { quote: "A auditoria de acessibilidade roda no check. Nunca mais abri um PR com foco invisível.", name: "Tomás Ribeiro", role: "Tech lead", company: "Bruma", rating: 4 },
    { quote: "Tokens, tema e i18n sem eu precisar montar nada. O SonidoProvider cuida do resto.", name: "Priya Nair", role: "Product designer", company: "Canto", rating: 5 },
    { quote: "As histórias são o catálogo: copio o exemplo, troco os dados e publico.", name: "Lucas Prado", role: "Desenvolvedor", company: "Duna", rating: 5, verified: true },
    { quote: "Trocamos a paleta inteira do app em uma tarde trocando o data-theme.", name: "Sofia Almeida", role: "Product designer", company: "Estrela", rating: 4 },
    { quote: "O CLI cria o app, adiciona bloco e ainda confere as regras de UI no lint.", name: "Enzo Ferraz", role: "Engenheiro de plataforma", company: "Faro", rating: 5 },
    { quote: "Onboarding da equipe caiu de dias para uma manhã com os blocos prontos.", name: "Aya Kobayashi", role: "Gerente de produto", company: "Maré", rating: 5 },
  ];
  return <TestimonialWall items={items} height={520} />;
}

render(<Demo />);
`;

const meta: Meta<typeof TestimonialWall> = {
  title: "Widgets/TestimonialWall",
  component: TestimonialWall,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Parede de depoimentos para páginas de venda: colunas que rolam em direções alternadas, param no hover e no foco de teclado, e viram grade estática com movimento reduzido. Cada card é uma figura com citação, estrelas nomeadas para leitores de tela e iniciais quando a foto falha. Com dois ou três depoimentos, mostre-os lado a lado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TestimonialWall> = { render: () => <LiveExample code={code} /> };
