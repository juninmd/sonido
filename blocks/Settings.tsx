import {
  Button,
  Card,
  ConfirmButton,
  PageHeader,
  Select,
  Switch,
  Tabs,
  TextField,
  ThemeSwitcher,
} from "@juninmd/sonido";
import { useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

export interface SettingsProps {
  /** Chamado ao salvar o perfil. */
  onSave?: (profile: { name: string; email: string; language: string }) => void;
  onDeleteAccount?: () => void;
}

type Tab = "profile" | "notifications" | "appearance";

/** Configurações da conta em abas: perfil, notificações, aparência (8 temas) e zona de perigo. */
export function Settings({ onSave, onDeleteAccount }: SettingsProps) {
  const [tab, setTab] = useState<Tab>("profile");
  const [name, setName] = useState("Antonia Lima");
  const [email, setEmail] = useState("antonia@exemplo.com");
  const [language, setLanguage] = useState("pt-BR");
  const [notify, setNotify] = useState({ email: true, push: false, weekly: true });
  const [theme, setTheme] = useState(
    () => (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme")) || "dark",
  );

  return (
    <div className="sn-blk">
      <div className="sn-blk-settings">
        <PageHeader
          titleAs="h1"
          icon={<Icon name="gear" />}
          title="Configurações"
          description="Sua conta, avisos e aparência."
        />
        <Tabs
          label="Seções das configurações"
          value={tab}
          onChange={setTab}
          items={[
            { key: "profile", label: "Perfil" },
            { key: "notifications", label: "Notificações" },
            { key: "appearance", label: "Aparência" },
          ]}
        />
        {tab === "profile" && (
          <Card padding="lg">
            <form
              className="sn-blk-stack"
              onSubmit={(e) => {
                e.preventDefault();
                onSave?.({ name, email, language });
              }}
            >
              <div className="sn-blk-fields">
                <TextField label="Nome" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                <TextField
                  label="E-mail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <Select
                  label="Idioma"
                  value={language}
                  onChange={setLanguage}
                  options={[
                    { value: "pt-BR", label: "Português (Brasil)" },
                    { value: "en-US", label: "English" },
                    { value: "es", label: "Español" },
                  ]}
                />
              </div>
              <div className="sn-blk-row">
                <span />
                <Button type="submit">Salvar perfil</Button>
              </div>
            </form>
          </Card>
        )}
        {tab === "notifications" && (
          <Card padding="lg">
            <div className="sn-blk-stack">
              <Switch
                checked={notify.email}
                onChange={(v) => setNotify({ ...notify, email: v })}
                label="E-mail"
                description="Pedidos, pagamentos e segurança."
              />
              <Switch
                checked={notify.push}
                onChange={(v) => setNotify({ ...notify, push: v })}
                label="Push no celular"
                description="Avisos na hora, até com o app fechado."
              />
              <Switch
                checked={notify.weekly}
                onChange={(v) => setNotify({ ...notify, weekly: v })}
                label="Resumo semanal"
                description="Toda segunda, às 9h."
              />
            </div>
          </Card>
        )}
        {tab === "appearance" && (
          <Card padding="lg">
            <div className="sn-blk-stack">
              <p className="sn-blk-dim">Escolha um dos 8 temas. A cor muda na hora, em toda a tela.</p>
              <ThemeSwitcher value={theme} onChange={setTheme} />
            </div>
          </Card>
        )}
        <Card padding="lg" className="sn-blk-danger">
          <div className="sn-blk-row">
            <div>
              <h2 className="sn-blk-h">Excluir conta</h2>
              <p className="sn-blk-dim">Apaga seus dados para sempre. Não dá para desfazer.</p>
            </div>
            <ConfirmButton
              variant="danger"
              ask="Excluir de vez?"
              confirmLabel="Excluir"
              onConfirm={() => onDeleteAccount?.()}
            >
              Excluir conta
            </ConfirmButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
