import type { ReactNode } from "react";
import type { Tone } from "../../utils/tone";
import { ActivityCard, ActivityIcon } from "./ActivityCard";
import { type Maneuver, TurnArrow } from "./icons";

/* ---------- Rota ---------- */

export interface DirectionsCardProps {
  maneuver: Maneuver;
  /** Distância até a manobra, ex.: "312 m". */
  distance: ReactNode;
  street: ReactNode;
  /** Hora de chegada, ex.: "12:08". */
  arrival: ReactNode;
  /** Ex.: "6 min". */
  remaining?: ReactNode;
  tone?: Tone;
  className?: string;
}

/** Navegação passo a passo: seta da manobra, distância, rua e chegada. */
export function DirectionsCard({
  maneuver,
  distance,
  street,
  arrival,
  remaining,
  tone = "aqua",
  className,
}: DirectionsCardProps) {
  return (
    <ActivityCard
      data-slot="directions-card"
      tone={tone}
      live
      className={className}
      leading={
        <ActivityIcon>
          <TurnArrow maneuver={maneuver} size={28} />
        </ActivityIcon>
      }
      title={<span className="sn-activity__value">{distance}</span>}
      subtitle={street}
      trailing={
        <span className="sn-activity__eta">
          <span className="sn-activity__value">{arrival}</span>
          <span className="sn-activity__dim">Chegada{remaining != null && <>, em {remaining}</>}</span>
        </span>
      }
    />
  );
}
