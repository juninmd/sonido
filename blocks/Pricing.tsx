import { Badge, Button, Card, formatBrl, Tabs } from "@juninmd/sonido";
import { useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

/** Um plano da tabela de preços. */
export interface PricingPlan {
  name: string;
  description: string;
  /** Preço mensal em reais. 0 = grátis. */
  monthly: number;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface PricingProps {
  plans?: PricingPlan[];
  /** Desconto do plano anual, de 0 a 1. Padrão: 0,2 (2 meses grátis, arredondando). */
  yearlyDiscount?: number;
  onChoose?: (plan: PricingPlan, cycle: "monthly" | "yearly") => void;
}

const PLANS: PricingPlan[] = [
  {
    name: "Grátis",
    description: "Para testar a ideia.",
    monthly: 0,
    features: ["1 projeto", "Até 100 pedidos por mês", "Pix e boleto"],
    cta: "Começar grátis",
  },
  {
    name: "Pro",
    description: "Para quem já vende todo dia.",
    monthly: 49.9,
    features: ["Projetos ilimitados", "Pedidos ilimitados", "Relatórios e exportação", "Suporte no chat"],
    cta: "Assinar o Pro",
    highlight: true,
  },
  {
    name: "Empresa",
    description: "Para times e várias lojas.",
    monthly: 199,
    features: ["Tudo do Pro", "Usuários e permissões", "SSO e auditoria", "Gerente de conta"],
    cta: "Falar com vendas",
  },
];

/** Tabela de preços com ciclo mensal ou anual, plano em destaque e lista do que cada um inclui. */
export function Pricing({ plans = PLANS, yearlyDiscount = 0.2, onChoose }: PricingProps) {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const price = (p: PricingPlan) => (cycle === "yearly" ? p.monthly * (1 - yearlyDiscount) : p.monthly);

  return (
    <div className="sn-blk">
      <div className="sn-blk-pricing">
        <header className="sn-blk-center">
          <p className="sn-blk-eyebrow">Preços</p>
          <h1 className="sn-blk-title">Um plano para cada fase</h1>
          <p className="sn-blk-dim">Comece grátis. Mude de plano quando quiser, sem multa.</p>
          <Tabs
            label="Ciclo de cobrança"
            variant="pill"
            value={cycle}
            onChange={setCycle}
            items={[
              { key: "monthly", label: "Mensal" },
              { key: "yearly", label: "Anual", badge: `-${Math.round(yearlyDiscount * 100)}%` },
            ]}
          />
        </header>
        <ul className="sn-blk-plans">
          {plans.map((p) => (
            <li key={p.name}>
              <Card padding="lg" className={p.highlight ? "sn-blk-plan sn-blk-plan-hot" : "sn-blk-plan"}>
                <div className="sn-blk-stack">
                  <div className="sn-blk-row">
                    <h2 className="sn-blk-h">{p.name}</h2>
                    {p.highlight && (
                      <Badge tone="accent" appearance="solid">
                        Mais escolhido
                      </Badge>
                    )}
                  </div>
                  <p className="sn-blk-dim">{p.description}</p>
                  <p className="sn-blk-price">
                    <strong>{p.monthly === 0 ? "Grátis" : formatBrl(price(p))}</strong>
                    {p.monthly > 0 && <span className="sn-blk-dim">/mês</span>}
                  </p>
                  <p className="sn-blk-dim sn-blk-note">
                    {p.monthly === 0
                      ? "Para sempre."
                      : cycle === "yearly"
                        ? `${formatBrl(price(p) * 12)} cobrados por ano`
                        : "Cobrado todo mês"}
                  </p>
                  <Button variant={p.highlight ? "primary" : "secondary"} onClick={() => onChoose?.(p, cycle)}>
                    {p.cta}
                  </Button>
                  <ul className="sn-blk-features">
                    {p.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={16} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
