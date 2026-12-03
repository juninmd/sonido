import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  cloneElement,
  forwardRef,
  isValidElement,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import { Spinner } from "../Spinner";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "link";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon";
export type ButtonAppearance = "solid" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual. `primary` usa o gradiente da marca com brilho no hover. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** `solid` (padrão) preenche o botão; `outline` deixa só a borda e o texto na cor do tom (vibe-code). */
  appearance?: ButtonAppearance;
  /** Sombra tátil que "afunda" no clique (pobre-lingo). */
  press?: boolean;
  /** Mostra spinner, desabilita e marca `aria-busy`. */
  loading?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Vira um link `<a>` com o mesmo visual. Com `disabled` ou `loading`, perde o `href` e ganha `aria-disabled`. */
  href?: string;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  rel?: string;
  download?: AnchorHTMLAttributes<HTMLAnchorElement>["download"];
  /**
   * Passa o visual e o comportamento para o único filho em vez de renderizar o próprio botão.
   * Ex.: `<Button asChild><Link href="/docs">Docs</Link></Button>` vira um link do Next com cara de botão.
   */
  asChild?: boolean;
}

/** Botão base do Sonido. Para ícone sozinho, use `size="icon"` e `aria-label`. */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    appearance = "solid",
    press = false,
    loading = false,
    iconStart,
    iconEnd,
    className,
    children,
    disabled,
    type = "button",
    href,
    target,
    rel,
    download,
    asChild = false,
    ...rest
  },
  ref,
) {
  const classes = cx(
    "sn-button",
    `sn-button--${variant}`,
    `sn-button--${size}`,
    appearance === "outline" && "sn-button--outline",
    press && "sn-button--press",
    className,
  );
  const content = (
    <>
      {loading ? <Spinner size={16} className={iconStart ? undefined : "sn-button__spinner--solo"} /> : iconStart}
      {children != null && <span className="sn-button__label">{children}</span>}
      {iconEnd}
    </>
  );
  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ children?: ReactNode }>;
    const { type: _type, ...slotRest } = { type, ...rest };
    const inert = disabled || loading;
    if (inert) delete (slotRest as { onClick?: unknown }).onClick;
    return (
      <Slot
        data-slot="button"
        ref={ref as Ref<HTMLElement>}
        className={classes}
        aria-busy={loading || undefined}
        aria-disabled={inert || undefined}
        {...(slotRest as object)}
      >
        {cloneElement(
          child,
          undefined,
          <>
            {loading ? <Spinner size={16} className={iconStart ? undefined : "sn-button__spinner--solo"} /> : iconStart}
            {child.props.children != null && <span className="sn-button__label">{child.props.children}</span>}
            {iconEnd}
          </>,
        )}
      </Slot>
    );
  }
  if (href != null) {
    const inert = disabled || loading;
    return (
      <a
        data-slot="button"
        ref={ref as Ref<HTMLAnchorElement>}
        className={classes}
        aria-busy={loading || undefined}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        // Sem href o link não navega nem recebe foco, como um botão desabilitado.
        href={inert ? undefined : href}
        role={inert ? "link" : undefined}
        aria-disabled={inert || undefined}
        target={target}
        rel={rel}
        download={download}
        onClick={inert ? undefined : (rest.onClick as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"])}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      data-slot="button"
      type={type}
      ref={ref as Ref<HTMLButtonElement>}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
});
