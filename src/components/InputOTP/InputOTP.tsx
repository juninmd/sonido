import {
  type ChangeEvent,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useCaret } from "../../utils/useCaret";
import "./InputOTP.css";

interface OtpContext {
  value: string;
  maxLength: number;
  /** Slot com o cursor, ou -1 sem foco. */
  active: number;
  disabled?: boolean;
  focusAt: (index: number) => void;
}

const OtpCtx = createContext<OtpContext | null>(null);

function useOtp(part: string): OtpContext {
  const ctx = useContext(OtpCtx);
  if (!ctx) throw new Error(`${part} precisa estar dentro de InputOTP`);
  return ctx;
}

export interface InputOTPProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Código digitado até aqui. Controlado. */
  value: string;
  onChange: (value: string) => void;
  /** Quantidade de dígitos. Padrão 6. */
  maxLength?: number;
  /** Caracteres aceitos, um a um. Padrão: dígitos de 0 a 9. Colar texto filtra o que não casa. */
  pattern?: RegExp;
  /** Teclado do celular. Padrão: `numeric` com o `pattern` padrão, `text` com um `pattern` próprio. */
  inputMode?: "numeric" | "text";
  /** Chamado quando o código chega ao tamanho máximo. */
  onComplete?: (value: string) => void;
  disabled?: boolean;
  /** Id do campo de entrada escondido, para `<Label htmlFor>`. */
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  children: ReactNode;
}

const DIGIT = /[0-9]/;

/**
 * Código de uso único (OTP) em caixinhas. Um campo de texto escondido cuida do teclado: colar, setas,
 * backspace e `autocomplete="one-time-code"` funcionam como num campo comum.
 */
function InputOTPRoot({
  value,
  onChange,
  maxLength = 6,
  pattern = DIGIT,
  inputMode,
  onComplete,
  disabled,
  id,
  name,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  className,
  children,
  ...rest
}: InputOTPProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const holdCaret = useCaret();
  const [caret, setCaret] = useState(0);
  const [focused, setFocused] = useState(false);

  const syncCaret = () => setCaret(inputRef.current?.selectionStart ?? 0);
  // Testa um caractere por vez: sem `g`/`y`, o `lastIndex` não pula o caractere seguinte.
  const one = useMemo(() => new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "")), [pattern]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const cursor = e.target.selectionStart ?? raw.length;
    const keep = (s: string) => [...s].filter((c) => one.test(c)).join("");
    const next = keep(raw).slice(0, maxLength);
    const at = Math.min(keep(raw.slice(0, cursor)).length, next.length);
    holdCaret(e.target, at);
    setCaret(at);
    if (next !== value) {
      onChange(next);
      if (next.length === maxLength) onComplete?.(next);
    }
  };

  const focusAt = (index: number) => {
    const input = inputRef.current;
    if (!input || disabled) return;
    input.focus();
    const at = Math.min(index, value.length, maxLength - 1);
    input.setSelectionRange(at, at);
    setCaret(at);
  };

  const shown = value.slice(0, maxLength);
  const active = focused ? Math.min(caret, maxLength - 1) : -1;

  return (
    <OtpCtx.Provider value={{ value: shown, maxLength, active, disabled, focusAt }}>
      <div
        data-slot="input-otp"
        data-disabled={disabled ? "" : undefined}
        className={cx("sn-input-otp", className)}
        {...rest}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="text"
          inputMode={inputMode ?? (pattern === DIGIT ? "numeric" : "text")}
          autoComplete="one-time-code"
          className="sn-input-otp__input"
          value={shown}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          onChange={handleChange}
          onSelect={syncCaret}
          onKeyUp={syncCaret}
          onClick={syncCaret}
          onFocus={() => {
            setFocused(true);
            syncCaret();
          }}
          onBlur={() => setFocused(false)}
        />
        {children}
      </div>
    </OtpCtx.Provider>
  );
}

export interface InputOTPGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Sequência de caixinhas visualmente unida. */
export function InputOTPGroup({ className, ...rest }: InputOTPGroupProps) {
  return <div data-slot="input-otp-group" className={cx("sn-input-otp__group", className)} {...rest} />;
}

export interface InputOTPSlotProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Posição da caixinha, de 0 até `maxLength - 1`. */
  index: number;
}

/** Uma caixinha do código. Mostra o dígito na posição `index`; clicar nela move o cursor até ali. */
export function InputOTPSlot({ index, className, ...rest }: InputOTPSlotProps) {
  const ctx = useOtp("InputOTPSlot");
  const char = ctx.value[index] ?? "";
  const isActive = ctx.active === index;
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a caixinha é só alvo de clique; o teclado vai pelo campo escondido
    <div
      data-slot="input-otp-slot"
      data-active={isActive ? "" : undefined}
      data-filled={char ? "" : undefined}
      aria-hidden="true"
      className={cx("sn-input-otp__slot", className)}
      onMouseDown={(e) => {
        e.preventDefault();
        ctx.focusAt(index);
      }}
      {...rest}
    >
      {char}
    </div>
  );
}

export type InputOTPSeparatorProps = HTMLAttributes<HTMLDivElement>;

/** Traço entre grupos de caixinhas, ex.: 123-456. */
export function InputOTPSeparator({ className, ...rest }: InputOTPSeparatorProps) {
  return (
    <div data-slot="input-otp-separator" role="separator" className={cx("sn-input-otp__sep", className)} {...rest}>
      -
    </div>
  );
}

/**
 * Código OTP montado em partes: `InputOTP.Group`, `InputOTP.Slot` e `InputOTP.Separator`
 * (também exportadas como `InputOTPGroup`, `InputOTPSlot` e `InputOTPSeparator`).
 */
export const InputOTP = /* @__PURE__ */ Object.assign(InputOTPRoot, {
  Group: InputOTPGroup,
  Slot: InputOTPSlot,
  Separator: InputOTPSeparator,
});
