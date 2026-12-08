import { type CSSProperties, type HTMLAttributes, useEffect, useState } from "react";
import { cx } from "../../utils/cx";
import "./ScrollProgress.css";

export interface ScrollProgressProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Rótulo acessível da barra. */
  label: string;
  /** Percentual de rolagem (0–100) a partir do qual a barra aparece. */
  showAfter?: number;
  className?: string;
}

/**
 * Barra fina no topo da página que cresce com a rolagem (progresso de leitura).
 * Onde há `animation-timeline`, o CSS anima a barra na linha do tempo da rolagem (sem JS por frame);
 * o JS só mantém `aria-valuenow` e o fallback.
 */
export function ScrollProgress({ label, showAfter = 5, className, ...rest }: ScrollProgressProps) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Inteiro: o estado só muda quando o valor muda, sem render por frame.
      setPct(max > 0 ? Math.round(Math.min(100, Math.max(0, (window.scrollY / max) * 100))) : 0);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  if (pct <= showAfter) return null;
  return (
    <div
      data-slot="scroll-progress"
      {...rest}
      className={cx("sn-scrollprog", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <div className="sn-scrollprog__bar" style={{ "--sn-scroll-p": pct / 100 } as CSSProperties} />
    </div>
  );
}
