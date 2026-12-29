import { type CSSProperties, type HTMLAttributes, type ReactNode, useEffect, useRef } from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import "./BrandReveal.css";

export interface BrandRevealProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** A marca (letra, svg ou imagem). Fica oculta para leitor de tela; o nome vem de `label`. */
  mark: ReactNode;
  /** Nome da marca para leitor de tela. */
  label: string;
  /** Lado do ladrilho em px. */
  size?: number;
  /** Duração total em ms. */
  duration?: number;
  /** Troque o valor para tocar de novo (ex.: um contador). */
  playKey?: string | number;
  /** Chamado ao terminar (na hora, com movimento reduzido). */
  onDone?: () => void;
  className?: string;
}

/**
 * Abertura de marca: uma bolha de vidro incha, vira ladrilho e revela a marca.
 * Com movimento reduzido mostra o estado final direto.
 */
export function BrandReveal({
  mark,
  label,
  size = 150,
  duration = 1400,
  playKey = 0,
  onDone,
  className,
  ...rest
}: BrandRevealProps) {
  const reduced = useReducedMotion();
  const done = useRef(onDone);
  done.current = onDone;

  // biome-ignore lint/correctness/useExhaustiveDependencies: playKey reinicia a animação de propósito.
  useEffect(() => {
    if (reduced) {
      done.current?.();
      return;
    }
    const t = setTimeout(() => done.current?.(), duration);
    return () => clearTimeout(t);
  }, [reduced, duration, playKey]);

  return (
    <div
      data-slot="brand-reveal"
      {...rest}
      key={playKey}
      role="img"
      aria-label={label}
      className={cx("sn-brandreveal", !reduced && "sn-brandreveal--play", className)}
      style={{ ...rest.style, "--sn-reveal-size": `${size}px`, "--sn-reveal-dur": `${duration}ms` } as CSSProperties}
    >
      <span className="sn-brandreveal__blob" aria-hidden="true" />
      <span className="sn-brandreveal__mark" aria-hidden="true">
        {mark}
      </span>
    </div>
  );
}
