import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./FilterMenu.css";

export interface FilterOption {
  id: string;
  label: string;
}

export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  /** Prefixo do chip ao remover (ex.: "Tamanho: "). */
  chipPrefix?: string;
}

export type FilterValue = Record<string, string[]>;

export interface FilterMenuProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "onChange" | "defaultValue"> {
  /** Grupos de filtros com opções pré-definidas. */
  groups: FilterGroup[];
  /** Opções escolhidas por grupo; presente, torna o painel controlado. */
  value?: FilterValue;
  defaultValue?: FilterValue;
  onChange?: (value: FilterValue) => void;
  /** Grupos que começam abertos. Padrão: o primeiro. */
  defaultOpen?: string[];
  /** Título no topo. Padrão: texto interno "Filtros". */
  title?: string;
  /** Mostra as dicas de teclado no rodapé. Padrão `true`. */
  hints?: boolean;
}

type Row = { kind: "group"; group: FilterGroup } | { kind: "option"; group: FilterGroup; option: FilterOption };

/** Painel de filtros por grupo: grupos recolhíveis, chips removíveis das escolhas e navegação por setas em um foco só. */
export function FilterMenu({
  groups,
  value: valueProp,
  defaultValue = {},
  onChange,
  defaultOpen,
  title,
  hints = true,
  className,
  ...rest
}: FilterMenuProps) {
  const { messages } = useSonido();
  const controlled = valueProp !== undefined;
  const [inner, setInner] = useState<FilterValue>(defaultValue);
  const value = controlled ? valueProp : inner;
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    () => new Set(defaultOpen ?? groups.slice(0, 1).map((g) => g.id)),
  );
  const [focusIdx, setFocusIdx] = useState(0);
  const [announce, setAnnounce] = useState("");
  const rowRefs = useRef<Array<HTMLElement | null>>([]);
  const wantsFocus = useRef(false);

  const rows: Row[] = [];
  for (const group of groups) {
    rows.push({ kind: "group", group });
    if (openGroups.has(group.id)) {
      for (const option of group.options) rows.push({ kind: "option", group, option });
    }
  }
  const clampedFocus = Math.min(focusIdx, Math.max(0, rows.length - 1));

  // biome-ignore lint/correctness/useExhaustiveDependencies: abrir/fechar grupo muda as linhas e o índice focado; wantsFocus guarda o foco inicial
  useEffect(() => {
    if (wantsFocus.current) rowRefs.current[clampedFocus]?.focus();
    wantsFocus.current = false;
  }, [clampedFocus, rows.length, openGroups]);

  const setValue = (next: FilterValue) => {
    if (!controlled) setInner(next);
    onChange?.(next);
    const count = Object.values(next).reduce((acc, ids) => acc + ids.length, 0);
    setAnnounce(count ? messages.filtersApplied(count) : "");
  };

  const toggleOption = (group: FilterGroup, option: FilterOption) => {
    const current = value[group.id] ?? [];
    const nextIds = current.includes(option.id) ? current.filter((id) => id !== option.id) : [...current, option.id];
    setValue({ ...value, [group.id]: nextIds });
  };

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedChips = groups
    .flatMap((group) =>
      (value[group.id] ?? []).map((optionId) => {
        const option = group.options.find((o) => o.id === optionId);
        return option ? { group, option, label: `${group.chipPrefix ?? ""}${option.label}` } : null;
      }),
    )
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  /** O botão clicado vai sumir junto com o chip: o foco segue na lista em vez de cair no `body`. */
  const focusRow = () => rowRefs.current[clampedFocus]?.focus();

  const move = (next: number) => {
    wantsFocus.current = true;
    setFocusIdx(Math.min(Math.max(0, next), Math.max(0, rows.length - 1)));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const row = rows[clampedFocus];
    if (!row) return;
    const key = arrowKey(e.key, e.currentTarget);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(clampedFocus + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(clampedFocus - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      move(0);
    } else if (e.key === "End") {
      e.preventDefault();
      move(rows.length - 1);
    } else if (key === "ArrowRight" && row.kind === "group" && !openGroups.has(row.group.id)) {
      e.preventDefault();
      toggleGroup(row.group.id);
    } else if (key === "ArrowLeft" && row.kind === "option") {
      e.preventDefault();
      const headerIdx = rows.findIndex((r) => r.kind === "group" && r.group.id === row.group.id);
      move(headerIdx);
    } else if (key === "ArrowLeft" && row.kind === "group" && openGroups.has(row.group.id)) {
      e.preventDefault();
      toggleGroup(row.group.id);
    } else if (e.key === "Enter" || e.key === " ") {
      if (row.kind === "group") return; // o botão do cabeçalho já cuida
      e.preventDefault();
      toggleOption(row.group, row.option);
    }
  };

  return (
    <section
      data-slot="filter-menu"
      aria-label={title ?? messages.filtersTitle}
      className={cx("sn-filtermenu", className)}
      {...rest}
    >
      <header className="sn-filtermenu__head">
        <h3 className="sn-filtermenu__title">{title ?? messages.filtersTitle}</h3>
        {selectedChips.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              focusRow();
              setValue({});
            }}
          >
            {messages.clearAll}
          </Button>
        )}
      </header>

      {selectedChips.length > 0 && (
        <ul className="sn-filtermenu__chips">
          {selectedChips.map(({ group, option, label }) => (
            <li key={`${group.id}:${option.id}`} className="sn-filtermenu__chip">
              <span className="sn-filtermenu__chiplabel">{label}</span>
              <button
                type="button"
                className="sn-filtermenu__chipremove"
                aria-label={messages.removeFilter(label)}
                onClick={(e) => {
                  const chip = e.currentTarget.closest("li");
                  const near = chip?.nextElementSibling ?? chip?.previousElementSibling;
                  (near?.querySelector("button") ?? rowRefs.current[clampedFocus])?.focus();
                  toggleOption(group, option);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* biome-ignore lint/a11y/noStaticElementInteractions: o teclado das linhas é tratado aqui, com foco itinerante */}
      <div className="sn-filtermenu__rows" onKeyDown={onKeyDown}>
        {rows.map((row, i) => {
          const tabIndex = i === clampedFocus ? 0 : -1;
          if (row.kind === "group") {
            const count = (value[row.group.id] ?? []).length;
            const open = openGroups.has(row.group.id);
            return (
              <button
                key={`g:${row.group.id}`}
                type="button"
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                tabIndex={tabIndex}
                className="sn-filtermenu__group"
                aria-expanded={open}
                onClick={() => toggleGroup(row.group.id)}
                onFocus={() => setFocusIdx(i)}
              >
                <span className="sn-filtermenu__grouplabel">{row.group.label}</span>
                {count > 0 && (
                  <Badge tone="accent" appearance="count">
                    {count}
                  </Badge>
                )}
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className={cx("sn-filtermenu__chevron", open && "sn-filtermenu__chevron--open")}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            );
          }
          const checked = (value[row.group.id] ?? []).includes(row.option.id);
          return (
            <div
              key={`o:${row.group.id}:${row.option.id}`}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              role="checkbox"
              aria-checked={checked}
              tabIndex={tabIndex}
              className={cx("sn-filtermenu__option", checked && "sn-filtermenu__option--checked")}
              onClick={() => toggleOption(row.group, row.option)}
              onFocus={() => setFocusIdx(i)}
              onKeyDown={(e) => {
                // Espaço/Enter sobem para o contêiner; aqui só evitamos a rolagem do Espaço.
                if (e.key === " ") e.preventDefault();
              }}
            >
              <span className="sn-filtermenu__box" aria-hidden>
                {checked && (
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </span>
              <span className="sn-filtermenu__optlabel">{row.option.label}</span>
            </div>
          );
        })}
      </div>

      {hints && <p className="sn-filtermenu__hints">{messages.filterHints}</p>}
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </section>
  );
}
