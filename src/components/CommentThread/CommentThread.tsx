import { type HTMLAttributes, type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { BreathingDots } from "../Thinking";
import "../TextField/TextField.css";
import "./CommentThread.css";

export interface ThreadAuthor {
  name: string;
  /** Substitui o avatar de iniciais. */
  avatar?: ReactNode;
}

export interface ThreadMessageStatus {
  label: string;
  /** Detalhes dobráveis sob a linha de status. */
  details?: ReactNode;
  /** Começa aberto. */
  open?: boolean;
}

export interface ThreadMessage {
  id: string;
  author: ThreadAuthor;
  text: string;
  /** Hora ou idade em texto, ex.: "agora", "há 2 min". */
  createdAt?: string;
  /** Linha de status do assistente (o que ele fez), com detalhes dobráveis. */
  status?: ThreadMessageStatus;
}

export interface CommentThreadProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Mensagens iniciais; as respostas novas ficam no componente. Para trocar de conversa, mude a `key`. */
  messages: ThreadMessage[];
  /** Quem escreve as respostas novas. */
  currentUser: ThreadAuthor;
  /** Assistente, mostrado pensando enquanto a resposta vem. */
  assistant?: ThreadAuthor;
  /** Enviar uma resposta: devolva a mensagem do assistente (ou uma promessa dela), ou nada para só postar. */
  onReply?: (text: string) => ThreadMessage | Promise<ThreadMessage | undefined> | undefined;
  /** Mostra o botão de fechar no cabeçalho. */
  onClose?: () => void;
  /** Título do painel. Padrão: texto interno "Comentário". */
  title?: string;
  placeholder?: string;
}

function withMentions(text: string): ReactNode[] {
  return text.split(/(@[\p{L}\p{N}_]+)/gu).map((part, i) =>
    part.startsWith("@") ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: trecho de texto em posição fixa
      <span key={i} className="sn-commentthread__mention">
        {part}
      </span>
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: trecho de texto em posição fixa
      <span key={i}>{part}</span>
    ),
  );
}

/** Um comentário com respostas: autor, hora, menções destacadas, status dobrável do assistente e respostas novas. */
export function CommentThread({
  messages: messagesProp,
  currentUser,
  assistant,
  onReply,
  onClose,
  title,
  placeholder,
  className,
  ...rest
}: CommentThreadProps) {
  const { messages } = useSonido();
  const [list, setList] = useState<ThreadMessage[]>(messagesProp);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [openDetails, setOpenDetails] = useState<Set<string>>(
    () => new Set(messagesProp.filter((m) => m.status?.open).map((m) => m.id)),
  );
  const [announce, setAnnounce] = useState("");
  const inputId = useId();
  const counter = useRef(0);

  const append = (msg: ThreadMessage) => {
    setList((prev) => [...prev, msg]);
    setAnnounce(`${msg.author.name}: ${msg.text}`);
  };

  const submit = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    setDraft("");
    append({ id: `me-${++counter.current}`, author: currentUser, text });
    if (!onReply) return;
    setSending(true);
    try {
      const reply = await onReply(text);
      if (reply) append(reply);
    } finally {
      setSending(false);
    }
  };

  const onComposerKey = (e: KeyboardEvent<HTMLInputElement>) => {
    // Com teclado de composição (japonês, chinês), o Enter confirma a palavra; ainda não é envio.
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void submit();
    }
  };

  const toggleDetails = (id: string) => {
    setOpenDetails((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      data-slot="comment-thread"
      aria-label={title ?? messages.commentTitle}
      className={cx("sn-commentthread", className)}
      {...rest}
    >
      <header className="sn-commentthread__head">
        <h3 className="sn-commentthread__title">{title ?? messages.commentTitle}</h3>
        {onClose && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label={messages.close}
            iconStart={
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            }
            onClick={onClose}
          />
        )}
      </header>
      <div className="sn-commentthread__list">
        {list.map((msg) => {
          const detailsOpen = openDetails.has(msg.id);
          return (
            <article key={msg.id} className="sn-commentthread__msg">
              <span className="sn-commentthread__avatar">
                {msg.author.avatar ?? <Avatar name={msg.author.name} size={32} />}
              </span>
              <div className="sn-commentthread__main">
                <p className="sn-commentthread__meta">
                  <strong className="sn-commentthread__name">{msg.author.name}</strong>
                  {msg.createdAt && <span className="sn-commentthread__time">{msg.createdAt}</span>}
                </p>
                <p className="sn-commentthread__text">{withMentions(msg.text)}</p>
                {msg.status && (
                  <div className="sn-commentthread__status">
                    <button
                      type="button"
                      className="sn-commentthread__statusbtn"
                      aria-expanded={detailsOpen}
                      onClick={() => toggleDetails(msg.id)}
                    >
                      <span className="sn-commentthread__statuslabel">{msg.status.label}</span>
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
                        className={cx("sn-commentthread__chevron", detailsOpen && "sn-commentthread__chevron--open")}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                    {detailsOpen && msg.status.details && (
                      <div className="sn-commentthread__details">{msg.status.details}</div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
        {sending && assistant && (
          <article className="sn-commentthread__msg" aria-label={messages.thinking}>
            <span className="sn-commentthread__avatar">
              {assistant.avatar ?? <Avatar name={assistant.name} size={32} />}
            </span>
            <div className="sn-commentthread__main">
              <p className="sn-commentthread__meta">
                <strong className="sn-commentthread__name">{assistant.name}</strong>
              </p>
              <BreathingDots />
            </div>
          </article>
        )}
      </div>
      <div className="sn-commentthread__composer">
        <Avatar name={currentUser.name} size={32} />
        <label htmlFor={inputId} className="sn-visually-hidden">
          {messages.replyPlaceholder}
        </label>
        <input
          id={inputId}
          type="text"
          className="sn-field__control sn-commentthread__input"
          placeholder={placeholder ?? messages.replyPlaceholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onComposerKey}
        />
        <Button type="button" size="sm" disabled={!draft.trim() || sending} onClick={() => void submit()}>
          {messages.send}
        </Button>
      </div>
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </section>
  );
}
