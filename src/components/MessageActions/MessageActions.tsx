import { useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "./MessageActions.css";
import { Icon } from "./Icon";
import { ReasonsPanel, SpeakButton, VersionNav } from "./MessageActionsParts";

export type MessageActionKey = "copy" | "regenerate" | "feedback" | "speak";
export type MessageFeedback = "up" | "down" | null;

export interface MessageActionsProps {
  /** Texto da mensagem: vai para a área de transferência e calibra a leitura em voz alta. */
  text?: string;
  /** Quais ações mostrar e em que ordem. */
  actions?: MessageActionKey[];
  /** Todas as versões, ou só quantas são. Com duas ou mais, aparece o alternador ‹ 2 / 3 ›. */
  versions?: number | string[];
  /** Versão atual (0-based), controlada. */
  version?: number;
  /** Versão inicial quando não controlada. Padrão: a última. */
  defaultVersion?: number;
  onVersionChange?: (index: number) => void;
  /** Chamado depois de copiar, com o texto. */
  onCopy?: (text?: string) => void;
  /** Chamado ao gerar de novo. Adicione uma versão a `versions` e o alternador mostra a nova. */
  onRegenerate?: () => void;
  /** Mantém o ícone girando enquanto a nova versão é escrita. */
  regenerating?: boolean;
  /** Chamado com o voto na hora, `null` ao tirar, e de novo com o motivo quando o retorno é enviado. */
  onFeedback?: (kind: MessageFeedback, reason?: string) => void;
  /** Motivos rápidos do retorno negativo. A última opção abre o campo de texto livre. */
  reasons?: string[];
  /** Chamado quando a leitura começa (`true`) e para (`false`). */
  onSpeak?: (playing: boolean) => void;
  /** Leitura controlada; ligue ao seu tocador. Sem ele, a barra toca pelo tempo do texto. */
  speaking?: boolean;
  /** Duração da leitura não controlada, em ms. */
  speakDuration?: number;
  /** Apagado até a mensagem (ancestral `[data-sn-message]`) ou a barra receberem foco ou hover. Padrão `true`. */
  quiet?: boolean;
  /** Nome acessível da barra. */
  label?: string;
  className?: string;
}

/** Barra silenciosa sob a resposta do assistente: copiar, gerar de novo, avaliar, ouvir e trocar de versão. */
export function MessageActions({
  text = "",
  actions = ["copy", "regenerate", "feedback", "speak"],
  versions = 1,
  version: versionProp,
  defaultVersion,
  onVersionChange,
  onCopy,
  onRegenerate,
  regenerating = false,
  onFeedback,
  reasons: reasonsProp,
  onSpeak,
  speaking: speakingProp,
  speakDuration,
  quiet = true,
  label: labelProp,
  className,
}: MessageActionsProps) {
  const { messages } = useSonido();
  const reasons = reasonsProp ?? messages.feedbackReasons;
  const count = Array.isArray(versions) ? versions.length : versions;
  const [innerVersion, setInnerVersion] = useState(() => defaultVersion ?? Math.max(0, count - 1));
  const version = Math.min(Math.max(0, versionProp ?? innerVersion), Math.max(0, count - 1));

  const { state: copyState, copy } = useCopy();
  const [vote, setVote] = useState<MessageFeedback>(null);
  const [reasonsOpen, setReasonsOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [otherText, setOtherText] = useState("");
  const [speakingInner, setSpeakingInner] = useState(false);
  const speaking = speakingProp ?? speakingInner;
  const [announce, setAnnounce] = useState("");
  const speakTimer = useRef<number | undefined>(undefined);
  const downRef = useRef<HTMLButtonElement>(null);
  const prevVersion = useRef(version);

  const stopSpeaking = () => {
    window.clearTimeout(speakTimer.current);
    if (speakingProp === undefined) setSpeakingInner(false);
    onSpeak?.(false);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: só a troca de versão recomeça voto e leitura; o resto é leitura do render corrente
  useEffect(() => {
    if (prevVersion.current === version) return;
    prevVersion.current = version;
    setVote(null);
    setReasonsOpen(false);
    setSelectedReason(null);
    setOtherText("");
    if (speaking) stopSpeaking();
    if (count > 1) setAnnounce(messages.versionOf(version + 1, count));
  }, [version]);

  useEffect(
    () => () => {
      window.clearTimeout(speakTimer.current);
    },
    [],
  );

  const goVersion = (index: number) => {
    const next = Math.min(Math.max(0, index), Math.max(0, count - 1));
    if (next === version) return;
    if (versionProp === undefined) setInnerVersion(next);
    onVersionChange?.(next);
  };

  const pressUp = () => {
    const next = vote === "up" ? null : "up";
    setVote(next);
    if (next) setReasonsOpen(false);
    onFeedback?.(next);
  };

  const pressDown = () => {
    if (vote === "down") {
      setVote(null);
      setReasonsOpen(false);
      onFeedback?.(null);
    } else {
      setVote("down");
      setReasonsOpen(true);
      onFeedback?.("down");
    }
  };

  const sendFeedback = () => {
    const isLast = selectedReason !== null && selectedReason === reasons[reasons.length - 1];
    const reason = isLast ? otherText.trim() || selectedReason || undefined : (selectedReason ?? undefined);
    onFeedback?.("down", reason);
    setReasonsOpen(false);
    setAnnounce(messages.feedbackThanks);
  };

  const toggleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      return;
    }
    if (speakingProp === undefined) {
      setSpeakingInner(true);
      const ms = speakDuration ?? Math.min(12000, Math.max(2600, text.length * 55));
      speakTimer.current = window.setTimeout(() => {
        setSpeakingInner(false);
        onSpeak?.(false);
      }, ms);
    }
    onSpeak?.(true);
    setAnnounce(messages.readingAloud);
  };

  const copied = copyState === "copied";
  const showOther = reasonsOpen && selectedReason !== null && selectedReason === reasons[reasons.length - 1];

  const btn = (key: MessageActionKey) => {
    if (key === "copy") {
      return (
        <button
          key="copy"
          type="button"
          className="sn-messageactions__btn"
          aria-label={copied ? messages.copied : messages.copy}
          onClick={async () => {
            const ok = await copy(text);
            if (ok) {
              onCopy?.(text);
              setAnnounce(messages.copied);
            } else {
              setAnnounce(messages.copyFailed);
            }
          }}
        >
          {copied ? (
            <Icon d="M20 6 9 17l-5-5" />
          ) : (
            <Icon>
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </Icon>
          )}
        </button>
      );
    }
    if (key === "regenerate") {
      return (
        <span key="regenerate" className="sn-messageactions__regen">
          <button
            type="button"
            className="sn-messageactions__btn"
            aria-label={messages.regenerate}
            disabled={regenerating}
            aria-busy={regenerating || undefined}
            onClick={() => onRegenerate?.()}
          >
            <span className={cx("sn-messageactions__spin", regenerating && "sn-messageactions__spin--on")} aria-hidden>
              <Icon>
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </Icon>
            </span>
          </button>
          {count > 1 && <VersionNav version={version} count={count} onGo={goVersion} />}
        </span>
      );
    }
    if (key === "feedback") {
      return (
        <span key="feedback" className="sn-messageactions__thumbs">
          <button
            type="button"
            className={cx("sn-messageactions__btn", vote === "up" && "sn-messageactions__btn--active")}
            aria-label={messages.feedbackGood}
            aria-pressed={vote === "up"}
            onClick={pressUp}
          >
            <Icon>
              <path d="M7 10v12" />
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
            </Icon>
          </button>
          <button
            type="button"
            ref={downRef}
            className={cx("sn-messageactions__btn", vote === "down" && "sn-messageactions__btn--active")}
            aria-label={messages.feedbackBad}
            aria-pressed={vote === "down"}
            aria-expanded={reasonsOpen || undefined}
            onClick={pressDown}
          >
            <Icon>
              <path d="M17 14V2" />
              <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
            </Icon>
          </button>
        </span>
      );
    }
    return <SpeakButton key="speak" speaking={speaking} onToggle={toggleSpeak} />;
  };

  return (
    <div data-slot="message-actions" className={className}>
      <div
        role="group"
        aria-label={labelProp ?? messages.messageActions}
        className={cx("sn-messageactions", quiet && "sn-messageactions--quiet")}
      >
        {actions.filter((a, i, arr) => arr.indexOf(a) === i).map(btn)}
      </div>
      {reasonsOpen && (
        <ReasonsPanel
          reasons={reasons}
          selected={selectedReason}
          onSelect={setSelectedReason}
          other={otherText}
          onOtherChange={setOtherText}
          showOther={showOther}
          onSend={sendFeedback}
          onClose={() => {
            setReasonsOpen(false);
            downRef.current?.focus();
          }}
        />
      )}
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </div>
  );
}
