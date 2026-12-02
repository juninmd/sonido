import { type HTMLAttributes, useEffect, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./SaveIndicator.css";

export type SaveState = "idle" | "dirty" | "saving" | "saved" | "error";

export interface SaveIndicatorProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  state: SaveState;
  error?: string;
  /** Some sozinho depois de "salvo" (ms). */
  hideAfter?: number;
  labels?: Partial<Record<Exclude<SaveState, "idle">, string>>;
  className?: string;
}

const saveLabels = (messages: ReturnType<typeof useSonido>["messages"]) => ({
  dirty: messages.saveDirty,
  saving: messages.saveSaving,
  saved: messages.saveSaved,
  error: messages.saveError,
});

/** Estado do salvamento automático (SettingsSaveIndicator do mika): ponto, giro, check e erro em pílula viva. */
export function SaveIndicator({ state, error, hideAfter = 3000, labels, className, ...rest }: SaveIndicatorProps) {
  const { messages } = useSonido();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    setHidden(false);
    if (state !== "saved") return;
    const t = setTimeout(() => setHidden(true), hideAfter);
    return () => clearTimeout(t);
  }, [state, hideAfter]);
  if (state === "idle" || hidden)
    return <span data-slot="save-indicator" {...rest} className="sn-visually-hidden" role="status" />;
  const text = { ...saveLabels(messages), ...labels }[state];
  return (
    <span
      data-slot="save-indicator"
      {...rest}
      key={state}
      className={cx("sn-save", className)}
      data-state={state}
      role={state === "error" ? "alert" : "status"}
      title={state === "error" ? error : undefined}
    >
      <i aria-hidden />
      {text}
    </span>
  );
}
