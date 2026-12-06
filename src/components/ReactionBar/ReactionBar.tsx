import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ReactionBar.css";

export type ReactionKey = "like" | "comment" | "repost" | "share";

export interface ReactionState {
  count: number;
  active?: boolean;
}

export interface ReactionBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Contagem e estado inicial por ação. Curtir e repostar são alternáveis; comentar e compartilhar só avisam. */
  reactions?: Partial<Record<ReactionKey, ReactionState>>;
  /** Quais ações mostrar e em que ordem. */
  actions?: ReactionKey[];
  /** Chamado ao agir, com a chave e o novo estado. */
  onReact?: (key: ReactionKey, state: ReactionState) => void;
  /** Nome acessível do grupo. */
  label?: string;
}

const TOGGLEABLE: ReactionKey[] = ["like", "repost"];

function ReactionIcon({ action, active }: { action: ReactionKey; active: boolean }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 18,
    height: 18,
    fill: active && action === "like" ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  } as const;
  if (action === "like")
    return (
      <svg {...common} aria-hidden>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  if (action === "comment")
    return (
      <svg {...common} aria-hidden>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      </svg>
    );
  if (action === "repost")
    return (
      <svg {...common} aria-hidden>
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    );
  return (
    <svg {...common} aria-hidden>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="m16 6-4-4-4 4" />
      <path d="M12 2v13" />
    </svg>
  );
}

/** Curtir, comentar, repostar e compartilhar numa pílula só, com contadores que rolam ao mudar. */
export function ReactionBar({
  reactions = {},
  actions = ["like", "comment", "repost", "share"],
  onReact,
  label,
  className,
  ...rest
}: ReactionBarProps) {
  const { locale, messages } = useSonido();
  const [state, setState] = useState<Record<ReactionKey, ReactionState>>(() => {
    const base: Record<ReactionKey, ReactionState> = {
      like: { count: 0, active: false },
      comment: { count: 0, active: false },
      repost: { count: 0, active: false },
      share: { count: 0, active: false },
    };
    (Object.keys(base) as ReactionKey[]).forEach((key) => {
      const initial = reactions[key];
      if (initial) base[key] = { count: initial.count ?? 0, active: initial.active ?? false };
    });
    return base;
  });

  const labels: Record<ReactionKey, string> = {
    like: messages.like,
    comment: messages.commentsLabel,
    repost: messages.repost,
    share: messages.shareAction,
  };
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });

  const press = (key: ReactionKey) => {
    const current = state[key];
    if (!TOGGLEABLE.includes(key)) {
      onReact?.(key, { count: current.count, active: false });
      return;
    }
    const active = !current.active;
    const next = { count: Math.max(0, current.count + (active ? 1 : -1)), active };
    setState((prev) => ({ ...prev, [key]: next }));
    onReact?.(key, next);
  };

  return (
    <div data-slot="reaction-bar" role="group" aria-label={label} className={cx("sn-reactionbar", className)} {...rest}>
      {actions.map((key) => {
        const { count, active = false } = state[key];
        return (
          <button
            key={key}
            type="button"
            className={cx(
              "sn-reactionbar__btn",
              active && "sn-reactionbar__btn--active",
              active && key === "like" && "sn-reactionbar__btn--like",
            )}
            aria-label={`${labels[key]} · ${compact.format(count)}`}
            aria-pressed={active}
            onClick={() => press(key)}
          >
            <ReactionIcon action={key} active={active} />
            {count > 0 && (
              <span key={count} className="sn-reactionbar__count" aria-hidden>
                {compact.format(count)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
