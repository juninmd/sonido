import { cx } from "../../utils/cx";
import { Badge, type BadgeTone } from "../Badge";
import { useSonido } from "../SonidoProvider";
import "./LevelBadge.css";

export interface LevelBadgeProps {
  /** Nível curto, como `A1`, `B2` ou `Lv. 12`. */
  level: string;
  /** Explicação do nível; vira o `title` nativo do selo. */
  description?: string;
  tone?: BadgeTone;
  className?: string;
}

/**
 * Selo de nível (CefrBadge do pobre-lingo): mostra o rótulo curto e usa o nome acessível para dizer
 * o que ele significa. Cores pelo vocabulário comum de tons.
 */
export function LevelBadge({ level, description, tone = "aqua", className }: LevelBadgeProps) {
  const { messages } = useSonido();
  return (
    <Badge
      tone={tone}
      appearance="solid"
      className={cx("sn-level", className)}
      title={description}
      aria-label={`${messages.level} ${level}${description ? `: ${description}` : ""}`}
    >
      {level}
    </Badge>
  );
}
