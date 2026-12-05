import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./DropOverlay.css";

export interface DropOverlayProps extends Omit<HTMLAttributes<HTMLElement>, "onDrop" | "className"> {
  /** Arquivos soltos na janela, já filtrados por `accept`. */
  onDrop?: (files: File[]) => void;
  /** Extensões (`.zip`) ou tipos (`image/*`) aceitos. Sem ele, aceita tudo. */
  accept?: readonly string[];
  /** Texto grande do alvo. Padrão: `messages.dropHere`. */
  label?: ReactNode;
  /** Linha de apoio, ex.: "ROMs entram na biblioteca; imagens viram capa." */
  hint?: ReactNode;
  /** Ícone decorativo acima do texto. */
  icon?: ReactNode;
  /**
   * Controla a camada por fora, para drops que a página não vê (ex.: evento nativo do Tauri).
   * Com ele definido, os eventos de arrastar da página são ignorados.
   */
  active?: boolean;
  disabled?: boolean;
  className?: string;
}

const matches = (file: File, accept: readonly string[]) =>
  accept.some((a) => {
    const rule = a.trim().toLowerCase();
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type === rule;
  });

const hasFiles = (e: DragEvent) => Boolean(e.dataTransfer?.types.includes("Files"));

/**
 * Camada de "solte aqui" na janela inteira, para importar arrastando arquivos de qualquer lugar.
 * Complementa o `FileUpload`, que continua sendo o caminho por teclado (games-gallery).
 */
export function DropOverlay({
  onDrop,
  accept,
  label,
  hint,
  icon,
  active,
  disabled = false,
  className,
  ...rest
}: DropOverlayProps) {
  const { messages } = useSonido();
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);
  const drop = useRef(onDrop);
  drop.current = onDrop;
  // `accept` costuma vir como array inline: ler pelo ref evita reiniciar os listeners (e o arraste) a cada render.
  const acceptRef = useRef(accept);
  acceptRef.current = accept;
  const controlled = active !== undefined;

  useEffect(() => {
    if (disabled || controlled) return;
    const enter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth.current += 1;
      setDragging(true);
    };
    const over = (e: DragEvent) => {
      if (hasFiles(e)) e.preventDefault();
    };
    const leave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth.current = Math.max(0, depth.current - 1);
      if (!depth.current) setDragging(false);
    };
    const dropped = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth.current = 0;
      setDragging(false);
      const files = Array.from(e.dataTransfer?.files ?? []);
      const rules = acceptRef.current;
      const kept = rules?.length ? files.filter((f) => matches(f, rules)) : files;
      if (kept.length) drop.current?.(kept);
    };
    window.addEventListener("dragenter", enter);
    window.addEventListener("dragover", over);
    window.addEventListener("dragleave", leave);
    window.addEventListener("drop", dropped);
    return () => {
      window.removeEventListener("dragenter", enter);
      window.removeEventListener("dragover", over);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("drop", dropped);
      // A drag in progress must not leave the overlay stuck when listening stops.
      depth.current = 0;
      setDragging(false);
    };
  }, [disabled, controlled]);

  const show = !disabled && (controlled ? active : dragging);
  return (
    <div
      data-slot="drop-overlay"
      {...rest}
      className={cx("sn-drop-overlay", show && "sn-drop-overlay--on", className)}
      aria-live="polite"
    >
      {show && (
        <div className="sn-drop-overlay__target">
          {icon && (
            <span className="sn-drop-overlay__icon" aria-hidden>
              {icon}
            </span>
          )}
          <p className="sn-drop-overlay__label">{label ?? messages.dropHere}</p>
          {hint && <p className="sn-drop-overlay__hint">{hint}</p>}
        </div>
      )}
    </div>
  );
}
