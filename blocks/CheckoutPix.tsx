import { Alert, Button, Card, formatBrl, isValidCpf, MaskedField, PixCard, Stepper, TextField } from "@juninmd/sonido";
import { useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

export interface CheckoutItem {
  name: string;
  price: number;
  qty?: number;
}

export interface CheckoutPixProps {
  items?: CheckoutItem[];
  /** Chave Pix do recebedor (e-mail, telefone, CPF/CNPJ ou aleatória). */
  pixKey?: string;
  merchant?: string;
  city?: string;
  /** Chamado quando o cliente confirma que pagou. */
  onPaid?: (customer: { name: string; cpf: string }) => void;
}

const ITEMS: CheckoutItem[] = [
  { name: "Camiseta Sonido", price: 89.9, qty: 2 },
  { name: "Caneca coral", price: 49.9 },
  { name: "Frete", price: 19.9 },
];

/** Checkout brasileiro em 3 passos: dados com CPF validado, cobrança Pix (BR Code) e confirmação. */
export function CheckoutPix({
  items = ITEMS,
  pixKey = "contato@sonido.dev",
  merchant = "Loja Sonido",
  city = "Sao Paulo",
  onPaid,
}: CheckoutPixProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [touched, setTouched] = useState(false);
  const total = items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
  const nameError = touched && name.trim().length < 3 ? "Digite seu nome completo." : undefined;
  const cpfError = touched && !isValidCpf(cpf) ? "CPF inválido." : undefined;

  function next() {
    setTouched(true);
    if (name.trim().length >= 3 && isValidCpf(cpf)) setStep(1);
  }

  return (
    <div className="sn-blk">
      <div className="sn-blk-checkout">
        <div className="sn-blk-stack">
          <h1 className="sn-blk-h">Finalizar compra</h1>
          <Stepper
            current={step}
            steps={[
              { label: "Seus dados", description: "Nome e CPF" },
              { label: "Pagamento", description: "Pix na hora" },
              { label: "Pronto" },
            ]}
          />
          {step === 0 && (
            <div className="sn-blk-stack">
              <TextField
                label="Nome completo"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
              />
              <MaskedField label="CPF" mask="cpf" value={cpf} onChange={setCpf} error={cpfError} validate />
              <Button size="lg" onClick={next}>
                Continuar para o Pix
              </Button>
            </div>
          )}
          {step === 1 && (
            <div className="sn-blk-stack">
              <PixCard pixKey={pixKey} name={merchant} city={city} amount={total} txid="PEDIDO1042" />
              <Alert tone="info" title="O código vale por 30 minutos">
                Pague no app do seu banco com o QR ou o copia e cola. A confirmação chega em segundos.
              </Alert>
              <div className="sn-blk-row">
                <Button variant="ghost" onClick={() => setStep(0)}>
                  Voltar
                </Button>
                <Button
                  iconStart={<Icon name="check" size={16} />}
                  onClick={() => {
                    setStep(2);
                    onPaid?.({ name, cpf });
                  }}
                >
                  Já paguei
                </Button>
              </div>
            </div>
          )}
          {step === 2 && (
            <Alert tone="success" title="Pagamento confirmado">
              Obrigado, {name.split(" ")[0]}! O recibo foi enviado para o seu e-mail.
            </Alert>
          )}
        </div>
        <Card padding="lg" className="sn-blk-aside">
          <div className="sn-blk-stack">
            <h2 className="sn-blk-h">Resumo do pedido</h2>
            <ul className="sn-blk-summary">
              {items.map((i) => (
                <li key={i.name}>
                  <span>
                    {i.qty && i.qty > 1 ? `${i.qty}× ` : ""}
                    {i.name}
                  </span>
                  <span className="sn-blk-num">{formatBrl(i.price * (i.qty ?? 1))}</span>
                </li>
              ))}
              <li className="sn-blk-total">
                <span>Total</span>
                <span className="sn-blk-num">{formatBrl(total)}</span>
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
