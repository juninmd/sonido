import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import "./CommandPalette.css";
import { useSonido } from "../SonidoProvider";
import { Highlight } from "./Highlight";

export interface Command {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  hint?: string;
  /** Atalho mostrado em teclas à direita, ex.: `["Ctrl", "B"]`. Só exibe; quem registra o atalho é o app. */
  shortcut?: string[];
  /** Palavras extras para a busca. */
  keywords?: string;
  run: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  /**
   * Lista fixa (filtrada por `filter`) ou função que recebe a busca e devolve os itens já filtrados,
   * para itens dinâmicos como resultados de uma busca no app.
   */
  commands: Command[] | ((query: string) => Command[]);
  /** Filtro próprio para a lista fixa. Padrão: `defaultCommandFilter` (sem acento, por rótulo, grupo e palavras). */
  filter?: (command: Command, query: string) => boolean;
  /** Máximo de resultados mostrados. */
  limit?: number;
  placeholder?: string;
  /** Rótulo acessível do campo. Padrão: `placeholder`. */
  label?: string;
  emptyText?: ReactNode | ((query: string) => ReactNode);
  /** Abre com Ctrl/⌘+K chamando `onOpen`. */
  onOpen?: () => void;
  /**
   * Busca difusa: as letras só precisam aparecer em ordem ("tdd" acha "Tabela de dados"), os resultados vêm
   * ordenados pela qualidade e as letras encontradas ficam destacadas. Desliga com `fuzzy={false}`.
   */
  fuzzy?: boolean;
}

/** Normaliza para busca: sem acentos e em minúsculas. */
export const foldText = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Filtro padrão: a busca (sem acento) aparece no rótulo, no grupo ou nas palavras extras. */
export function defaultCommandFilter(c: Command, query: string): boolean {
  const n = foldText(query.trim());
  return !n || foldText(`${c.label} ${c.group ?? ""} ${c.keywords ?? ""}`).includes(n);
}

/**
 * Pontua uma busca difusa: `null` se as letras não aparecem em ordem; senão a nota (maior = melhor)
 * e as posições encontradas, para destacar. Letras seguidas e início de palavra valem mais.
 * As posições são em code points (como `Highlight` percorre o texto), não em unidades UTF-16:
 * um emoji como "🚀" ocupa duas unidades e deslocaria o destaque.
 */
export function fuzzyMatch(query: string, text: string): { score: number; indices: number[] } | null {
  const q = [...foldText(query.trim())];
  if (!q.length) return { score: 0, indices: [] };
  const t = [...foldText(text)];
  const indices: number[] = [];
  let score = 0;
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (q[qi] === " ") {
      qi++;
      if (qi >= q.length) break;
    }
    if (t[i] === q[qi]) {
      score += 1;
      if (indices.length && indices[indices.length - 1] === i - 1) score += 3;
      if (i === 0 || t[i - 1] === " ") score += 2;
      indices.push(i);
      qi++;
    }
  }
  return qi >= q.length ? { score, indices } : null;
}

/** Paleta de comandos (Ctrl+K): busca sem acento ou filtro próprio, itens dinâmicos, limite, grupos, ↑↓ e Enter. */
export function CommandPalette({
  open,
  onClose,
  commands,
  filter = defaultCommandFilter,
  limit,
  placeholder,
  label,
  emptyText,
  onOpen,
  fuzzy = true,
}: CommandPaletteProps) {
  const { messages: msg } = useSonido();
  const hint = placeholder ?? msg.commandPlaceholder;
  const empty = emptyText ?? msg.commandEmpty;
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  useEffect(() => {
    if (!onOpen) return;
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onOpen]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setQ("");
      setActive(0);
      d.showModal?.();
    }
    if (!open && d.open) d.close?.();
  }, [open]);

  const custom = filter !== defaultCommandFilter;
  const { results, marks } = useMemo(() => {
    const marks = new Map<string, number[]>();
    let all: Command[];
    if (typeof commands === "function") all = commands(q);
    else if (fuzzy && !custom && q.trim()) {
      const scored: { c: Command; s: number }[] = [];
      for (const c of commands) {
        const m = fuzzyMatch(q, c.label);
        const extra = m ? null : fuzzyMatch(q, `${c.label} ${c.group ?? ""} ${c.keywords ?? ""}`);
        if (m) {
          marks.set(c.id, m.indices);
          scored.push({ c, s: m.score + 5 });
        } else if (extra) scored.push({ c, s: extra.score });
      }
      const best = scored.sort((a, b) => b.s - a.s).slice(0, limit != null ? Math.max(0, limit) : undefined);
      // Cada grupo aparece uma vez só, na ordem do seu melhor resultado.
      const groups = [...new Set(best.map((x) => x.c.group))];
      all = groups.flatMap((g) => best.filter((x) => x.c.group === g).map((x) => x.c));
    } else all = commands.filter((c) => filter(c, q));
    return { results: limit != null ? all.slice(0, Math.max(0, limit)) : all, marks };
  }, [q, commands, filter, limit, fuzzy, custom]);
  const current = Math.min(active, Math.max(0, results.length - 1));

  const activeId = results[current] ? `${listId}-${results[current].id}` : undefined;

  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView?.({ block: "nearest" });
  }, [activeId]);

  const run = (c: Command | undefined) => {
    if (!c) return;
    onClose();
    c.run();
  };

  let lastGroup: string | undefined;
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clique no fundo fecha; o Esc já é tratado pelo <dialog>
    <dialog
      data-slot="command-palette"
      ref={ref}
      className="sn-palette"
      aria-label={msg.commandPalette}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => onClose()}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sn-palette__in">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={activeId}
          aria-label={label ?? hint}
          placeholder={hint}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            const n = Math.max(1, results.length);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((current + 1) % n);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((current - 1 + n) % n);
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(results[current]);
            }
          }}
        />
        <kbd className="sn-palette__esc">Esc</kbd>
        <button type="button" className="sn-palette__close" aria-label={msg.close} onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div id={listId} role="listbox" className="sn-palette__list">
        {results.length === 0 && <p className="sn-palette__empty">{typeof empty === "function" ? empty(q) : empty}</p>}
        {results.map((c, i) => {
          const head = c.group && c.group !== lastGroup ? c.group : null;
          lastGroup = c.group;
          return (
            <div key={c.id} role="presentation">
              {head && (
                <div className="sn-palette__group" role="presentation">
                  {head}
                </div>
              )}
              {/* biome-ignore lint/a11y/useKeyWithClickEvents: as opções são navegadas pelas setas no campo de busca (aria-activedescendant) */}
              <div
                id={`${listId}-${c.id}`}
                role="option"
                tabIndex={-1}
                aria-selected={i === current}
                className={cx("sn-palette__opt")}
                onPointerMove={() => setActive(i)}
                onClick={() => run(c)}
              >
                {c.icon && <span className="sn-palette__ic">{c.icon}</span>}
                <span className="sn-palette__label">
                  <Highlight text={c.label} indices={marks.get(c.id) ?? []} />
                </span>
                {c.hint && <span className="sn-palette__hint">{c.hint}</span>}
                {c.shortcut && (
                  <span className="sn-palette__keys">
                    {c.shortcut.map((k) => (
                      <kbd key={k}>{k}</kbd>
                    ))}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="sn-palette__foot">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> {msg.commandNavigate}
        </span>
        <span>
          <kbd>Enter</kbd> {msg.commandRun}
        </span>
        <span>
          <kbd>Esc</kbd> {msg.close.toLowerCase()}
        </span>
      </div>
    </dialog>
  );
}

/** `Command` do shadcn = `CommandPalette` (o tipo `Command` continua sendo o item da lista). */
export const Command = CommandPalette;
