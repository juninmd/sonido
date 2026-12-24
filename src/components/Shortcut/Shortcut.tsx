import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { parseShortcut, resolveShortcutPlatform, type ShortcutPlatform } from "../../utils/hotkey";
import { Kbd } from "../Kbd";
import "./Shortcut.css";

export interface ShortcutProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Combinação no formato `mod+shift+k`. `mod` vira ⌘ no Mac e Ctrl no Windows/Linux. */
  combo: string;
  /** Plataforma das teclas. `auto` detecta pelo navegador. */
  platform?: ShortcutPlatform;
  /** Separador mostrado entre as teclas. Padrão `+`. */
  separator?: ReactNode;
}

/**
 * Combinação de atalho em teclas: interpreta `mod`, `shift`, `alt`, setas e teclas especiais,
 * adapta os símbolos à plataforma e mantém um nome falado único para leitores de tela.
 */
export function Shortcut({
  combo,
  platform = "auto",
  separator = "+",
  className,
  "aria-label": ariaLabel,
  ...rest
}: ShortcutProps) {
  const resolved = resolveShortcutPlatform(platform);
  const parsed = parseShortcut(combo, resolved);
  if (!parsed.keys.length) return null;
  const seen = new Map<string, number>();
  const keys = parsed.keys.map((k) => {
    const n = seen.get(k.label) ?? 0;
    seen.set(k.label, n + 1);
    return { ...k, id: `${k.label}-${n}` };
  });
  return (
    <span
      data-slot="shortcut"
      data-platform={resolved}
      role="group"
      dir="ltr"
      className={cx("sn-shortcut", className)}
      aria-label={ariaLabel ?? parsed.keys.map((k) => k.label).join(" + ")}
      {...rest}
    >
      {keys.map((k, i) => (
        <span key={k.id} className="sn-shortcut__item">
          {i > 0 && (
            <span className="sn-shortcut__sep" aria-hidden>
              {separator}
            </span>
          )}
          <Kbd>{k.display}</Kbd>
        </span>
      ))}
    </span>
  );
}
