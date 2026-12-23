import { Badge } from "@sonido/Badge";
import { Button } from "@sonido/Button";
import { ProgressBar } from "@sonido/ProgressBar";
import { SegmentedControl } from "@sonido/SegmentedControl";
import { Sparkline } from "@sonido/Sparkline";
import { Switch } from "@sonido/Switch";
import { useState } from "react";
import { burst } from "../../../src/utils/confetti";

const SERIES = {
  semana: [4, 6, 5, 8, 7, 9, 12],
  mes: [18, 22, 19, 27, 24, 31, 29, 35, 33, 38, 41, 44],
};

/**
 * Prancha de amostras da página inicial: cada célula é um componente real, funcionando, com o nome dele ao lado.
 * Substitui o cartão de gráfico genérico por uma ficha técnica: mostra o sistema, não um painel de SaaS.
 */
export default function SpecimenBoard() {
  const [range, setRange] = useState<keyof typeof SERIES>("semana");
  const [done, setDone] = useState(3);
  const [focus, setFocus] = useState(true);
  const goal = 5;
  const data = SERIES[range];
  return (
    <div className="site-spec" role="group" aria-label="Componentes do Sonido funcionando">
      <div className="site-spec__cell site-spec__cell--wide">
        <span className="site-spec__tag">Sparkline · SegmentedControl</span>
        <div className="site-spec__metric">
          <strong>{data.reduce((a, b) => a + b, 0)}</strong>
          <span>lições {range === "semana" ? "na semana" : "no mês"}</span>
        </div>
        <Sparkline
          data={data}
          fluid
          width={520}
          height={72}
          tone="signature"
          label={`Lições por dia ${range === "semana" ? "na semana" : "no mês"}`}
        />
        <SegmentedControl
          label="Período"
          size="sm"
          value={range}
          onChange={setRange}
          options={[
            { value: "semana", label: "Semana" },
            { value: "mes", label: "Mês" },
          ]}
        />
      </div>
      <div className="site-spec__cell">
        <span className="site-spec__tag">Button</span>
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
      <div className="site-spec__cell">
        <span className="site-spec__tag">ProgressBar</span>
        <div className="site-spec__metric">
          <strong>
            {done}/{goal}
          </strong>
          <span>meta do dia</span>
        </div>
        <ProgressBar value={Math.min(done / goal, 1)} label="Progresso da meta" tone="signature" size="sm" />
      </div>
      <div className="site-spec__cell">
        <span className="site-spec__tag">Switch</span>
        <Switch checked={focus} onChange={setFocus} label="Modo foco" description="Silencia avisos até 18h" />
      </div>
      <div className="site-spec__cell">
        <span className="site-spec__tag">Badge</span>
        <div className="site-spec__row">
          <Badge tone="success" dot>
            Pago
          </Badge>
          <Badge tone="violet" appearance="soft">
            Turma B
          </Badge>
          <Badge tone="neutral">Rascunho</Badge>
        </div>
      </div>
    </div>
  );
}
