import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./ProfileMenu.css";

export interface ProfileMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Contagem ou selo à direita. */
  badge?: ReactNode;
  onSelect?: () => void;
}

export interface ProfileSetup {
  done: number;
  total: number;
  /** Próximo passo, em texto. */
  next?: string;
  onContinue?: () => void;
}

export interface ProfileMenuProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Nome de quem entrou. */
  name: string;
  /** E-mail sob o nome; trunca com reticências quando longo. */
  email?: string;
  /** Substitui o avatar de iniciais (ex.: uma foto). */
  avatar?: ReactNode;
  /** Ações da conta. */
  items: ProfileMenuItem[];
  /** Progresso de completar o perfil; sem ele, some. */
  setup?: ProfileSetup;
}

/** Cartão da conta para o menu do avatar: pessoa, progresso do perfil e ações. */
export function ProfileMenu({ name, email, avatar, items, setup, className, ...rest }: ProfileMenuProps) {
  const { messages } = useSonido();
  const pct = setup && setup.total > 0 ? Math.round((setup.done / setup.total) * 100) : 0;

  const onListKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>("[data-profile-item]")];
    const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (idx === -1) return;
    e.preventDefault();
    let next = idx;
    if (e.key === "ArrowDown") next = Math.min(buttons.length - 1, idx + 1);
    if (e.key === "ArrowUp") next = Math.max(0, idx - 1);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = buttons.length - 1;
    buttons[next]?.focus();
  };

  return (
    <section data-slot="profile-menu" aria-label={name} className={cx("sn-profilemenu", className)} {...rest}>
      <header className="sn-profilemenu__head">
        {avatar ?? <Avatar name={name} size={40} />}
        <span className="sn-profilemenu__who">
          <span className="sn-profilemenu__name">{name}</span>
          {email && (
            <span className="sn-profilemenu__email" title={email}>
              {email}
            </span>
          )}
        </span>
      </header>
      {setup && (
        <div className="sn-profilemenu__setup">
          <div
            className="sn-profilemenu__bar"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuetext={`${pct}%`}
            aria-label={messages.profileProgress}
          >
            <span className="sn-profilemenu__fill" style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <div className="sn-profilemenu__setuprow">
            <span className="sn-profilemenu__next">{setup.next}</span>
            {setup.next && setup.onContinue && (
              <Button type="button" size="sm" variant="secondary" onClick={setup.onContinue}>
                {messages.continueSetup}
              </Button>
            )}
          </div>
        </div>
      )}
      <div role="menu" aria-label={name} className="sn-profilemenu__list" onKeyDown={onListKeyDown}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            data-profile-item
            className="sn-profilemenu__item"
            onClick={() => item.onSelect?.()}
          >
            {item.icon && (
              <span className="sn-profilemenu__icon" aria-hidden>
                {item.icon}
              </span>
            )}
            <span className="sn-profilemenu__label">{item.label}</span>
            {item.badge != null && (
              <Badge tone="accent" appearance="count">
                {item.badge}
              </Badge>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
