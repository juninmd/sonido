import { type HTMLAttributes, type MouseEvent, useState } from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { Menu } from "../Menu";
import "./ThemeSwitcher.css";

export interface ThemeOption {
  id: string;
  label: string;
  /** Três cores para a amostra: fundo, superfície, destaque. Fundo e destaque seguem `--sn-color-bg` e `--sn-color-accent` do tema. */
  swatch: [string, string, string];
}

/** Os temas que vêm no Sonido. */
export const SONIDO_THEMES: ThemeOption[] = [
  { id: "dark", label: "Grafite", swatch: ["#0f1013", "#181a1f", "#f3f4f6"] },
  { id: "light", label: "Alvorada", swatch: ["#f3f4f7", "#ffffff", "#111318"] },
  { id: "hueco-mundo", label: "Hueco Mundo", swatch: ["#050506", "#ede9e0", "#e68582"] },
  { id: "canto", label: "Canto", swatch: ["#0a0f16", "#111827", "#62d286"] },
  { id: "canto-claro", label: "Orvalho", swatch: ["#f1f5f9", "#ffffff", "#166534"] },
  { id: "dracula", label: "Drácula", swatch: ["#21222c", "#44475a", "#bd93f9"] },
  { id: "glass", label: "Glass", swatch: ["#0b1019", "#2d3c57", "#409cff"] },
  { id: "aurora", label: "Aurora", swatch: ["#0b091c", "#38307a", "#ff9be4"] },
  { id: "papel", label: "Papel", swatch: ["#f5f4ed", "#fbfaf6", "#b8502d"] },
  { id: "papel-escuro", label: "Papel Escuro", swatch: ["#181816", "#22211e", "#d97757"] },
];

export interface ThemeSwitcherProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  value: string;
  onChange: (id: string) => void;
  themes?: ThemeOption[];
  /** Onde aplicar `data-theme`. Padrão: `<html>`. */
  target?: () => HTMLElement;
  className?: string;
}

/**
 * Troca de tema com "lavada" circular a partir do clique (ai-session-monitor), via View Transitions
 * quando o navegador tem (senão, uma camada animada). Aplica `data-theme` e chama `onChange`; a lavada some
 * com reduced-motion.
 */
export function ThemeSwitcher({
  value,
  onChange,
  themes = SONIDO_THEMES,
  target,
  className,
  ...rest
}: ThemeSwitcherProps) {
  const reduced = useReducedMotion();
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const current = themes.find((t) => t.id === value) ?? themes[0];

  const apply = (id: string) => {
    const el = target?.() ?? document.documentElement;
    if (!reduced && typeof document.startViewTransition === "function") {
      // View Transitions: o navegador tira o retrato do antes/depois e a lavada circular anima o novo.
      const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
      const root = document.documentElement;
      root.setAttribute("data-sn-theme-vt", "");
      const vt = document.startViewTransition(() => el.setAttribute("data-theme", id));
      vt.ready
        .then(() =>
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0 at ${origin.x}px ${origin.y}px)`,
                `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
              ],
            },
            { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
          ),
        )
        .catch(() => {});
      vt.finished.finally(() => root.removeAttribute("data-sn-theme-vt"));
    } else if (!reduced) {
      const wash = document.createElement("div");
      wash.className = "sn-theme-wash";
      wash.style.setProperty("--x", `${origin.x}px`);
      wash.style.setProperty("--y", `${origin.y}px`);
      el.setAttribute("data-theme", id);
      wash.style.background = getComputedStyle(el).getPropertyValue("--sn-color-bg");
      document.body.appendChild(wash);
      wash.addEventListener("animationend", () => wash.remove());
    } else {
      el.setAttribute("data-theme", id);
    }
    onChange(id);
  };

  return (
    <div
      data-slot="theme-switcher"
      {...rest}
      className={cx("sn-theme-switcher", className)}
      onPointerDownCapture={(e: MouseEvent) => setOrigin({ x: e.clientX, y: e.clientY })}
    >
      <Menu
        align="end"
        triggerLabel={`Tema: ${current.label}`}
        trigger={
          <>
            <Swatch colors={current.swatch} />
            <span>{current.label}</span>
          </>
        }
        items={themes.map((t) => ({
          key: t.id,
          label: t.label,
          icon: <Swatch colors={t.swatch} />,
          shortcut: t.id === value ? "✓" : undefined,
          onSelect: () => apply(t.id),
        }))}
      />
    </div>
  );
}

function Swatch({ colors }: { colors: [string, string, string] }) {
  return (
    <span className="sn-swatch" aria-hidden>
      {colors.map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </span>
  );
}
