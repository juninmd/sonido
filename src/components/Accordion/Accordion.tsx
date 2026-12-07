import { type HTMLAttributes, type ReactNode, useId, useState } from "react";
import { cx } from "../../utils/cx";
import "./Accordion.css";

export interface AccordionItem {
  key: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps extends Omit<HTMLAttributes<HTMLElement>, "onToggle" | "className"> {
  items: AccordionItem[];
  /** Permite várias abertas ao mesmo tempo. */
  multiple?: boolean;
  defaultOpen?: string[];
  /** Avisa quando uma seção abre ou fecha (seções fechadas por `multiple={false}` não disparam). */
  onToggle?: (key: string, open: boolean) => void;
  /** Nível do título de cada seção, para seguir a hierarquia da página (padrão `h3`). */
  headingAs?: "h2" | "h3" | "h4";
  className?: string;
}

/** Seções expansíveis com altura animada (grid 0fr → 1fr). */
export function Accordion({
  items,
  multiple = false,
  defaultOpen = [],
  onToggle,
  headingAs: Heading = "h3",
  className,
  ...rest
}: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const base = useId();
  const toggle = (k: string) => {
    const wasOpen = open.includes(k);
    setOpen((o) => (wasOpen ? o.filter((x) => x !== k) : multiple ? [...o, k] : [k]));
    onToggle?.(k, !wasOpen);
  };
  return (
    // Setas, Home e End entre os cabeçalhos (WAI-ARIA APG), como o Accordion do Radix.
    // biome-ignore lint/a11y/noStaticElementInteractions: delegação de teclado: os gatilhos focáveis são os botões filhos
    <div
      data-slot="accordion"
      {...rest}
      className={cx("sn-accordion", className)}
      onKeyDown={(e) => {
        rest.onKeyDown?.(e);
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
        const triggers = [...e.currentTarget.querySelectorAll<HTMLButtonElement>(".sn-accordion__trigger")].filter(
          (t) => t.closest(".sn-accordion") === e.currentTarget,
        );
        const cur = triggers.indexOf(e.target as HTMLButtonElement);
        if (cur < 0) return;
        const next =
          e.key === "ArrowDown"
            ? (cur + 1) % triggers.length
            : e.key === "ArrowUp"
              ? (cur - 1 + triggers.length) % triggers.length
              : e.key === "Home"
                ? 0
                : e.key === "End"
                  ? triggers.length - 1
                  : -1;
        if (next < 0) return;
        e.preventDefault();
        triggers[next]?.focus();
      }}
    >
      {items.map((it) => {
        const isOpen = open.includes(it.key);
        const id = `${base}-${it.key}`;
        return (
          <div key={it.key} className="sn-accordion__item" data-open={isOpen || undefined}>
            <Heading className="sn-accordion__heading">
              <button
                type="button"
                id={`${id}-t`}
                className="sn-accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                onClick={() => toggle(it.key)}
              >
                <span>{it.title}</span>
                <svg className="sn-accordion__chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                  <path
                    d="m6 9 6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </Heading>
            <section
              id={`${id}-p`}
              aria-labelledby={`${id}-t`}
              className="sn-accordion__panel"
              inert={!isOpen || undefined}
            >
              <div className="sn-accordion__inner">{it.content}</div>
            </section>
          </div>
        );
      })}
    </div>
  );
}
