import { type InputHTMLAttributes, type ReactNode, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./PasswordField.css";

export interface PasswordRule {
  label: string;
  test: (password: string) => boolean;
}

export interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: ReactNode;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Mostra o medidor de força e a lista do que falta. Use em cadastro e troca de senha, não no login. */
  strength?: boolean;
  /** Regras próprias no lugar das quatro padrão. */
  rules?: PasswordRule[];
}

/** Senha com botão de mostrar e, no cadastro, medidor de força com os requisitos marcados ao digitar. */
export function PasswordField({
  label,
  hint,
  error,
  strength = false,
  rules: rulesProp,
  className,
  id: idProp,
  value,
  defaultValue,
  onChange,
  disabled,
  "aria-describedby": describedByProp,
  autoComplete = strength ? "new-password" : "current-password",
  ...rest
}: PasswordFieldProps) {
  const { messages } = useSonido();
  const auto = useId();
  const id = idProp ?? auto;
  const [visible, setVisible] = useState(false);
  const [inner, setInner] = useState(String(defaultValue ?? ""));
  const text = value === undefined ? inner : String(value);
  const rules = rulesProp ?? [
    { label: messages.ruleLength, test: (p: string) => p.length >= 8 },
    { label: messages.ruleCase, test: (p: string) => /\p{Ll}/u.test(p) && /\p{Lu}/u.test(p) },
    { label: messages.ruleNumber, test: (p: string) => /\d/.test(p) },
    { label: messages.ruleSymbol, test: (p: string) => /[^\p{L}\d\s]/u.test(p) },
  ];
  const met = rules.filter((r) => r.test(text));
  // Quatro degraus, qualquer que seja o número de regras.
  const level = !text || !rules.length ? 0 : Math.max(1, Math.floor((met.length / rules.length) * 4));
  const describedBy =
    [describedByProp, error || hint ? `${id}-msg` : null, strength ? `${id}-strength` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div data-slot="password-field" className={cx("sn-field", "sn-password", error && "sn-field--error", className)}>
      <label htmlFor={id} className="sn-field__label">
        {label}
      </label>
      <div className="sn-password__box">
        <input
          {...rest}
          id={id}
          type={visible ? "text" : "password"}
          className="sn-field__control sn-password__control"
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          disabled={disabled}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(e) => {
            setInner(e.target.value);
            onChange?.(e);
          }}
        />
        <button
          type="button"
          className="sn-password__toggle"
          aria-label={messages.showPassword}
          aria-pressed={visible}
          aria-controls={id}
          disabled={disabled}
          onClick={() => setVisible((v) => !v)}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
            <circle cx="12" cy="12" r="3" />
            {visible && <path d="M4 4l16 16" />}
          </svg>
        </button>
      </div>
      {(error || hint) && (
        <p id={`${id}-msg`} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
      {strength && (
        <div className="sn-password__strength">
          <div className={cx("sn-password__meter", `sn-password__meter--${level}`)} aria-hidden="true">
            {[1, 2, 3, 4].map((step) => (
              <span key={step} className={cx(step <= level && "sn-password__step--on")} />
            ))}
          </div>
          <p id={`${id}-strength`} className="sn-password__level" role="status">
            {messages.passwordStrength(level)}
          </p>
          <ul className="sn-password__rules">
            {rules.map((rule) => {
              const ok = rule.test(text);
              return (
                <li key={rule.label} className={cx(ok && "sn-password__rule--ok")}>
                  <span aria-hidden="true">{ok ? "✓" : "○"}</span> {rule.label}
                  <span className="sn-visually-hidden">: {ok ? messages.ruleMet : messages.ruleMissing}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
