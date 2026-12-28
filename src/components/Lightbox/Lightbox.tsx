import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import { useSonido } from "../SonidoProvider";
import "./Lightbox.css";

export interface LightboxImage {
  url: string;
  alt?: string;
  credit?: string;
}

export interface LightboxProps {
  images: LightboxImage[];
  /** Índice da imagem aberta primeiro. */
  start?: number;
  /** Nome acessível do visualizador. */
  label: string;
  onClose: () => void;
  /** Texto dos botões de navegação. */
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

const SWIPE_PX = 50;

/** Visualizador em tela cheia: ← → e deslize para navegar, Esc fecha só ele (não o diálogo por baixo). */
export function Lightbox({ images, start = 0, label, onClose, previousLabel, nextLabel, className }: LightboxProps) {
  const { messages } = useSonido();
  const previous = previousLabel ?? messages.previousImage;
  const next = nextLabel ?? messages.nextImage;
  const count = images.length;
  const [index, setIndex] = useState(Math.min(Math.max(0, start), Math.max(0, count - 1)));
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const image = images[index];

  const go = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);

  // `onClose` costuma ser uma função nova a cada render do app: numa ref, ela não refaz os efeitos abaixo.
  const close = useRef(onClose);
  close.current = onClose;
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    opener.current ??= document.activeElement as HTMLElement | null;
    const d = dialog.current;
    // <dialog> modal: camada superior, fundo inerte e foco preso pelo navegador (sem showModal, só marca como aberto).
    if (d && !d.open) {
      if (typeof d.showModal === "function") d.showModal();
      else d.setAttribute("open", "");
    }
    d?.focus();
    return () => opener.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Alt+← é o "voltar" do navegador, não a imagem anterior.
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const key = arrowKey(e.key, dialog.current ?? document.body);
      if (key === "Escape") close.current();
      else if (key === "ArrowLeft") go(-1);
      else if (key === "ArrowRight") go(1);
      else return;
      // Captura: o diálogo por baixo também ouve Esc.
      e.stopPropagation();
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [go]);

  // Aquece as vizinhas para a navegação ser instantânea.
  useEffect(() => {
    for (const step of [1, -1]) {
      const n = images[(index + step + count) % count];
      if (n) new Image().src = n.url;
    }
  }, [images, index, count]);

  if (!image || typeof document === "undefined") return null;
  const caption = [image.alt, image.credit].filter(Boolean).join(" · ");

  return createPortal(
    // biome-ignore lint/a11y/useKeyWithClickEvents: Esc fecha via listener global; o botão Fechar é o alvo de teclado
    <dialog
      data-slot="lightbox"
      ref={dialog}
      aria-label={label}
      tabIndex={-1}
      className={cx("sn-lightbox", className)}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => onClose()}
      onClick={(e) => {
        if (swiped.current) {
          swiped.current = false;
          return;
        }
        if (e.target instanceof Element && e.target.closest(".sn-lightbox__caption, .sn-lightbox__bar, img")) return;
        onClose();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const from = touchX.current;
        touchX.current = null;
        const to = e.changedTouches[0]?.clientX;
        if (from === null || to === undefined) return;
        if (to - from > SWIPE_PX) {
          swiped.current = true;
          go(-1);
        } else if (from - to > SWIPE_PX) {
          swiped.current = true;
          go(1);
        }
      }}
    >
      <div className="sn-lightbox__bar">
        <span aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          className="sn-lightbox__btn"
          onClick={(e) => {
            // O clique também chegaria ao fundo, que fecha de novo.
            e.stopPropagation();
            onClose();
          }}
          aria-label={messages.close}
        >
          ×
        </button>
      </div>
      <div className="sn-lightbox__stage">
        {count > 1 && (
          <button
            type="button"
            className="sn-lightbox__btn sn-lightbox__nav sn-lightbox__nav--prev"
            aria-label={previous}
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
          >
            ‹
          </button>
        )}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: o clique só evita fechar ao tocar na imagem */}
        <img
          key={image.url}
          src={image.url}
          alt={image.alt ?? ""}
          referrerPolicy="no-referrer"
          onClick={(e) => e.stopPropagation()}
        />
        {count > 1 && (
          <button
            type="button"
            className="sn-lightbox__btn sn-lightbox__nav sn-lightbox__nav--next"
            aria-label={next}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
          >
            ›
          </button>
        )}
      </div>
      <p className="sn-lightbox__caption">{caption}</p>
    </dialog>,
    document.body,
  );
}
