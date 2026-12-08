import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { Icon } from "./Icon";

export function VersionNav({
  version,
  count,
  onGo,
}: {
  version: number;
  count: number;
  onGo: (index: number) => void;
}) {
  const { messages } = useSonido();
  return (
    <span className="sn-messageactions__versions">
      <button
        type="button"
        className="sn-messageactions__btn sn-messageactions__btn--nav"
        aria-label={messages.previousVersion}
        disabled={version === 0}
        onClick={() => onGo(version - 1)}
      >
        <Icon d="m15 18-6-6 6-6" />
      </button>
      <span className="sn-messageactions__count">
        {version + 1} / {count}
      </span>
      <button
        type="button"
        className="sn-messageactions__btn sn-messageactions__btn--nav"
        aria-label={messages.nextVersion}
        disabled={version >= count - 1}
        onClick={() => onGo(version + 1)}
      >
        <Icon d="m9 18 6-6-6-6" />
      </button>
    </span>
  );
}

interface ReasonsPanelProps {
  reasons: string[];
  selected: string | null;
  onSelect: (update: (cur: string | null) => string | null) => void;
  other: string;
  onOtherChange: (value: string) => void;
  showOther: boolean;
  onSend: () => void;
  onClose: () => void;
}

export function ReasonsPanel({
  reasons,
  selected,
  onSelect,
  other,
  onOtherChange,
  showOther,
  onSend,
  onClose,
}: ReasonsPanelProps) {
  const { messages } = useSonido();
  return (
    <div
      className="sn-messageactions__reasons"
      role="group"
      aria-label={messages.feedbackBad}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      }}
    >
      <div className="sn-messageactions__reasonlist">
        {reasons.map((reason) => (
          <button
            key={reason}
            type="button"
            className={cx("sn-messageactions__reason", selected === reason && "sn-messageactions__reason--active")}
            aria-pressed={selected === reason}
            onClick={() => onSelect((cur) => (cur === reason ? null : reason))}
          >
            {reason}
          </button>
        ))}
      </div>
      {showOther && (
        <div className="sn-messageactions__otherrow">
          <input
            type="text"
            className="sn-messageactions__other"
            value={other}
            placeholder={messages.feedbackPlaceholder}
            aria-label={messages.feedbackOther}
            onChange={(e) => onOtherChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onSend();
              }
            }}
          />
          <Button type="button" size="sm" onClick={onSend}>
            {messages.send}
          </Button>
        </div>
      )}
      {!showOther && (
        <div className="sn-messageactions__otherrow">
          <Button type="button" size="sm" onClick={onSend}>
            {messages.send}
          </Button>
        </div>
      )}
    </div>
  );
}

export function SpeakButton({ speaking, onToggle }: { speaking: boolean; onToggle: () => void }) {
  const { messages } = useSonido();
  return (
    <button
      type="button"
      className={cx("sn-messageactions__btn", speaking && "sn-messageactions__btn--active")}
      aria-label={speaking ? messages.stopReading : messages.readAloud}
      aria-pressed={speaking}
      onClick={onToggle}
    >
      {speaking ? (
        <span className="sn-messageactions__eq" aria-hidden>
          <i />
          <i />
          <i />
        </span>
      ) : (
        <Icon>
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </Icon>
      )}
    </button>
  );
}
