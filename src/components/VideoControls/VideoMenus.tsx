import { Menu, type MenuItem } from "../Menu";
import { useSonido } from "../SonidoProvider";
import { CheckIcon } from "./icons";
import type { VideoCaptionTrack } from "./VideoControls";

export interface CaptionMenuProps {
  tracks: VideoCaptionTrack[];
  /** `null`: legendas desligadas. */
  activeKey: string | null;
  offLabel: string;
  onChange: (key: string | null) => void;
}

/** Menu CC: "desligadas" e uma linha por faixa, com a ativa marcada. */
export function CaptionMenu({ tracks, activeKey, offLabel, onChange }: CaptionMenuProps) {
  const { messages } = useSonido();
  const active = tracks.find((t) => t.key === activeKey);
  const items: MenuItem[] = [
    { key: "off", label: offLabel, icon: active ? undefined : <CheckIcon />, onSelect: () => onChange(null) },
    ...tracks.map((t) => ({
      key: t.key,
      label: t.label,
      icon: t.key === activeKey ? <CheckIcon /> : undefined,
      onSelect: () => onChange(t.key),
    })),
  ];
  return (
    <Menu
      className="sn-video__menu"
      align="end"
      trigger={<span className="sn-video__label">CC</span>}
      triggerLabel={`${messages.captions}: ${active?.label ?? offLabel}`}
      items={items}
    />
  );
}

export interface RateMenuProps {
  rate: number;
  rates: number[];
  onChange: (rate: number) => void;
}

/** Menu de velocidade: a pílula mostra a velocidade atual, por exemplo `1.25x`. */
export function RateMenu({ rate, rates, onChange }: RateMenuProps) {
  const { messages } = useSonido();
  return (
    <Menu
      className="sn-video__menu"
      align="end"
      trigger={<span className="sn-video__label">{rate}x</span>}
      triggerLabel={`${messages.speed}: ${rate}x`}
      items={rates.map((r) => ({
        key: String(r),
        label: `${r}x`,
        icon: r === rate ? <CheckIcon /> : undefined,
        onSelect: () => onChange(r),
      }))}
    />
  );
}
