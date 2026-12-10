import { type HTMLAttributes, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./ImageCropper.css";

export interface ImageCropperProps extends HTMLAttributes<HTMLDivElement> {
  /** Imagem a recortar (URL do mesmo domínio, data URL ou blob). */
  src: string;
  /** Recebe o recorte quadrado em PNG. */
  onCrop: (png: string) => void;
  /** Lado do arquivo gerado, em px. */
  size?: number;
  /** Mostra a área como círculo (foto de perfil). */
  round?: boolean;
}

const VIEW = 260;

/** Recorte quadrado para foto de perfil: arraste ou use as setas para mover e o controle para aproximar. */
export function ImageCropper({ src, onCrop, size = 256, round = true, className, ...rest }: ImageCropperProps) {
  const { messages } = useSonido();
  const id = useId();
  const image = useRef<HTMLImageElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<[number, number]>([0, 0]);
  const [natural, setNatural] = useState<[number, number]>([1, 1]);
  const drag = useRef<[number, number] | null>(null);
  const [loaded, setLoaded] = useState(false);
  const read = (el: HTMLImageElement) => {
    setNatural([el.naturalWidth || 1, el.naturalHeight || 1]);
    setOffset([0, 0]);
    setLoaded(true);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: só a troca de imagem reinicia
  useEffect(() => {
    setZoom(1);
    const el = image.current;
    // Uma imagem que carregou antes da hidratação não dispara `onLoad`.
    if (el?.complete && el.naturalWidth) read(el);
    else setLoaded(false);
  }, [src]);

  // Escala 1 = a imagem cobre o quadro, sem sobra.
  const base = VIEW / Math.min(...natural);
  const width = natural[0] * base * zoom;
  const height = natural[1] * base * zoom;
  const clamp = (v: number, length: number) => Math.max((VIEW - length) / 2, Math.min((length - VIEW) / 2, v));
  const x = clamp(offset[0], width);
  const y = clamp(offset[1], height);
  const move = (dx: number, dy: number) => setOffset([clamp(x + dx, width), clamp(y + dy, height)]);
  const release = () => {
    drag.current = null;
  };

  const crop = () => {
    const el = image.current;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!el || !ctx) return;
    const k = size / VIEW;
    ctx.drawImage(el, ((VIEW - width) / 2 + x) * k, ((VIEW - height) / 2 + y) * k, width * k, height * k);
    onCrop(canvas.toDataURL("image/png"));
  };

  return (
    <div data-slot="image-cropper" className={cx("sn-crop", className)} {...rest}>
      <div
        className={cx("sn-crop__view", round && "sn-crop__view--round")}
        role="application"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: as setas movem a imagem
        tabIndex={0}
        aria-label={messages.cropHint}
        onKeyDown={(e) => {
          const step: Record<string, [number, number]> = {
            ArrowLeft: [-10, 0],
            ArrowRight: [10, 0],
            ArrowUp: [0, -10],
            ArrowDown: [0, 10],
          };
          const delta = step[e.key];
          if (!delta) return;
          e.preventDefault();
          move(...delta);
        }}
        onPointerDown={(e) => {
          drag.current = [e.clientX, e.clientY];
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          move(e.clientX - drag.current[0], e.clientY - drag.current[1]);
          drag.current = [e.clientX, e.clientY];
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <img
          ref={image}
          src={src}
          alt=""
          draggable={false}
          className="sn-crop__image"
          style={{ width, height, translate: `${x}px ${y}px` }}
          onLoad={(e) => read(e.currentTarget)}
          onError={() => setLoaded(false)}
        />
      </div>
      <label htmlFor={id} className="sn-crop__zoom">
        {messages.zoom}
        <input
          id={id}
          type="range"
          min={1}
          max={3}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
      </label>
      <Button size="sm" onClick={crop} disabled={!loaded}>
        {messages.cropAction}
      </Button>
    </div>
  );
}
