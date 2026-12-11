import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./EmojiPicker.css";

export interface Emoji {
  char: string;
  /** Nome usado na busca e lido pelo leitor de tela. */
  name: string;
}

const DEFAULT: Emoji[] = [
  ["😀", "sorriso"],
  ["😂", "rindo"],
  ["😊", "feliz"],
  ["😍", "apaixonado"],
  ["🤔", "pensando"],
  ["😢", "triste"],
  ["😮", "surpreso"],
  ["😎", "óculos escuros"],
  ["👍", "joinha"],
  ["👎", "negativo"],
  ["👏", "palmas"],
  ["🙏", "obrigado"],
  ["💪", "força"],
  ["❤️", "coração"],
  ["🔥", "fogo"],
  ["🎉", "festa"],
  ["✅", "feito"],
  ["❌", "erro"],
  ["⚠️", "atenção"],
  ["⭐", "estrela"],
  ["🚀", "foguete"],
  ["💡", "ideia"],
  ["📌", "fixado"],
  ["⏰", "relógio"],
  ["💰", "dinheiro"],
  ["📦", "pacote"],
  ["🛒", "carrinho"],
  ["☕", "café"],
  ["🍕", "pizza"],
  ["🎂", "bolo"],
].map(([char, name]) => ({ char: char as string, name: name as string }));

export interface EmojiPickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Nome do seletor, ex.: "Reagir". */
  label: string;
  onSelect: (char: string) => void;
  /** Lista própria; o padrão é um conjunto curto com nomes em pt-BR. */
  emojis?: Emoji[];
}

const plain = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Grade de emojis com busca por nome, sem acento nem biblioteca. */
export function EmojiPicker({ label, onSelect, emojis = DEFAULT, className, ...rest }: EmojiPickerProps) {
  const { messages } = useSonido();
  const [query, setQuery] = useState("");
  const found = emojis.filter((e) => plain(e.name).includes(plain(query.trim())));
  return (
    <div data-slot="emoji-picker" className={cx("sn-emoji", className)} role="group" aria-label={label} {...rest}>
      <input
        type="search"
        className="sn-emoji__search"
        value={query}
        placeholder={messages.search}
        aria-label={`${messages.search}: ${label}`}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="sn-emoji__grid">
        {found.map((e) => (
          <li key={e.char}>
            <button type="button" aria-label={e.name} title={e.name} onClick={() => onSelect(e.char)}>
              {e.char}
            </button>
          </li>
        ))}
      </ul>
      <span className="sn-visually-hidden" role="status">
        {found.length === 0 ? messages.noResults : ""}
      </span>
      {found.length === 0 && (
        <p className="sn-emoji__empty" aria-hidden="true">
          {messages.noResults}
        </p>
      )}
    </div>
  );
}
