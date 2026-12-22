import {
  type CSSProperties,
  type HTMLAttributeReferrerPolicy,
  type HTMLAttributes,
  type ReactNode,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { hueFrom, initials } from "../../utils/hue";
import { useSonido } from "../SonidoProvider";
import "./Avatar.css";

export interface AvatarProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  name: string;
  src?: string;
  size?: number;
  /** Ponto de presença. */
  status?: "online" | "away" | "busy" | "offline";
  /** Anel em gradiente (história/destaque). */
  ring?: boolean;
  /** Repassado ao `<img>`, ex.: `"no-referrer"` para CDNs que bloqueiam hotlink. */
  referrerPolicy?: HTMLAttributeReferrerPolicy;
  /** Sem foto e sem iniciais úteis (nome vazio ou só símbolos), mostra este ícone, ex.: logo de addon. */
  icon?: ReactNode;
  className?: string;
}

const STATUS_LABEL = {
  online: "statusOnline",
  away: "statusAway",
  busy: "statusBusy",
  offline: "statusOffline",
} as const;

/** Foto ou iniciais com cor estável derivada do nome. */
export function Avatar({ name, src, size = 40, status, ring, referrerPolicy, icon, className, ...rest }: AvatarProps) {
  const { messages } = useSonido();
  // Guarda o src que falhou: um src novo volta a tentar a imagem sem precisar de reset.
  const [failedSrc, setFailedSrc] = useState<string>();
  const failed = src !== undefined && failedSrc === src;
  const style = { "--sn-av-size": `${size}px`, "--sn-av-h": hueFrom(name) } as CSSProperties;
  const statusLabel = status ? messages[STATUS_LABEL[status]] : undefined;
  const letters = initials(name).replace(/[^\p{L}\p{N}]/gu, "");
  const fallback = icon && !letters ? icon : initials(name);
  return (
    <span
      data-slot="avatar"
      {...rest}
      className={cx("sn-avatar", ring && "sn-avatar--ring", className)}
      style={{ ...style, ...rest.style }}
    >
      <span className="sn-avatar__img">
        {src && !failed ? (
          <img
            src={src}
            alt={name}
            decoding="async"
            referrerPolicy={referrerPolicy}
            onError={() => setFailedSrc(src)}
          />
        ) : (
          <span role="img" aria-label={name}>
            {fallback}
          </span>
        )}
      </span>
      {status && (
        <span className={`sn-avatar__status sn-avatar__status--${status}`} title={statusLabel}>
          <span className="sn-visually-hidden">{statusLabel}</span>
        </span>
      )}
    </span>
  );
}

export interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className"> {
  children: ReactNode;
  /** Quantos aparecem antes do "+N". */
  max?: number;
  size?: number;
  className?: string;
}

/** Avatares sobrepostos com contador do excedente. */
export function AvatarGroup({ children, max = 4, size = 36, className, ...rest }: AvatarGroupProps) {
  const { messages } = useSonido();
  const list = (Array.isArray(children) ? children : [children]).filter(Boolean);
  const extra = list.length - max;
  return (
    <span
      data-slot="avatar-group"
      {...rest}
      className={cx("sn-avatar-group", className)}
      style={{ ...rest.style, ["--sn-av-size" as string]: `${size}px` }}
    >
      {list.slice(0, max)}
      {extra > 0 && (
        <span className="sn-avatar-group__more">
          <span aria-hidden>+{extra}</span>
          <span className="sn-visually-hidden">{messages.moreAvatars(extra)}</span>
        </span>
      )}
    </span>
  );
}
