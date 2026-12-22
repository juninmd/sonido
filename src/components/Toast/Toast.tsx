import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import "./Toast.css";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { Spinner } from "../Spinner";
import { useToastHost } from "./useToastHost";

export type ToastTone = "neutral" | "success" | "danger" | "info" | "warning" | "loading";

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** ms até sumir. 0 = fica até fechar. Toasts `loading` não somem sozinhos. */
  duration?: number;
  action?: { label: string; onClick: () => void };
  /** Mídia à esquerda (miniatura, snapshot de câmera, capa). */
  media?: ReactNode;
  /** Reaproveita um toast existente (o mesmo id atualiza em vez de empilhar). */
  id?: number;
}

export type ToastPosition = "bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left" | "top-center";

interface Item extends ToastOptions {
  id: number;
  /** Muda a cada atualização para reiniciar o relógio. */
  rev: number;
}

type Message = string | ((value: never) => string);
export interface ToastPromiseMessages<T> {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((error: unknown) => string);
  description?: string;
}

/** Função que mostra um toast (`toast({ title })`) e atalhos: `.success`, `.error`, `.info`, `.promise`, `.dismiss`. */
export interface ToastApi {
  (t: ToastOptions): number;
  success: (title: string, o?: Omit<ToastOptions, "title" | "tone">) => number;
  error: (title: string, o?: Omit<ToastOptions, "title" | "tone">) => number;
  info: (title: string, o?: Omit<ToastOptions, "title" | "tone">) => number;
  warning: (title: string, o?: Omit<ToastOptions, "title" | "tone">) => number;
  loading: (title: string, o?: Omit<ToastOptions, "title" | "tone">) => number;
  /** Mostra "carregando" e troca por sucesso ou erro quando a promessa termina. Devolve a própria promessa. */
  promise: <T>(p: Promise<T>, m: ToastPromiseMessages<T>) => Promise<T>;
  /** Atualiza um toast pelo id. */
  update: (id: number, t: Partial<ToastOptions>) => void;
  /** Fecha um toast pelo id, ou todos sem id. */
  dismiss: (id?: number) => void;
}

const Ctx = createContext<ToastApi | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  /** Canto da tela. */
  position?: ToastPosition;
  /** Quantos ficam visíveis na pilha fechada. */
  visibleToasts?: number;
  /** `hover` abre a pilha ao passar o mouse ou focar; `always` mostra todos lado a lado. */
  expand?: "hover" | "always";
  /** Duração padrão em ms. */
  duration?: number;
}

const resolve = (m: Message, v: unknown) => (typeof m === "function" ? (m as (x: unknown) => string)(v) : m);

/**
 * Coloque uma vez no topo do app. Os toasts se empilham (até `visibleToasts` à vista), abrem ao passar o mouse,
 * pausam o tempo enquanto a pilha está aberta e são anunciados por uma região `aria-live`. Com um `<dialog>` modal
 * aberto, aparecem dentro dele e continuam clicáveis.
 */
export function ToastProvider({
  children,
  position = "bottom-right",
  visibleToasts = 3,
  expand = "hover",
  duration = 4500,
}: ToastProviderProps) {
  const { messages: msg } = useSonido();
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);
  const seq = useRef(0);
  const heights = useRef(new Map<number, number>());
  const [, force] = useState(0);
  const home = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLElement>(null);
  const host = useToastHost(home, region, items.length > 0);

  const dismiss = useCallback((id?: number) => {
    setItems((l) => (id == null ? [] : l.filter((t) => t.id !== id)));
  }, []);
  const push = useCallback((t: ToastOptions) => {
    const id = t.id ?? ++seq.current;
    setItems((l) => {
      const i = l.findIndex((x) => x.id === id);
      if (i >= 0) return l.map((x) => (x.id === id ? { ...x, ...t, id, rev: x.rev + 1 } : x));
      return [...l.slice(-19), { ...t, id, rev: 0 }];
    });
    return id;
  }, []);
  const update = useCallback((id: number, t: Partial<ToastOptions>) => {
    setItems((l) => l.map((x) => (x.id === id ? { ...x, ...t, id, rev: x.rev + 1 } : x)));
  }, []);

  const api = useMemo<ToastApi>(() => {
    const tone = (k: ToastTone) => (title: string, o?: Omit<ToastOptions, "title" | "tone">) =>
      push({ ...o, title, tone: k });
    return Object.assign(push, {
      success: tone("success"),
      error: tone("danger"),
      info: tone("info"),
      warning: tone("warning"),
      loading: tone("loading"),
      update,
      dismiss,
      promise<T>(p: Promise<T>, m: ToastPromiseMessages<T>) {
        const id = push({ title: m.loading, description: m.description, tone: "loading" });
        p.then(
          (v) => update(id, { title: resolve(m.success as Message, v), tone: "success", description: undefined }),
          (e) => update(id, { title: resolve(m.error as Message, e), tone: "danger", description: undefined }),
        );
        return p;
      },
    });
  }, [push, update, dismiss]);

  const ordered = [...items].reverse(); // mais novo primeiro
  const expanded = expand === "always" || open;
  const top = position.startsWith("top");
  const dir = top ? 1 : -1;

  useLayoutEffect(() => {
    // Mede as alturas para a pilha aberta (cada toast pode ter uma altura).
    let changed = false;
    for (const t of items) {
      const el = document.getElementById(`sn-toast-${t.id}`);
      const h = el?.offsetHeight ?? 0;
      if (h && heights.current.get(t.id) !== h) {
        heights.current.set(t.id, h);
        changed = true;
      }
    }
    if (changed) force((n) => n + 1);
  });

  let offset = 0;
  const stack = (
    <section
      ref={region}
      className={cx("sn-toasts", `sn-toasts--${position}`, expanded && "sn-toasts--open")}
      aria-live="polite"
      aria-label={msg.notifications}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      {ordered.map((t, i) => {
        const h = heights.current.get(t.id) ?? 0;
        const y = expanded ? dir * offset : dir * i * 12;
        offset += h + 8;
        const hidden = !expanded && i >= visibleToasts;
        const behind = !expanded && i > 0;
        const tone = t.tone ?? "neutral";
        const ms = tone === "loading" ? 0 : (t.duration ?? duration);
        return (
          <div
            data-slot="toast"
            key={t.id}
            id={`sn-toast-${t.id}`}
            className={cx("sn-toast", `sn-toast--${tone}`, behind && "sn-toast--behind")}
            data-hidden={hidden || undefined}
            style={{
              transform: `translateY(${y}px) scale(${expanded ? 1 : 1 - i * 0.05})`,
              zIndex: 100 - i,
            }}
            aria-hidden={hidden || undefined}
          >
            {tone === "loading" ? (
              <span className="sn-toast__ic">
                <Spinner size={18} />
              </span>
            ) : (
              t.media && <div className="sn-toast__media">{t.media}</div>
            )}
            <div className="sn-toast__text">
              <p className="sn-toast__title">{t.title}</p>
              {t.description && <p className="sn-toast__desc">{t.description}</p>}
            </div>
            {t.action && (
              <button
                type="button"
                className="sn-toast__action"
                tabIndex={hidden ? -1 : undefined}
                onClick={() => {
                  t.action?.onClick();
                  dismiss(t.id);
                }}
              >
                {t.action.label}
              </button>
            )}
            <button
              type="button"
              className="sn-toast__close"
              aria-label={msg.close}
              tabIndex={hidden ? -1 : undefined}
              onClick={() => dismiss(t.id)}
            >
              ×
            </button>
            {ms > 0 && (
              // A barra que esvazia é o relógio (mika): pausa com a pilha aberta e fecha ao terminar.
              <i
                key={t.rev}
                className="sn-toast__drain"
                aria-hidden
                style={{ animationDuration: `${ms}ms` }}
                onAnimationEnd={() => dismiss(t.id)}
              />
            )}
          </div>
        );
      })}
    </section>
  );
  return (
    <Ctx.Provider value={api}>
      {children}
      <div ref={home} style={{ display: "contents" }} />
      {host && createPortal(stack, host)}
    </Ctx.Provider>
  );
}

/** `const toast = useToast(); toast({ title: "Salvo" })`, `toast.success("Salvo")` ou `toast.promise(p, {...})`. */
export function useToast(): ToastApi {
  const api = useContext(Ctx);
  if (!api) throw new Error("useToast precisa de <ToastProvider>");
  return api;
}
