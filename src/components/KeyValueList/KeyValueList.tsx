import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./KeyValueList.css";

export interface KeyValueItem {
  label: string;
  value: ReactNode;
  /** Valor em fonte monoespaçada (chaves, IDs, caminhos). */
  mono?: boolean;
}

export interface KeyValueListProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  items: KeyValueItem[];
  /** Nome acessível da lista; omitido, a lista fica sem rótulo. */
  label?: string;
  className?: string;
}

/**
 * Lista de pares rótulo/valor (InfoRow do mika): duas colunas no desktop e empilhada no celular.
 * Usa `dl`, então o leitor de tela anuncia cada par como termo e definição.
 */
export function KeyValueList({ items, label, className, ...rest }: KeyValueListProps) {
  return (
    <dl data-slot="key-value-list" {...rest} className={cx("sn-kv", className)} aria-label={label}>
      {items.map((item, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: dois itens podem repetir o mesmo rótulo
        <div key={`${item.label}-${index}`} className="sn-kv__row">
          <dt className="sn-kv__label">{item.label}</dt>
          <dd className="sn-kv__value" data-mono={item.mono || undefined}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
