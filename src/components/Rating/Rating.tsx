import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import { useSonido } from "../SonidoProvider";
import "./Rating.css";

export interface RatingProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  value: number;
  max?: number;
  /** Sem `onChange` = somente leitura. */
  onChange?: (value: number) => void;
  label: string;
  size?: number;
  className?: string;
}

const STAR = "M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z";

/** Avaliação em estrelas (gold = avaliação). Interativa como radiogroup. */
export function Rating({ value, max = 5, onChange, label, size = 20, className, ...rest }: RatingProps) {
  const { messages } = useSonido();
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value;
  // Valor fracionário (ex.: 3.5) não é o valor de nenhum radio: o foco de Tab cai no de Math.ceil(value).
  const tabStop = Math.min(max, Math.max(1, Math.ceil(value)));
  if (!onChange) {
    return (
      <span
        data-slot="rating"
        {...rest}
        className={cx("sn-rating", className)}
        role="img"
        aria-label={`${label}: ${messages.ratingValue(value, max)}`}
      >
        {Array.from({ length: max }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: estrelas fixas
          <Star key={i} fill={Math.min(1, Math.max(0, value - i))} size={size} />
        ))}
      </span>
    );
  }
  return (
    <span
      data-slot="rating"
      {...rest}
      role="radiogroup"
      aria-label={label}
      className={cx("sn-rating sn-rating--input", className)}
      onPointerLeave={() => setHover(null)}
    >
      {Array.from({ length: max }, (_, i) => (
        <button
          // biome-ignore lint/suspicious/noArrayIndexKey: estrelas fixas
          key={i}
          type="button"
          role="radio"
          aria-checked={value === i + 1}
          aria-label={messages.ratingValue(i + 1, max)}
          tabIndex={i + 1 === tabStop ? 0 : -1}
          onPointerEnter={() => setHover(i + 1)}
          onClick={() => onChange(i + 1)}
          onKeyDown={(e) => {
            const key = arrowKey(e.key, e.currentTarget);
            const d =
              key === "ArrowRight" || key === "ArrowUp" ? 1 : key === "ArrowLeft" || key === "ArrowDown" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const n = Math.min(max, Math.max(1, Math.round(value) + d));
            onChange(n);
            (e.currentTarget.parentElement?.children[n - 1] as HTMLElement | undefined)?.focus();
          }}
        >
          <Star fill={shown >= i + 1 ? 1 : 0} size={size} />
        </button>
      ))}
    </span>
  );
}

function Star({ fill, size }: { fill: number; size: number }) {
  return (
    <svg className="sn-star" width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d={STAR} className="sn-star__empty" />
      <path d={STAR} className="sn-star__full" style={{ clipPath: `inset(0 ${100 - fill * 100}% 0 0)` }} />
    </svg>
  );
}
