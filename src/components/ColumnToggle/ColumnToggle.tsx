import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "./ColumnToggle.css";

export interface ColumnToggleProps extends Omit<HTMLAttributes<HTMLSpanElement>, "onChange"> {
  /** Colunas que a pessoa pode mostrar ou esconder. */
  columns: { key: string; label: string }[];
  /** Chaves escondidas. Passe o mesmo conjunto em `DataTable hiddenColumns`. */
  hiddenColumns: ReadonlySet<string>;
  onChange: (hiddenColumns: Set<string>) => void;
}

/** Botão "Colunas" para escolher o que a tabela mostra. A última coluna visível não pode ser escondida. */
export function ColumnToggle({ columns, hiddenColumns: hidden, onChange, className, ...rest }: ColumnToggleProps) {
  const { messages } = useSonido();
  const shown = columns.filter((c) => !hidden.has(c.key)).length;
  return (
    <span data-slot="column-toggle" className={cx("sn-columns", className)} {...rest}>
      <Popover
        label={messages.columns}
        trigger={(props) => (
          <Button variant="secondary" size="sm" {...props}>
            {messages.columns}
          </Button>
        )}
      >
        <div className="sn-columns__list">
          {columns.map((col) => {
            const on = !hidden.has(col.key);
            return (
              <label key={col.key} className="sn-columns__item">
                <input
                  type="checkbox"
                  checked={on}
                  aria-disabled={(on && shown === 1) || undefined}
                  onChange={() => {
                    if (on && shown === 1) return;
                    const next = new Set(hidden);
                    if (on) next.add(col.key);
                    else next.delete(col.key);
                    onChange(next);
                  }}
                />
                {col.label}
              </label>
            );
          })}
        </div>
      </Popover>
    </span>
  );
}
