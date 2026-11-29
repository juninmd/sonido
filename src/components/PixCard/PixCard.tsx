import { type ReactNode, useState } from "react";
import { formatBrl } from "../../utils/br";
import { cx } from "../../utils/cx";
import { type PixPayloadOptions, pixPayload } from "../../utils/pix";
import { useSonido } from "../SonidoProvider";
import "./PixCard.css";

export interface PixCardProps extends Omit<PixPayloadOptions, "key"> {
  /** Chave Pix (e-mail, telefone, CPF/CNPJ ou aleatória). `key` é reservado pelo React. */
  pixKey: string;
  /** Título do card. Padrão: "Pague com Pix" no idioma do provider. */
  title?: string;
  /** Slot para o QR code: passe uma imagem ou SVG gerado a partir de `payload`. */
  qr?: (payload: string) => ReactNode;
  /** Chamado depois de copiar o código. */
  onCopy?: (payload: string) => void;
  className?: string;
}

/** Card de cobrança Pix: valor, recebedor e o "copia e cola" (BR Code com CRC) com botão de copiar. */
export function PixCard({ title: titleProp, qr, onCopy, className, pixKey, ...rest }: PixCardProps) {
  const pix = { ...rest, key: pixKey };
  const { messages, locale } = useSonido();
  const title = titleProp ?? messages.pixTitle;
  const payload = pixPayload(pix);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(payload);
    } catch {
      // Sem permissão de área de transferência: o código continua selecionável na tela.
    }
    setCopied(true);
    onCopy?.(payload);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section className={cx("sn-pix", className)} aria-label={title}>
      <header className="sn-pix__head">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden className="sn-pix__logo">
          <path
            d="M12 2.5 21.5 12 12 21.5 2.5 12Zm0 4.2L6.7 12l5.3 5.3 5.3-5.3Z"
            fill="currentColor"
            fillRule="evenodd"
          />
        </svg>
        <h3 className="sn-pix__title">{title}</h3>
      </header>
      {pix.amount ? <p className="sn-pix__amount">{formatBrl(pix.amount, locale)}</p> : null}
      <dl className="sn-pix__info">
        <div>
          <dt>{messages.pixTo}</dt>
          <dd>{pix.name}</dd>
        </div>
        <div>
          <dt>{messages.pixKey}</dt>
          <dd>{pix.key}</dd>
        </div>
      </dl>
      {qr && <div className="sn-pix__qr">{qr(payload)}</div>}
      <div className="sn-pix__code">
        <code>{payload}</code>
        <button type="button" className="sn-pix__copy" onClick={copy} aria-live="polite">
          {copied ? messages.copied : messages.copy}
        </button>
      </div>
    </section>
  );
}
