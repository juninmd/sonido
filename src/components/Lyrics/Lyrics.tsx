import { type HTMLAttributes, type ReactNode, useEffect, useRef } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Lyrics.css";

export interface LyricLine {
  /** Identificador estável, se a letra puder repetir o mesmo tempo. */
  id?: string | number;
  /** Segundo em que a linha começa. Sem tempo, a linha é texto puro. */
  time?: number;
  text: ReactNode;
}

export interface LyricsProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  lines: LyricLine[];
  /** Índice da linha ativa. `-1` = nenhuma. */
  activeIndex?: number;
  /** Com `onSeek` e `time`, cada linha vira botão que busca aquele segundo. */
  onSeek?: (seconds: number) => void;
  /** Fonte da letra (ex.: "LRCLIB", "texto oficial"). */
  source?: ReactNode;
  /** `panel` para a lateral; `cinema` para a tela cheia. */
  variant?: "panel" | "cinema";
  label?: string;
  className?: string;
}

/**
 * Letra sincronizada (LyricsPanel do ytm-desktop): a linha ativa fica centralizada e clicável.
 * Sem `time`, mostra o texto como veio, sem fingir sincronia.
 */
export function Lyrics({
  lines,
  activeIndex = -1,
  onSeek,
  source,
  variant = "panel",
  label,
  className,
  ...rest
}: LyricsProps) {
  const { messages } = useSonido();
  const listRef = useRef<HTMLOListElement | null>(null);
  const activeRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    if (activeIndex < 0) return;
    const list = listRef.current;
    const item = activeRef.current;
    if (!list || !item) return;
    const listRect = list.getBoundingClientRect?.();
    const itemRect = item.getBoundingClientRect?.();
    if (!listRect || !itemRect) return;
    const top = list.scrollTop + (itemRect.top - listRect.top) - (list.clientHeight - itemRect.height) / 2;
    list.scrollTo?.({ top: Math.max(0, top), behavior: "auto" });
  }, [activeIndex]);

  return (
    <section
      data-slot="lyrics"
      {...rest}
      className={cx("sn-lyrics", `sn-lyrics--${variant}`, className)}
      aria-label={label ?? messages.lyrics}
    >
      <ol ref={listRef} className="sn-lyrics__list">
        {lines.map((line, index) => {
          const active = index === activeIndex;
          const text = <span className="sn-lyrics__text">{line.text}</span>;
          const time = line.time;
          return (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: letra sem id estável; passe `id` para evitar o índice
              key={`${line.id ?? time ?? "free"}-${index}`}
              ref={active ? activeRef : undefined}
              aria-current={active ? "true" : undefined}
            >
              {onSeek && time != null ? (
                <button type="button" className="sn-lyrics__line" onClick={() => onSeek(time)}>
                  {text}
                </button>
              ) : (
                <p className="sn-lyrics__line">{text}</p>
              )}
            </li>
          );
        })}
      </ol>
      {source && <p className="sn-lyrics__source">{source}</p>}
    </section>
  );
}
