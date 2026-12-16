import { Avatar, AvatarGroup } from "@sonido/Avatar";
import { Badge } from "@sonido/Badge";
import { Button } from "@sonido/Button";
import { ProgressBar } from "@sonido/ProgressBar";
import { ProgressRing } from "@sonido/ProgressRing";
import { SegmentedControl } from "@sonido/SegmentedControl";
import { Sparkline } from "@sonido/Sparkline";
import { Switch } from "@sonido/Switch";
import { useState } from "react";
import { burst } from "../../../src/utils/confetti";

const WEEK = {
  semana: [4, 6, 5, 8, 7, 9, 12],
  mes: [18, 22, 19, 27, 24, 31, 29, 35, 33, 38, 41, 44],
};

/** Vitrine da página inicial: peças reais do Sonido, funcionando (mude o período, conclua a lição). */
export default function HeroShowcase() {
  const [range, setRange] = useState<keyof typeof WEEK>("semana");
  const [done, setDone] = useState(3);
  const [focus, setFocus] = useState(true);
  const goal = 5;
  const data = WEEK[range];
  return (
    <div className="site-showcase">
      <div className="site-showcase__card site-showcase__card--main">
        <div className="site-showcase__row">
          <div>
            <p className="site-showcase__label">Lições concluídas</p>
            <p className="site-showcase__big">{data.reduce((a, b) => a + b, 0)}</p>
          </div>
          <Badge tone="success" dot>
            +18% na {range === "semana" ? "semana" : "mês"}
          </Badge>
        </div>
        <Sparkline
          data={data}
          fluid
          height={64}
          tone="signature"
          label={`Lições por dia ${range === "semana" ? "na semana" : "no mês"}`}
        />
        <SegmentedControl
          label="Período"
          size="sm"
          block
          value={range}
          onChange={setRange}
          options={[
            { value: "semana", label: "Semana" },
            { value: "mes", label: "Mês" },
          ]}
        />
      </div>

      <div className="site-showcase__card">
        <div className="site-showcase__row">
          <ProgressRing value={Math.min(done / goal, 1)} size={64} label="Meta do dia">
            <span className="site-showcase__ring">
              {done}/{goal}
            </span>
          </ProgressRing>
          <div className="site-showcase__grow">
            <p className="site-showcase__title">Meta do dia</p>
            <ProgressBar value={Math.min(done / goal, 1)} label="Progresso da meta" tone="aqua" size="sm" />
          </div>
        </div>
        <Button
          press
          onClick={(e) => {
            setDone((n) => (n >= goal ? 0 : n + 1));
            if (done + 1 === goal) burst(e.currentTarget);
          }}
        >
          {done >= goal ? "Recomeçar" : "Concluir lição"}
        </Button>
      </div>

      <div className="site-showcase__card">
        <div className="site-showcase__row">
          <AvatarGroup max={3} size={32}>
            <Avatar name="Ana Souza" />
            <Avatar name="Bruno Lima" />
            <Avatar name="Carla Dias" />
            <Avatar name="Diego Reis" />
          </AvatarGroup>
          <Badge tone="violet" appearance="soft">
            Turma B
          </Badge>
        </div>
        <Switch checked={focus} onChange={setFocus} label="Modo foco" description="Silencia avisos até 18h" />
      </div>
    </div>
  );
}
