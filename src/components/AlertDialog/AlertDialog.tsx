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
import { Button, type ButtonProps } from "../Button/Button";
import "../Dialog/Dialog.css";
import "./AlertDialog.css";

export interface AlertDialogProps {
  /** Controlado. Omitido, o diálogo guarda o próprio estado. */
  open?: boolean;
  /** Estado inicial no modo não controlado. */
  defaultOpen?: boolean;
  /** Avisa toda abertura/fechamento. */
  onOpenChange?: (open: boolean) => void;
  /** Monta o `<dialog>` em `document.body`. Padrão: `true`. */
  portal?: boolean;
  children?: ReactNode;
}

interface AlertCtx {
  open: boolean;
  setOpen: (v: boolean) => void;
  titleId: string;
  descId: string;
  portal: boolean;
}
const Ctx = createContext<AlertCtx | null>(null);
const useAlert = (part: string) => {
  const c = useContext(Ctx);
  if (!c) throw new Error(`${part} precisa estar dentro de <AlertDialog>`);
  return c;
};

/**
 * Diálogo de confirmação que interrompe o fluxo (`role="alertdialog"`). Não fecha ao clicar no fundo:
 * só Esc, Cancelar ou Ação. Ao abrir, o foco vai para Cancelar, para que Enter não confirme sem querer.
 */
function AlertDialogRoot({ open, defaultOpen = false, onOpenChange, portal = true, children }: AlertDialogProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const titleId = useId();
  const descId = useId();
  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  return <Ctx.Provider value={{ open: isOpen, setOpen, titleId, descId, portal }}>{children}</Ctx.Provider>;
}

export type AlertDialogTriggerProps = ButtonProps;

/** Abre o diálogo. Com `asChild`, usa o seu próprio elemento. */
export function AlertDialogTrigger({ onClick, ...rest }: AlertDialogTriggerProps) {
  const c = useAlert("AlertDialog.Trigger");
  return (
    <Button
      variant="secondary"
      data-slot="alert-dialog-trigger"
      aria-haspopup="dialog"
      aria-expanded={c.open}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) c.setOpen(true);
      }}
    />
  );
}

export type AlertDialogContentProps = HTMLAttributes<HTMLDialogElement>;

/** O `<dialog role="alertdialog">` com o painel. Esc fecha; clique no fundo não. */
export function AlertDialogContent({ className, children, ...rest }: AlertDialogContentProps) {
  const c = useAlert("AlertDialog.Content");
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (c.open && !d.open) {
      d.showModal?.();
      // Foco inicial no Cancelar (depois do showModal, que escolheria o primeiro foco do diálogo).
      d.querySelector<HTMLElement>('[data-slot="alert-dialog-cancel"]')?.focus();
    }
    if (!c.open && d.open) d.close?.();
  }, [c.open]);
  const dialog = (
    <dialog
      data-slot="alert-dialog-content"
      {...rest}
      ref={ref}
      className={cx("sn-dialog", "sn-dialog--modal", "sn-alert-dialog", className)}
      role="alertdialog"
      aria-labelledby={c.titleId}
      aria-describedby={c.descId}
      closedby="closerequest"
      onCancel={(e) => {
        e.preventDefault();
        c.setOpen(false);
      }}
      onClose={() => c.setOpen(false)}
    >
      <div className="sn-dialog__panel">{children}</div>
    </dialog>
  );
  return c.portal && typeof document !== "undefined" ? createPortal(dialog, document.body) : dialog;
}

/** Cabeçalho do diálogo de alerta; agrupa `AlertDialog.Title` e `AlertDialog.Description`. */
export function AlertDialogHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="alert-dialog-header" className={cx("sn-dialog__heading", className)} {...rest} />;
}

/** Título acessível do diálogo de alerta (`aria-labelledby`). */
export function AlertDialogTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  const c = useAlert("AlertDialog.Title");
  return <h2 data-slot="alert-dialog-title" id={c.titleId} className={cx("sn-dialog__title", className)} {...rest} />;
}

/** Texto explicativo do diálogo de alerta (`aria-describedby`). */
export function AlertDialogDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  const c = useAlert("AlertDialog.Description");
  return (
    <p data-slot="alert-dialog-description" id={c.descId} className={cx("sn-dialog__desc", className)} {...rest} />
  );
}

/** Rodapé do diálogo de alerta com os botões `AlertDialog.Cancel` e `AlertDialog.Action`. */
export function AlertDialogFooter({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <footer
      data-slot="alert-dialog-footer"
      className={cx("sn-dialog__footer sn-alert-dialog__footer", className)}
      {...rest}
    />
  );
}

export type AlertDialogActionProps = ButtonProps;

/** Confirma a ação e fecha o diálogo. Use `onClick` para o efeito. */
export function AlertDialogAction({ onClick, ...rest }: AlertDialogActionProps) {
  const c = useAlert("AlertDialog.Action");
  return (
    <Button
      variant="primary"
      data-slot="alert-dialog-action"
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) c.setOpen(false);
      }}
    />
  );
}

export type AlertDialogCancelProps = ButtonProps;

/** Fecha sem confirmar. É o botão que recebe o foco quando o diálogo abre. */
export function AlertDialogCancel({ onClick, ...rest }: AlertDialogCancelProps) {
  const c = useAlert("AlertDialog.Cancel");
  return (
    <Button
      variant="secondary"
      data-slot="alert-dialog-cancel"
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) c.setOpen(false);
      }}
    />
  );
}

/**
 * Diálogo de confirmação sobre `<dialog>` nativo, para ações destrutivas ou irreversíveis.
 * Partes: `AlertDialog.Trigger`, `Content`, `Header`, `Title`, `Description`, `Footer`, `Action`, `Cancel`
 * (também exportadas como `AlertDialogTrigger`, `AlertDialogAction`...).
 */
export const AlertDialog = /* @__PURE__ */ Object.assign(AlertDialogRoot, {
  Trigger: AlertDialogTrigger,
  Content: AlertDialogContent,
  Header: AlertDialogHeader,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Action: AlertDialogAction,
  Cancel: AlertDialogCancel,
});
