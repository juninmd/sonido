import { type HTMLAttributes, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./Tour.css";

export interface TourStep {
  /** Seletor CSS do elemento destacado. Sem ele (ou sem achar), o passo fica no centro. */
  target?: string;
  title: string;
  body: string;
}

export interface TourProps extends Omit<HTMLAttributes<HTMLDialogElement>, "onClose"> {
  steps: TourStep[];
  open: boolean;
  /** Chamado ao pular, concluir ou apertar Esc. */
  onClose: () => void;
}

type Box = { top: number; left: number; width: number; height: number };

/** Passo a passo guiado que destaca partes da tela, um de cada vez. */
export function Tour({ steps, open, onClose, className, ...rest }: TourProps) {
  const { messages } = useSonido();
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [place, setPlace] = useState<{ top: number; left: number } | null>(null);
  const step = steps[Math.min(index, steps.length - 1)];
  const ready = step !== undefined;

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open || !ready) return;
    const opener = document.activeElement as HTMLElement | null;
    if (el.showModal) el.showModal();
    else el.setAttribute("open", "");
    return () => {
      if (el.close) el.close();
      else el.removeAttribute("open");
      setIndex(0);
      opener?.focus?.();
    };
  }, [open, ready]);

  const measure = useCallback(() => {
    const target = step?.target ? document.querySelector(step.target) : null;
    const r = target?.getBoundingClientRect();
    setBox(r ? { top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 } : null);
  }, [step?.target]);

  useEffect(() => {
    if (!open) return;
    const target = step?.target ? document.querySelector(step.target) : null;
    target?.scrollIntoView?.({ block: "center", inline: "nearest" });
    measure();
    // Uma medição por quadro: scroll dispara dezenas de eventos e cada medição força layout.
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    const opts = { capture: true, passive: true } as const;
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, opts);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, opts);
    };
  }, [open, step?.target, measure]);

  // Abaixo do destaque quando cabe; senão acima; sempre dentro da tela.
  useLayoutEffect(() => {
    const el = card.current;
    if (!el || !box) {
      setPlace(null);
      return;
    }
    const { offsetWidth: w, offsetHeight: h } = el;
    const below = box.top + box.height + 12;
    const top = below + h <= window.innerHeight ? below : Math.max(8, box.top - h - 12);
    setPlace({ top, left: Math.max(8, Math.min(box.left, window.innerWidth - w - 8)) });
  }, [box]);

  if (!open || !step) return null;
  const last = index >= steps.length - 1;
  return (
    <dialog
      ref={dialog}
      data-slot="tour"
      className={cx("sn-tour", !box && "sn-tour--center", className)}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      {...rest}
    >
      {box && <div className="sn-tour__ring" style={box} aria-hidden="true" />}
      <div ref={card} className="sn-tour__card" style={place ?? undefined}>
        <p className="sn-tour__count">{messages.progressOf(index + 1, steps.length)}</p>
        <h2 id={`${id}-title`} className="sn-tour__title">
          {step.title}
        </h2>
        <p id={`${id}-body`} className="sn-tour__body">
          {step.body}
        </p>
        <div className="sn-tour__actions">
          <Button variant="ghost" size="sm" onClick={onClose}>
            {messages.close}
          </Button>
          {index > 0 && (
            <Button variant="secondary" size="sm" onClick={() => setIndex(index - 1)}>
              {messages.previous}
            </Button>
          )}
          <Button size="sm" onClick={() => (last ? onClose() : setIndex(index + 1))}>
            {last ? messages.done : messages.next}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
