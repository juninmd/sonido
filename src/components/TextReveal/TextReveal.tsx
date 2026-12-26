import { type CSSProperties, type ElementType, type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useMotionPref } from "../../utils/useMotionPref";
import "./TextReveal.css";

export interface TextRevealProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Texto a revelar. */
  text: string;
  /** Elemento da raiz. Padrão `p`. */
  as?: ElementType;
  /** Revela palavra por palavra ou letra por letra. */
  by?: "word" | "char";
  /** `blur` desembaça, `rise` sobe, `fade` só aparece. */
  effect?: "blur" | "rise" | "fade";
  /** Atraso entre uma parte e a próxima, em ms. */
  stagger?: number;
}

/**
 * Texto que se revela quando entra na tela. O leitor de tela recebe a frase inteira de uma vez;
 * com movimento reduzido o texto já aparece pronto.
 */
export function TextReveal({
  text,
  as: Tag = "p",
  by = "word",
  effect = "blur",
  stagger = by === "char" ? 24 : 70,
  className,
  ...rest
}: TextRevealProps) {
  const { animate } = useMotionPref();
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  // No servidor e no primeiro render do cliente a marcação é sempre a animada (a preferência de
  // movimento só existe no navegador); depois de montar, reduced-motion troca para o texto simples.
  const reveal = !hydrated || animate;

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen || !reveal) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setSeen(true);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, reveal]);

  let index = 0;
  return (
    <Tag
      ref={ref}
      data-slot="text-reveal"
      className={cx("sn-reveal", `sn-reveal--${effect}`, reveal && !seen && "sn-reveal--waiting", className)}
      {...rest}
    >
      {reveal ? (
        <>
          <span className="sn-visually-hidden">{text}</span>
          <span aria-hidden="true">
            {text.split(" ").map((word, w) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: as palavras vêm do texto, a posição é a identidade
              <span key={w}>
                {w > 0 && " "}
                <span className="sn-reveal__word">
                  {(by === "char" ? Array.from(word) : [word]).map((part, i) => (
                    <span
                      // biome-ignore lint/suspicious/noArrayIndexKey: letras repetidas só se distinguem pela posição
                      key={i}
                      className="sn-reveal__part"
                      style={{ "--sn-reveal-delay": `${index++ * stagger}ms` } as CSSProperties}
                    >
                      {part}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        </>
      ) : (
        text
      )}
    </Tag>
  );
}
