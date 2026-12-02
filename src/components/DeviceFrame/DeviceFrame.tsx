import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./DeviceFrame.css";

export interface DeviceFrameProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  device?: "laptop" | "phone";
  /** Conteúdo da tela: JSX vivo ou `<img>`. */
  children: ReactNode;
  /**
   * Descreve a tela quando ela é só ilustração (print ou miniatura): vira `role="img"` e o conteúdo some
   * para o leitor de tela. Sem `label`, o conteúdo continua navegável.
   */
  label?: string;
}

/** Moldura de notebook ou celular em CSS puro, para documentação, landing e blocos. Segue o tema. */
export function DeviceFrame({ device = "laptop", children, label, className, ...rest }: DeviceFrameProps) {
  const a11y = label ? { role: "img", "aria-label": label } : {};
  const screen = (
    <div className={`sn-device__screen sn-device__screen--${device}`} aria-hidden={label ? true : undefined}>
      {children}
    </div>
  );
  return (
    <figure data-slot="device-frame" className={cx("sn-device", `sn-device--${device}`, className)} {...a11y} {...rest}>
      {device === "laptop" ? (
        <>
          <div className="sn-device__lid">{screen}</div>
          <div className="sn-device__base" />
        </>
      ) : (
        screen
      )}
    </figure>
  );
}
