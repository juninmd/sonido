import { createContext, type ReactNode, useContext, useMemo } from "react";
import { en, es, ptBR, type SonidoMessages } from "./messages";

export interface SonidoConfig {
  /** Locale BCP 47 para datas e números. Padrão "pt-BR". */
  locale: string;
  /** Direção do texto. `rtl` espelha os componentes que usam propriedades lógicas. */
  dir: "ltr" | "rtl";
  messages: SonidoMessages;
}

const BUILTIN: Record<string, SonidoMessages> = { pt: ptBR, en, es };

const Ctx = createContext<SonidoConfig>({ locale: "pt-BR", dir: "ltr", messages: ptBR });

export interface SonidoProviderProps {
  locale?: string;
  dir?: "ltr" | "rtl";
  /** Sobrescreve textos. Sem isso, usa o pacote embutido do idioma (pt, en, es). */
  messages?: Partial<SonidoMessages>;
  children: ReactNode;
}

/** Configura idioma (datas, números, textos internos) e direção de todos os componentes abaixo dele. */
export function SonidoProvider({ locale = "pt-BR", dir = "ltr", messages, children }: SonidoProviderProps) {
  const value = useMemo<SonidoConfig>(() => {
    const base = BUILTIN[locale.slice(0, 2).toLowerCase()] ?? en;
    return { locale, dir, messages: { ...base, ...messages } };
  }, [locale, dir, messages]);
  return (
    <Ctx.Provider value={value}>
      <div dir={dir} lang={locale} style={{ display: "contents" }}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/** Lê idioma, direção e textos do `SonidoProvider` mais próximo (pt-BR sem provider). */
export function useSonido(): SonidoConfig {
  return useContext(Ctx);
}
