import { Button, Card, Checkbox, TextField } from "@juninmd/sonido";
import { type FormEvent, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

export interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginProps {
  /** Recebe os dados válidos. Devolva uma Promise para mostrar o carregamento no botão. */
  onSubmit?: (values: LoginValues) => void | Promise<void>;
  /** Mensagem de erro do servidor, mostrada no campo de senha. */
  error?: string;
  forgotHref?: string;
  signupHref?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Tela de entrada: e-mail, senha, lembrar de mim, link de cadastro e validação no envio. */
export function Login({ onSubmit, error, forgotHref = "#esqueci", signupHref = "#cadastro" }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const emailError = touched && !EMAIL.test(email) ? "Digite um e-mail válido." : undefined;
  const passError = touched && password.length < 8 ? "A senha tem pelo menos 8 caracteres." : error;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!EMAIL.test(email) || password.length < 8) return;
    setLoading(true);
    try {
      await onSubmit?.({ email, password, remember });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sn-blk">
      <div className="sn-blk-auth">
        <Card padding="lg" className="sn-blk-auth-card">
          <form className="sn-blk-form" onSubmit={submit} noValidate>
            <span className="sn-blk-brand">
              <Icon name="spark" size={22} />
            </span>
            <div>
              <h1 className="sn-blk-h">Entrar</h1>
              <p className="sn-blk-dim">Que bom te ver de novo.</p>
            </div>
            <TextField
              label="E-mail"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />
            <TextField
              label="Senha"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passError}
              icon={<Icon name="lock" size={16} />}
            />
            <div className="sn-blk-row">
              <Checkbox checked={remember} onChange={setRemember} label="Lembrar de mim" />
              <a className="sn-blk-link" href={forgotHref}>
                Esqueci a senha
              </a>
            </div>
            <Button type="submit" size="lg" loading={loading}>
              Entrar
            </Button>
            <p className="sn-blk-dim sn-blk-auth-foot">
              Ainda não tem conta?{" "}
              <a className="sn-blk-link" href={signupHref}>
                Criar conta
              </a>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}
