import type { AnchorHTMLAttributes, Ref } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./SkipLink.css";

export interface SkipLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Destino do salto. Padrão `#conteudo` (o id do `<main>` nos blocos e no template). */
  href?: string;
}

/**
 * Link "Pular para o conteúdo": invisível até receber foco do teclado, quando aparece
 * como selo fixo no canto (WCAG 2.4.1 Bypass Blocks). O salto vai para o elemento com
 * esse id; dê `tabIndex={-1}` a ele para o foco acompanhar o salto.
 */
export function SkipLink({
  href = "#conteudo",
  children,
  className,
  ref,
  ...rest
}: SkipLinkProps & { ref?: Ref<HTMLAnchorElement> }) {
  const { messages } = useSonido();
  return (
    <a data-slot="skip-link" ref={ref} className={cx("sn-skip-link", className)} href={href} {...rest}>
      {children ?? messages.skipToContent}
    </a>
  );
}
