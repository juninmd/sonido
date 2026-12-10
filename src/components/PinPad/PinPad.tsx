import { type HTMLAttributes, type KeyboardEvent, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./PinPad.css";

export interface PinPadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Nome do código, ex.: "PIN do caixa". */
  label: string;
  /** Quantos dígitos. */
  length?: number;
  /** Chamado ao completar. O campo é limpo em seguida. */
  onComplete: (pin: string) => void;
  /** Mensagem de erro, ex.: "PIN incorreto". */
  error?: string;
  disabled?: boolean;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "back"];

/** Teclado numérico na tela para PIN em caixa, quiosque e ponto. Também aceita o teclado físico. */
export function PinPad({
  label,
  length = 4,
  onComplete,
  error,
  disabled,
  className,
  onKeyDown: outerKeyDown,
  ...rest
}: PinPadProps) {
  const { messages } = useSonido();
  const [pin, setPin] = useState("");
  const press = (key: string) => {
    if (disabled) return;
    if (key === "back") {
      setPin(pin.slice(0, -1));
      return;
    }
    const next = pin + key;
    if (next.length < length) setPin(next);
    else {
      setPin("");
      onComplete(next);
    }
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    outerKeyDown?.(e);
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") press("back");
    else return;
    e.preventDefault();
  };
  return (
    <div
      data-slot="pin-pad"
      role="group"
      aria-label={label}
      className={cx("sn-pinpad", error && "sn-pinpad--error", className)}
      onKeyDown={onKeyDown}
      {...rest}
    >
      <span className="sn-pinpad__label">{label}</span>
      <div className="sn-pinpad__dots" aria-hidden="true">
        {Array.from({ length }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: posições fixas
          <span key={i} className={cx("sn-pinpad__dot", i < pin.length && "sn-pinpad__dot--on")} />
        ))}
      </div>
      {/* Anuncia só a quantidade, nunca os dígitos. */}
      <span className="sn-visually-hidden" role="status">
        {messages.progressOf(pin.length, length)}
      </span>
      {error && (
        <p className="sn-pinpad__error" role="alert">
          {error}
        </p>
      )}
      <div className="sn-pinpad__keys">
        {KEYS.map((key) =>
          key ? (
            <button
              key={key}
              type="button"
              className="sn-pinpad__key"
              disabled={disabled}
              aria-label={key === "back" ? messages.erase : undefined}
              onClick={() => press(key)}
            >
              {key === "back" ? "⌫" : key}
            </button>
          ) : (
            <span key="blank" />
          ),
        )}
      </div>
    </div>
  );
}
