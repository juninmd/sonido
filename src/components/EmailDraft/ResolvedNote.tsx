import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";

export function ResolvedNote({
  state,
  email,
  onUndo,
}: {
  state: "sent" | "discarded";
  email: string;
  onUndo: () => void;
}) {
  const { messages } = useSonido();
  return (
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
        className={state === "sent" ? "sn-emaildraft__ok" : "sn-emaildraft__dim"}
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span className="sn-emaildraft__resolvedtext">
        {state === "sent" ? messages.sentTo(email) : messages.discardedDraft}
      </span>
      <Button type="button" variant="ghost" size="sm" onClick={() => onUndo()}>
        {messages.undo}
      </Button>
    </div>
  );
}
