import {
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import { useSonido } from "../SonidoProvider";
// Os botões de rodapé usam as classes do Button sem importar o componente.
import "../Button/Button.css";
import "./Dialog.css";

export interface DialogTriggerProps {
  onClick: () => void;
  "aria-haspopup": "dialog";
  "aria-expanded": boolean;
}

export interface DialogProps {
  /** Controlado. Omitido, o diálogo guarda o próprio estado (útil com `trigger`). */
  open?: boolean;
  /** Estado inicial no modo não controlado. */
  defaultOpen?: boolean;
  /** Avisa toda abertura/fechamento, controlado ou não. */
  onOpenChange?: (open: boolean) => void;
  onClose?: () => void;
  /** Renderiza o gatilho com o handler e os atributos ARIA prontos. */
  trigger?: (props: DialogTriggerProps) => ReactNode;
  /** Monta o `<dialog>` em `document.body` (evita clipping por `overflow`/`transform`). */
  portal?: boolean;
  /** Título do diálogo. Sem ele, o Dialog vira raiz das partes (`Dialog.Trigger`, `Dialog.Content`...). */
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  /** Rodapé, normalmente botões. */
  footer?: ReactNode;
  /** `modal` centralizado ou `drawer` lateral (games-gallery). */
  variant?: "modal" | "drawer";
  /** Lado de onde o `drawer` entra (padrão `right`). Sem efeito em `modal`. */
  side?: "right" | "left" | "top" | "bottom";
  /** Largura do `modal`: `sm` 400px, `md` 520px (padrão), `lg` 760px, `xl` 1120px, `full` a tela toda. No celular, `xl` e `full` ocupam a tela. */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Esconde o título visualmente (continua lido por leitores de tela) e deixa o botão de fechar flutuando no canto. Útil para mídia e telas cheias. */
  hideTitle?: boolean;
  /** Painel sem respiro interno: o conteúdo (capa, vídeo, galeria) encosta nas bordas. */
  flush?: boolean;
  className?: string;
}

function DialogClassic({
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  trigger,
  portal = false,
  title,
  description,
  children,
  footer,
  variant = "modal",
  side = "right",
  size = "md",
  hideTitle = false,
  flush = false,
  className,
}: DialogProps & { title: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { messages } = useSonido();
  const titleId = useId();
  const descId = useId();
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;

  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
      if (!next) onClose?.();
    },
    [open, onOpenChange, onClose],
  );

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal?.();
    if (!isOpen && d.open) d.close?.();
  }, [isOpen]);

  const dialog = (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clique no fundo fecha; o Esc já é tratado pelo <dialog>
    <dialog
      data-slot="dialog"
      ref={ref}
      className={cx(
        "sn-dialog",
        `sn-dialog--${variant}`,
        variant === "drawer" && `sn-dialog--${side}`,
        variant === "modal" && size !== "md" && `sn-dialog--${size}`,
        hideTitle && "sn-dialog--bare",
        flush && "sn-dialog--flush",
        className,
      )}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        setOpen(false);
      }}
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="sn-dialog__panel">
        <header className="sn-dialog__header">
          <h2 id={titleId} className={hideTitle ? "sn-visually-hidden" : "sn-dialog__title"}>
            {title}
          </h2>
          <button type="button" className="sn-dialog__close" aria-label={messages.close} onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        {description && (
          <p id={descId} className="sn-dialog__desc">
            {description}
          </p>
        )}
        {children && <div className="sn-dialog__body">{children}</div>}
        {footer && <footer className="sn-dialog__footer">{footer}</footer>}
      </div>
    </dialog>
  );

  const triggerNode = trigger?.({
    onClick: () => setOpen(true),
    "aria-haspopup": "dialog",
    "aria-expanded": isOpen,
  });

  return (
    <>
      {triggerNode}
      {portal && typeof document !== "undefined" ? createPortal(dialog, document.body) : dialog}
    </>
  );
}

// ---- Partes --------------------------------------------------------------------------------------

interface DialogCtx {
  open: boolean;
  setOpen: (v: boolean) => void;
  titleId: string;
  descId: string;
  variant: "modal" | "drawer";
  side: "right" | "left" | "top" | "bottom";
  portal: boolean;
}
const Ctx = createContext<DialogCtx | null>(null);
const useDialog = (part: string) => {
  const c = useContext(Ctx);
  if (!c) throw new Error(`${part} precisa estar dentro de <Dialog>`);
  return c;
};

function DialogRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  onClose,
  variant = "modal",
  side = "right",
  portal = false,
  children,
}: DialogProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const titleId = useId();
  const descId = useId();
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
      if (!next) onClose?.();
    },
    [open, onOpenChange, onClose],
  );
  return (
    <Ctx.Provider value={{ open: isOpen, setOpen, titleId, descId, variant, side, portal }}>{children}</Ctx.Provider>
  );
}

export interface AsChildProps extends HTMLAttributes<HTMLElement> {
  /** Passa o comportamento para o único filho (por exemplo um `<Button>`), sem criar outro botão. */
  asChild?: boolean;
}

/** Abre o diálogo. Com `asChild`, usa o seu próprio botão. */
function DialogTrigger({ asChild, onClick, ...rest }: AsChildProps) {
  const c = useDialog("Dialog.Trigger");
  const props = {
    ...rest,
    "aria-haspopup": "dialog" as const,
    "aria-expanded": c.open,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      onClick?.(e);
      if (!e.defaultPrevented) c.setOpen(true);
    },
  };
  return asChild ? (
    <Slot data-slot="dialog-trigger" {...props} />
  ) : (
    <button
      data-slot="dialog-trigger"
      type="button"
      className="sn-button sn-button--secondary sn-button--md"
      {...props}
    />
  );
}

/** Fecha o diálogo. Com `asChild`, usa o seu próprio botão. */
function DialogClose({ asChild, onClick, ...rest }: AsChildProps) {
  const c = useDialog("Dialog.Close");
  const props = {
    ...rest,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      onClick?.(e);
      if (!e.defaultPrevented) c.setOpen(false);
    },
  };
  return asChild ? (
    <Slot data-slot="dialog-close" {...props} />
  ) : (
    <button data-slot="dialog-close" type="button" className="sn-button sn-button--ghost sn-button--md" {...props} />
  );
}

export interface DialogContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Mostra o X de fechar no canto. */
  showClose?: boolean;
}

/** O painel em si, sobre `<dialog>` nativo (foco preso, Esc e clique no fundo fecham). */
function DialogContent({ className, children, showClose = true, ...rest }: DialogContentProps) {
  const c = useDialog("Dialog.Content");
  const { messages } = useSonido();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (c.open && !d.open) d.showModal?.();
    if (!c.open && d.open) d.close?.();
  }, [c.open]);
  const dialog = (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clique no fundo fecha; o Esc já é tratado pelo <dialog>
    <dialog
      ref={ref}
      className={cx(
        "sn-dialog",
        `sn-dialog--${c.variant}`,
        c.variant === "drawer" && `sn-dialog--${c.side}`,
        className,
      )}
      aria-labelledby={c.titleId}
      aria-describedby={c.descId}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        c.setOpen(false);
      }}
      onClose={() => c.setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) c.setOpen(false);
      }}
    >
      <div className="sn-dialog__panel" {...rest}>
        {showClose && (
          <button
            type="button"
            className="sn-dialog__close sn-dialog__close--corner"
            aria-label={messages.close}
            onClick={() => c.setOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {children}
      </div>
    </dialog>
  );
  return c.portal && typeof document !== "undefined" ? createPortal(dialog, document.body) : dialog;
}

function DialogHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-header" className={cx("sn-dialog__heading", className)} {...rest} />;
}
function DialogTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  const c = useDialog("Dialog.Title");
  return <h2 data-slot="dialog-title" id={c.titleId} className={cx("sn-dialog__title", className)} {...rest} />;
}
function DialogDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  const c = useDialog("Dialog.Description");
  return <p data-slot="dialog-description" id={c.descId} className={cx("sn-dialog__desc", className)} {...rest} />;
}
function DialogFooter({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <footer data-slot="dialog-footer" className={cx("sn-dialog__footer", className)} {...rest} />;
}

/**
 * Diálogo sobre `<dialog>` nativo: foco preso, Esc e clique no fundo fecham.
 *
 * Dois jeitos de usar:
 * - pronto: `<Dialog title="..." footer={...} trigger={...}>`;
 * - em partes: `<Dialog><Dialog.Trigger asChild>...</Dialog.Trigger><Dialog.Content><Dialog.Header>
 *   <Dialog.Title/><Dialog.Description/></Dialog.Header>...<Dialog.Footer><Dialog.Close asChild/></Dialog.Footer>
 *   </Dialog.Content></Dialog>`.
 */
export const Dialog = /* @__PURE__ */ Object.assign(
  function Dialog(props: DialogProps) {
    return props.title === undefined ? <DialogRoot {...props} /> : <DialogClassic {...props} title={props.title} />;
  },
  {
    Trigger: DialogTrigger,
    Content: DialogContent,
    Header: DialogHeader,
    Title: DialogTitle,
    Description: DialogDescription,
    Footer: DialogFooter,
    Close: DialogClose,
  },
);
