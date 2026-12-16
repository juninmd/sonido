import { ThemeGenerator } from "@sonido/ThemeGenerator";

/** Gerador de tema da página Temas: escolha a cor da marca e copie o CSS com contraste AA. */
export default function ThemeLab() {
  return <ThemeGenerator defaultColor="#0ea5e9" defaultMode="dark" />;
}
