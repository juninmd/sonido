import type { KeyboardEvent } from "react";
import { cx } from "../../utils/cx";
import { hueFrom } from "../../utils/hue";
import { useSonido } from "../SonidoProvider";

interface TagChipProps {
  tag: string;
  marked: boolean;
  dup: boolean;
  avatar?: boolean;
  disabled?: boolean;
  buttonRef: (el: HTMLButtonElement | null) => void;
  onRemove: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
}

export function TagChip({ tag, marked, dup, avatar, disabled, buttonRef, onRemove, onKeyDown }: TagChipProps) {
  const { messages } = useSonido();
  return (
    <span className={cx("sn-taginput__chip", marked && "sn-taginput__chip--marked", dup && "sn-taginput__chip--dup")}>
      {avatar && (
        <span
          className="sn-taginput__avatar"
          style={{
            // oklch com luz fixa: todo matiz fica >= 5,8:1 com branco (o hsl antigo caía a 2,2:1 no amarelo).
            backgroundColor: `oklch(48% 0.12 ${hueFrom(tag)})`,
            color: "rgb(255 255 255)",
          }}
          aria-hidden
        >
          {tag.trim().charAt(0).toUpperCase()}
        </span>
      )}
      <span className="sn-taginput__text" title={tag}>
        {tag}
      </span>
      <button
        type="button"
        ref={buttonRef}
        className="sn-taginput__remove"
        tabIndex={-1}
        aria-label={messages.removeTagValue(tag)}
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        onKeyDown={onKeyDown}
      >
        <svg
          viewBox="0 0 24 24"
          width="13"
          height="13"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}
