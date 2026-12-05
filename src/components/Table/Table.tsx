import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Table.css";

/**
 * Tabela HTML estilizada (primitivos). Envolve `<table>` em uma área com rolagem horizontal.
 * Partes: `Table.Header`, `Table.Body`, `Table.Footer`, `Table.Row`, `Table.Head`, `Table.Cell`, `Table.Caption`.
 * Para tabela com ordenação, seleção e estados de carregamento, use `DataTable`.
 */
export type TableProps = HTMLAttributes<HTMLTableElement>;

/**
 * Tabela. Os atributos vão para o `<table>`. A área com rolagem recebe `role="region"` e foco
 * (WCAG 2.1.1), com o mesmo `aria-label` da tabela, para que o teclado consiga rolar o conteúdo.
 */
function TableRoot({ className, ...rest }: TableProps) {
  return (
    <div
      data-slot="table-container"
      className="sn-tbl-wrap"
      role="region"
      aria-label={rest["aria-label"]}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
      tabIndex={0}
    >
      <table data-slot="table" className={cx("sn-tbl", className)} {...rest} />
    </div>
  );
}

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>;

/** Cabeçalho (`<thead>`). */
export function TableHeader({ className, ...rest }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cx("sn-tbl__header", className)} {...rest} />;
}

export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;

/** Corpo (`<tbody>`). */
export function TableBody({ className, ...rest }: TableBodyProps) {
  return <tbody data-slot="table-body" className={cx("sn-tbl__body", className)} {...rest} />;
}

export type TableFooterProps = HTMLAttributes<HTMLTableSectionElement>;

/** Rodapé (`<tfoot>`), por exemplo para totais. */
export function TableFooter({ className, ...rest }: TableFooterProps) {
  return <tfoot data-slot="table-footer" className={cx("sn-tbl__footer", className)} {...rest} />;
}

export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;

/** Linha (`<tr>`). Use `data-state="selected"` para destacar. */
export function TableRow({ className, ...rest }: TableRowProps) {
  return <tr data-slot="table-row" className={cx("sn-tbl__row", className)} {...rest} />;
}

export type TableHeadProps = ThHTMLAttributes<HTMLTableCellElement>;

/** Célula de cabeçalho (`<th>`). `scope="col"` por padrão. */
export function TableHead({ className, scope = "col", ...rest }: TableHeadProps) {
  return <th data-slot="table-head" scope={scope} className={cx("sn-tbl__head", className)} {...rest} />;
}

export type TableCellProps = TdHTMLAttributes<HTMLTableCellElement>;

/** Célula (`<td>`). */
export function TableCell({ className, ...rest }: TableCellProps) {
  return <td data-slot="table-cell" className={cx("sn-tbl__cell", className)} {...rest} />;
}

export type TableCaptionProps = HTMLAttributes<HTMLTableCaptionElement>;

/** Legenda da tabela, mostrada embaixo. */
export function TableCaption({ className, ...rest }: TableCaptionProps) {
  return <caption data-slot="table-caption" className={cx("sn-tbl__caption", className)} {...rest} />;
}

/** Tabela em partes: `Table.Header`, `Table.Body`, `Table.Footer`, `Table.Row`, `Table.Head`, `Table.Cell`, `Table.Caption`. */
export const Table = /* @__PURE__ */ Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
});
