import { type HTMLAttributes, useEffect, useState } from "react";
import { cx } from "../../utils/cx";
import { useMotionPref } from "../../utils/useMotionPref";
import "./TextRotate.css";

export interface TextRotateProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Palavras ou frases curtas que se alternam. */
  words: string[];
  /** `slide` troca deslizando, `type` datilografa, `scramble` embaralha até formar a palavra. */
  effect?: "slide" | "type" | "scramble";
  /** Tempo que cada palavra fica parada, em ms. */
  interval?: number;
  /** Para a rotação (para além da pausa com o mouse em cima). */
  paused?: boolean;
}

const GLYPHS = "abcdefghijklmnopqrstuvwxyz";
const TICK = 45;

/** Quantos quadros a transição de uma palavra leva em cada efeito. */
const framesOf = (effect: TextRotateProps["effect"], word: string) =>
  effect === "slide" ? 0 : Array.from(word).length;

function partial(effect: TextRotateProps["effect"], word: string, frame: number) {
  const chars = Array.from(word);
  if (effect === "type") return chars.slice(0, frame).join("");
  // Embaralha: as primeiras `frame` letras já assentaram; o resto muda a cada quadro.
  return chars.map((c, i) => (i < frame || c === " " ? c : GLYPHS[(frame * 7 + i * 3) % GLYPHS.length])).join("");
}

/**
 * Alterna palavras no meio de uma frase sem mexer no layout (reserva a largura da maior).
 * Pausa com o mouse em cima, fica na primeira palavra com movimento reduzido e o leitor de tela ouve a lista toda.
 */
export function TextRotate({
  words,
  effect = "slide",
  interval = 2200,
  paused = false,
  className,
  onPointerEnter,
  onPointerLeave,
  ...rest
}: TextRotateProps) {
  const { animate } = useMotionPref();
  const [index, setIndex] = useState(0);
  const [frame, setFrame] = useState(Number.POSITIVE_INFINITY);
  const [hover, setHover] = useState(false);
  const current = words[index % Math.max(1, words.length)] ?? "";
  const total = framesOf(effect, current);
  const settled = frame >= total;
  const running = animate && !paused && !hover && words.length > 1;

  // biome-ignore lint/correctness/useExhaustiveDependencies: `frame` e `index` reagendam o próximo quadro
  useEffect(() => {
    if (!settled) {
      const t = setTimeout(() => setFrame((f) => f + 1), TICK);
      return () => clearTimeout(t);
    }
    if (!running) return;
    const t = setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setFrame(effect === "slide" ? Number.POSITIVE_INFINITY : 0);
    }, interval);
    return () => clearTimeout(t);
  }, [settled, running, interval, effect, words.length, frame, index]);

  const shown = !animate || settled ? current : partial(effect, current, frame);
  return (
    <span
      data-slot="text-rotate"
      className={cx("sn-rotate", `sn-rotate--${effect}`, className)}
      onPointerEnter={(e) => {
        setHover(true);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        setHover(false);
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      <span className="sn-visually-hidden">{words.join(", ")}</span>
      <span className="sn-rotate__stage" aria-hidden="true">
        {words.map((w) => (
          <span key={w} className="sn-rotate__ghost">
            {w}
          </span>
        ))}
        <span key={effect === "slide" ? index : "live"} className="sn-rotate__word">
          {shown}
        </span>
      </span>
    </span>
  );
}
