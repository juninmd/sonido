import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { PAPERCLIP } from "./email-icons";

interface AttachmentRowProps {
  name: string;
  removed: boolean;
  onRemove: () => void;
  onRestore: () => void;
}

export function AttachmentRow({ name, removed, onRemove, onRestore }: AttachmentRowProps) {
  const { messages } = useSonido();
  if (!removed)
    return (
      <p className="sn-emaildraft__attach">
        <span className="sn-emaildraft__attachicon" aria-hidden>
          {PAPERCLIP}
        </span>
        <span className="sn-emaildraft__filename">{name}</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={messages.removeAttachment(name)}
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
          onClick={() => onRemove()}
        />
      </p>
    );
  return (
    <p className="sn-emaildraft__attach">
      <Button type="button" variant="ghost" size="sm" iconStart={PAPERCLIP} onClick={() => onRestore()}>
        {messages.attachAgain}
      </Button>
    </p>
  );
}
