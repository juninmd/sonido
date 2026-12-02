import { type HTMLAttributes, type ReactNode, useId } from "react";
import { cx } from "../../utils/cx";
import { Switch, type SwitchProps } from "../Switch";
import "./SettingRow.css";

export interface SettingRowProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "className"> {
  /** Nome da opção. */
  title: string;
  /** Uma linha de apoio abaixo do título. */
  description?: string;
  /** Resumo à direita do título, ex.: "4 selecionadas". Anunciado como `role="status"`. */
  meta?: string;
  /** Ícone decorativo antes do título. */
  icon?: ReactNode;
  /** O controle: chips, select, slider... */
  children: ReactNode;
  className?: string;
}

/** Linha de configuração: título, descrição, resumo da escolha e o controle logo abaixo, tudo num grupo rotulado. */
export function SettingRow({ title, description, meta, icon, children, className, ...rest }: SettingRowProps) {
  const id = useId();
  return (
    <div
      data-slot="setting-row"
      {...rest}
      role="group"
      className={cx("sn-setting", className)}
      aria-labelledby={`${id}-t`}
      aria-describedby={description ? `${id}-d` : undefined}
    >
      <div className="sn-setting__head">
        <h3 id={`${id}-t`} className="sn-setting__title">
          {icon && (
            <span className="sn-setting__icon" aria-hidden>
              {icon}
            </span>
          )}
          {title}
        </h3>
        {meta && (
          <span className="sn-setting__meta" role="status">
            {meta}
          </span>
        )}
      </div>
      {description && (
        <p id={`${id}-d`} className="sn-setting__desc">
          {description}
        </p>
      )}
      <div className="sn-setting__control">{children}</div>
    </div>
  );
}

/** Opção liga/desliga em cartão: o `Switch` inteiro (rótulo e descrição) é a área de toque. */
export function SettingSwitch({ className, ...props }: SwitchProps) {
  return (
    <div data-slot="setting-switch" className={cx("sn-setting-switch", className)}>
      <Switch {...props} />
    </div>
  );
}
