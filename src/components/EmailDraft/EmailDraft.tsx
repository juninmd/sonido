import { type HTMLAttributes, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Kbd } from "../Kbd";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./EmailDraft.css";

export interface DraftContact {
  name: string;
  email: string;
}

export interface DraftTone {
  id: string;
  label: string;
  body: (contact: DraftContact) => string;
}

export interface SentEmail {
  to: DraftContact;
  body: string;
  attachment: string | null;
}

export interface EmailDraftProps extends HTMLAttributes<HTMLElement> {
  /** Referência do registro (ex.: "ASSIN-1182"). */
  reference?: string;
  /** Conta ou empresa sob a referência. */
  account?: string;
  /** Valor à direita, ex.: "R$ 8.900". */
  amount?: string;
  /** Chip de estado ao lado da referência. */
  status?: string;
  /** Quem escreveu o rascunho, no rodapé. */
  agent?: string;
  /** Para quem o e-mail pode ir; o primeiro vem selecionado. */
  contacts: DraftContact[];
  /** Variantes de tom do texto; a primeira vem selecionada. */
  tones?: DraftTone[];
  /** Texto inicial quando não há tons. */
  initialBody?: string;
  /** Nome do anexo; dá para remover e anexar de novo. */
  attachment?: string | null;
  /** Link acrescentado ao fim do texto. */
  link?: { label: string; href: string };
  onSend?: (email: SentEmail) => void;
  onDiscard?: () => void;
}

const SEND_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);
const PAPERCLIP = (
  <svg
    viewBox="0 0 24 24"
    width="15"
    height="15"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

/** Rascunho de e-mail escrito pelo agente, para revisar: destinatário, tom, edição inline, anexo e enviar ou descartar com desfazer. */
export function EmailDraft({
  reference,
  account,
  amount,
  status,
  agent,
  contacts,
  tones = [],
  initialBody = "",
  attachment = null,
  link,
  onSend,
  onDiscard,
  className,
  ...rest
}: EmailDraftProps) {
  const { messages } = useSonido();
  const [contactIdx, setContactIdx] = useState(0);
  const [toneId, setToneId] = useState<string | null>(tones[0]?.id ?? null);
  const contact = contacts[Math.min(contactIdx, Math.max(0, contacts.length - 1))];
  const [body, setBody] = useState(() => {
    const firstTone = tones[0];
    const first = contacts[0];
    return firstTone && first ? firstTone.body(first) : initialBody;
  });
  const [editing, setEditing] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [resolved, setResolved] = useState<"sent" | "discarded" | null>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const bodyId = useId();

  useEffect(() => {
    if (editing) editorRef.current?.focus();
  }, [editing]);
  const currentAttachment = removed ? null : attachment;

  const regenerate = (nextContact: DraftContact, nextToneId: string | null) => {
    const tone = tones.find((t) => t.id === nextToneId);
    if (tone) setBody(tone.body(nextContact));
  };

  const send = () => {
    if (!contact) return;
    setResolved("sent");
    onSend?.({ to: contact, body, attachment: currentAttachment });
  };

  const discard = () => {
    setResolved("discarded");
    onDiscard?.();
  };

  const onBodyKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      send();
    }
    if (e.key === "Escape") setEditing(false);
  };

  if (!contact) return null;

  return (
    <section data-slot="email-draft" aria-label={reference} className={cx("sn-emaildraft", className)} {...rest}>
      {resolved ? (
        <div className="sn-emaildraft__resolved" role="status">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className={resolved === "sent" ? "sn-emaildraft__ok" : "sn-emaildraft__dim"}
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span className="sn-emaildraft__resolvedtext">
            {resolved === "sent" ? messages.sentTo(contact.email) : messages.discardedDraft}
          </span>
          <Button type="button" variant="ghost" size="sm" onClick={() => setResolved(null)}>
            {messages.undo}
          </Button>
        </div>
      ) : (
        <>
          <header className="sn-emaildraft__head">
            <span className="sn-emaildraft__ref">
              {reference && <strong className="sn-emaildraft__reference">{reference}</strong>}
              {status && <Badge tone="warning">{status}</Badge>}
            </span>
            {amount && <span className="sn-emaildraft__amount">{amount}</span>}
          </header>
          {account && <p className="sn-emaildraft__account">{account}</p>}

          <div className="sn-emaildraft__to">
            <span className="sn-emaildraft__tolabel">{messages.toLabel}</span>
            <Popover
              label={messages.toLabel}
              trigger={(p) => (
                <button type="button" {...p} className="sn-emaildraft__recipient">
                  <Avatar name={contact.name} size={24} />
                  <span className="sn-emaildraft__rname">{contact.name}</span>
                  <span className="sn-emaildraft__remail">{contact.email}</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              )}
            >
              {(close) => (
                <div role="listbox" aria-label={messages.toLabel} className="sn-emaildraft__menu">
                  {contacts.map((c, i) => (
                    <button
                      key={c.email}
                      type="button"
                      role="option"
                      aria-selected={i === contactIdx}
                      className={cx("sn-emaildraft__option", i === contactIdx && "sn-emaildraft__option--current")}
                      onClick={() => {
                        setContactIdx(i);
                        regenerate(c, toneId);
                        close();
                      }}
                    >
                      <Avatar name={c.name} size={24} />
                      <span className="sn-emaildraft__rname">{c.name}</span>
                      <span className="sn-emaildraft__remail">{c.email}</span>
                    </button>
                  ))}
                </div>
              )}
            </Popover>
          </div>

          {tones.length > 1 && (
            <div className="sn-emaildraft__tones" role="group" aria-label={messages.edit}>
              {tones.map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  className={cx("sn-emaildraft__tone", toneId === tone.id && "sn-emaildraft__tone--active")}
                  aria-pressed={toneId === tone.id}
                  onClick={() => {
                    setToneId(tone.id);
                    regenerate(contact, tone.id);
                  }}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          )}

          <div className="sn-emaildraft__bodywrap">
            {editing ? (
              <>
                <label htmlFor={bodyId} className="sn-visually-hidden">
                  {messages.edit}
                </label>
                <textarea
                  ref={editorRef}
                  id={bodyId}
                  className="sn-field__control sn-emaildraft__editor"
                  rows={5}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  onKeyDown={onBodyKey}
                />
              </>
            ) : (
              <>
                <p className="sn-emaildraft__body" onDoubleClick={() => setEditing(true)}>
                  {body}
                </p>
                {link && (
                  <p className="sn-emaildraft__linkrow">
                    <a href={link.href} className="sn-emaildraft__link">
                      {link.label}
                    </a>
                  </p>
                )}
              </>
            )}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="sn-emaildraft__editbtn"
              aria-label={messages.edit}
              iconStart={
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                </svg>
              }
              onClick={() => setEditing((v) => !v)}
            />
          </div>

          {attachment && !removed && (
            <p className="sn-emaildraft__attach">
              <span className="sn-emaildraft__attachicon" aria-hidden>
                {PAPERCLIP}
              </span>
              <span className="sn-emaildraft__filename">{attachment}</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={messages.removeAttachment(attachment)}
                iconStart={
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                }
                onClick={() => setRemoved(true)}
              />
            </p>
          )}
          {attachment && removed && (
            <p className="sn-emaildraft__attach">
              <Button type="button" variant="ghost" size="sm" iconStart={PAPERCLIP} onClick={() => setRemoved(false)}>
                {messages.attachAgain}
              </Button>
            </p>
          )}

          <footer className="sn-emaildraft__foot">
            <span className="sn-emaildraft__by">{agent ? messages.writtenBy(agent) : ""}</span>
            <span className="sn-emaildraft__actions">
              <span className="sn-emaildraft__hint" aria-hidden>
                <Kbd>Ctrl</Kbd>
                <Kbd>Enter</Kbd>
              </span>
              <Button type="button" variant="ghost" size="sm" onClick={discard}>
                {messages.discard}
              </Button>
              <Button type="button" size="sm" iconStart={SEND_ICON} onClick={send}>
                {messages.send}
              </Button>
            </span>
          </footer>
        </>
      )}
    </section>
  );
}
