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
  /**
   * Verifica se o Pix chegou (ex.: consulta o seu backend) quando o cliente toca em "Já paguei".
   * Enquanto responde, o bloco mostra "Aguardando confirmação". Só `true` mostra o sucesso e chama `onPaid`;
   * `false` ou erro mantêm o cliente na cobrança com um aviso.
   * Sem esta prop o bloco não consegue verificar nada: "Já paguei" confirma direto (comportamento anterior),
   * e a confirmação depende só do clique. Passe `onConfirm` em produção.
   */
  onConfirm?: (customer: { name: string; cpf: string }) => boolean | Promise<boolean>;
  /** Chamado quando o pagamento é confirmado. Com `onConfirm`, só depois de `true`. */
  onPaid?: (customer: { name: string; cpf: string }) => void;
}

type PixCheck = "idle" | "verifying" | "pending" | "error";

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
  onConfirm,
  onPaid,
}: CheckoutPixProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [touched, setTouched] = useState(false);
  const [check, setCheck] = useState<PixCheck>("idle");
  const total = items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
  const nameError = touched && name.trim().length < 3 ? "Digite seu nome completo." : undefined;
  const cpfError = touched && !isValidCpf(cpf) ? "CPF inválido." : undefined;

  function next() {
    setTouched(true);
    if (name.trim().length >= 3 && isValidCpf(cpf)) setStep(1);
  }

  async function confirmPayment() {
    const customer = { name, cpf };
    if (!onConfirm) {
      setStep(2);
      onPaid?.(customer);
      return;
    }
    setCheck("verifying");
    let paid = false;
    let failed = false;
    try {
      paid = await onConfirm(customer);
    } catch {
      failed = true;
    }
    if (paid) {
      setCheck("idle");
      setStep(2);
      onPaid?.(customer);
    } else {
      setCheck(failed ? "error" : "pending");
    }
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
                <Button variant="ghost" onClick={() => setStep(0)} disabled={check === "verifying"}>
                  Voltar
                </Button>
                <Button
                  iconStart={<Icon name="check" size={16} />}
                  loading={check === "verifying"}
                  onClick={confirmPayment}
                >
                  Já paguei
                </Button>
              </div>
              {check === "verifying" && (
                <Alert tone="info" title="Aguardando confirmação">
                  Estamos verificando se o Pix chegou. Não precisa pagar de novo.
                </Alert>
              )}
              {check === "pending" && (
                <Alert tone="warning" title="Ainda não recebemos o Pix">
                  Se você já pagou, aguarde alguns instantes e toque em "Já paguei" de novo.
                </Alert>
              )}
              {check === "error" && (
                <Alert tone="danger" title="Não conseguimos verificar agora">
                  Tente de novo em instantes.
                </Alert>
              )}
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
