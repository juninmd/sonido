import { useCallback, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { Lightbox, type LightboxImage } from "./Lightbox";

export interface ImageGalleryProps {
  images: LightboxImage[];
  /** Nome acessível da lista e do visualizador. */
  label: string;
  /** Texto do botão de cada miniatura: recebe posição (1..n), total e a descrição da imagem. */
  formatThumb?: (position: number, total: number, alt?: string) => string;
  /** Com menos imagens que isso a galeria não aparece. */
  minImages?: number;
  className?: string;
}

/** Faixa de miniaturas que abre o {@link Lightbox} na imagem escolhida. */
export function ImageGallery({ images, label, formatThumb, minImages = 2, className }: ImageGalleryProps) {
  const { messages } = useSonido();
  const thumb = formatThumb ?? messages.viewImage;
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  if (images.length < minImages) return null;

  return (
    <>
      <ul data-slot="image-gallery" className={cx("sn-gallery", className)} aria-label={label}>
        {images.map((image, i) => (
          <li key={image.url}>
            <button
              type="button"
              className="sn-gallery__thumb"
              onClick={() => setOpen(i)}
              aria-label={thumb(i + 1, images.length, image.alt)}
            >
              <img src={image.url} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox images={images} start={open} label={label} onClose={close} />}
    </>
  );
}
