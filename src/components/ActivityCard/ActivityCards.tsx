import type { ReactNode } from "react";
import { Avatar } from "../Avatar";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { ActivityCard } from "./ActivityCard";
import { ActivityIcons as I, type Maneuver } from "./icons";

/* ---------- Chamada ---------- */

export interface CallCardProps {
  name: string;
  /** Origem da chamada (ex.: "Celular", "Vídeo"). */
  subtitle?: ReactNode;
  avatar?: string;
  /** `incoming` = recusar e atender; `joined` = alguém entrou na chamada. */
  variant?: "incoming" | "joined";
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
}

/** Chamada recebida (recusar e atender) ou aviso de que alguém entrou na call. */
export function CallCard({
  name,
  subtitle: subtitleProp,
  avatar,
  variant = "incoming",
  onAccept,
  onDecline,
  className,
}: CallCardProps) {
  const { messages: msg } = useSonido();
  const subtitle = subtitleProp ?? msg.call;
  const joined = variant === "joined";
  return (
    <ActivityCard
      data-slot="call-card"
      live
      tone="success"
      className={className}
      leading={<Avatar name={name} src={avatar} size={44} />}
      title={name}
      subtitle={joined ? msg.joinedCall : subtitle}
      trailing={
        joined ? (
          <Button size="icon" variant="secondary" aria-label={msg.openVideo(name)} onClick={onAccept}>
            {I.video()}
          </Button>
        ) : (
          <div className="sn-activity__actions">
            <Button size="icon" variant="danger" aria-label={msg.declineCall(name)} onClick={onDecline}>
              {I.hangup()}
            </Button>
            <Button size="icon" aria-label={msg.answerCall(name)} onClick={onAccept}>
              {I.phone()}
            </Button>
          </div>
        )
      }
    />
  );
}

export type { Maneuver };
