import { type ButtonHTMLAttributes, type CSSProperties, useState } from "react";
import { cx } from "../../utils/cx";
import { formatCount } from "../../utils/format";
import { useSonido } from "../SonidoProvider";
import "./LikeButton.css";

export interface LikeButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Estado controlado. */
  liked?: boolean;
  /** Estado inicial quando não controlado. */
  defaultLiked?: boolean;
  onChange?: (liked: boolean) => void;
  /** Total de curtidas sem contar a sua; a sua soma 1 quando marcada. */
  count?: number;
  /** Nome acessível. Padrão "Curtir". */
  label?: string;
}

const SPARKS = [0, 1, 2, 3, 4, 5];

/** Coração que enche e solta faíscas ao curtir, com contador. */
export function LikeButton({
  liked: likedProp,
  defaultLiked = false,
  onChange,
  count,
  label,
  className,
  onClick,
  ...rest
}: LikeButtonProps) {
  const { locale, messages } = useSonido();
  const [inner, setInner] = useState(defaultLiked);
  const [bursts, setBursts] = useState(0);
  const liked = likedProp ?? inner;
  const total = count === undefined ? undefined : count + (liked ? 1 : 0);
  return (
    <button
      data-slot="like-button"
      type="button"
      className={cx("sn-like", liked && "sn-like--on", className)}
      aria-pressed={liked}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (likedProp === undefined) setInner(!liked);
        setBursts(liked ? 0 : bursts + 1);
        onChange?.(!liked);
      }}
      {...rest}
    >
      <span className="sn-visually-hidden">{label ?? messages.like}</span>
      <span className="sn-like__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 20s-7.5-4.6-7.5-10.5A4.2 4.2 0 0 1 12 6.8a4.2 4.2 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20z" />
        </svg>
        {liked && bursts > 0 && (
          <span key={bursts} className="sn-like__sparks">
            {SPARKS.map((i) => (
              <span key={i} style={{ "--sn-like-i": i } as CSSProperties} />
            ))}
          </span>
        )}
      </span>
      {total !== undefined && <span className="sn-like__count">{formatCount(total, locale)}</span>}
    </button>
  );
}
