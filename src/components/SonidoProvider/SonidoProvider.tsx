import { createContext, type ReactNode, useContext, useMemo } from "react";
import { en, es, ptBR, type SonidoMessages } from "./messages";

export type SonidoDensity = "compact" | "comfortable" | "spacious";

export interface SonidoConfig {
  /** Locale BCP 47 para datas e números. Padrão "pt-BR". */
  locale: string;
  /** Direção do texto. `rtl` espelha os componentes que usam propriedades lógicas. */
  dir: "ltr" | "rtl";
  /** Densidade dos controles, células e cartões. Padrão "comfortable". */
  density: SonidoDensity;
  messages: SonidoMessages;
}

const BUILTIN: Record<string, SonidoMessages> = { pt: ptBR, en, es };

const Ctx = createContext<SonidoConfig>({ locale: "pt-BR", dir: "ltr", density: "comfortable", messages: ptBR });

export interface SonidoProviderProps {
  locale?: string;
  dir?: "ltr" | "rtl";
  density?: SonidoDensity;
  /** Sobrescreve textos. Sem isso, usa o pacote embutido do idioma (pt, en, es). */
  messages?: Partial<SonidoMessages>;
  children: ReactNode;
}

/** Configura idioma (datas, números, textos internos), direção (`rtl`) e densidade dos componentes. */
export function SonidoProvider({
  locale = "pt-BR",
  dir = "ltr",
  density = "comfortable",
  messages,
  children,
}: SonidoProviderProps) {
  const value = useMemo<SonidoConfig>(() => {
    const base = BUILTIN[locale.slice(0, 2).toLowerCase()] ?? en;
    return { locale, dir, density, messages: { ...base, ...messages } };
  }, [locale, dir, density, messages]);
  return (
    <Ctx.Provider value={value}>
      <div dir={dir} lang={locale} data-density={density} style={{ display: "contents" }}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

/** Lê idioma, direção e textos do `SonidoProvider` mais próximo (pt-BR sem provider). */
export function useSonido(): SonidoConfig {
  return useContext(Ctx);
}
