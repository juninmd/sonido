import { type CSSProperties, type HTMLAttributes, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { hueFrom } from "../../utils/hue";
import { useSonido } from "../SonidoProvider";
import "./LogoMarquee.css";

export interface MarqueeLogo {
  name: string;
  /** Marca em SVG com `fill="currentColor"`, para seguir a cor apagada. */
  svg?: React.ReactNode;
  /** Imagem alternativa à marca SVG. */
  src?: string;
  /** Cor da marca ao passar o mouse. */
  color?: string;
  /** Correção ótica de tamanho (0,5 a 1,5). */
  scale?: number;
  href?: string;
}

export interface LogoMarqueeProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  logos: MarqueeLogo[];
  /** Velocidade em px/s, igual em qualquer largura. */
  speed?: number;
  direction?: "left" | "right";
  rows?: 1 | 2;
  /** Espaço entre logos em px. */
  gap?: number;
  /** Para ao passar o mouse (e sempre para com o teclado). */
  pauseOnHover?: boolean;
  /** Apaga as cores até passar o mouse sobre uma marca. */
  grayscale?: boolean;
  /** Nome da marca ao lado ou abaixo da figura. */
  labels?: "none" | "below" | "beside";
  /** Nome acessível da faixa. */
  label?: string;
}

function LogoItem({
  logo,
  labels,
  onImageLoad,
}: {
  logo: MarqueeLogo;
  labels: NonNullable<LogoMarqueeProps["labels"]>;
  onImageLoad?: () => void;
}) {
  const [broken, setBroken] = useState(false);
  const showImg = Boolean(logo.src) && !broken && !logo.svg;
  const mark = logo.svg ? (
    logo.svg
  ) : showImg ? (
    <img src={logo.src} alt="" className="sn-logomarquee__img" onLoad={onImageLoad} onError={() => setBroken(true)} />
  ) : labels !== "none" ? null : (
    <span
      className="sn-logomarquee__tile"
      aria-hidden
      style={{ backgroundColor: `hsl(${hueFrom(logo.name)} 62% 44%)` }}
    >
      {logo.name.charAt(0).toUpperCase()}
    </span>
  );
  const inner = (
    <>
      {mark && (
        <span className="sn-logomarquee__mark" style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}>
          {mark}
        </span>
      )}
      {labels !== "none" && <span className="sn-logomarquee__name">{logo.name}</span>}
    </>
  );
  const style = {
    "--logo-color": logo.color ?? "var(--sn-color-text)",
  } as CSSProperties;
  if (logo.href) {
    return (
      <a
        href={logo.href}
        className={cx("sn-logomarquee__item", labels === "below" && "sn-logomarquee__item--below")}
        style={style}
        aria-label={logo.name}
      >
        {inner}
      </a>
    );
  }
  return (
    <span
      className={cx("sn-logomarquee__item", labels === "below" && "sn-logomarquee__item--below")}
      style={style}
      role="img"
      aria-label={logo.name}
    >
      {inner}
    </span>
  );
}

/** Faixa infinita de logos: loop sem emenda, pausa no hover e no foco, linha estática com movimento reduzido. */
export function LogoMarquee({
  logos,
  speed = 40,
  direction = "left",
  rows = 1,
  gap = 56,
  pauseOnHover = true,
  grayscale = true,
  labels = "none",
  label,
  className,
  ...rest
}: LogoMarqueeProps) {
  const { messages } = useSonido();
  const rootRef = useRef<HTMLElement>(null);
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [durations, setDurations] = useState<number[]>([]);
  const [measureTick, setMeasureTick] = useState(0);

  const rowLogos: MarqueeLogo[][] =
    rows === 2
      ? [logos.filter((_, i) => i % 2 === 0), logos.filter((_, i) => i % 2 === 1)].filter((r) => r.length > 0)
      : [logos];

  // biome-ignore lint/correctness/useExhaustiveDependencies: measureTick força remedição quando uma imagem termina de carregar
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.style.setProperty("--sn-logomarquee-gap", `${gap}px`);
    const measure = () => {
      const next = trackRefs.current.map((track) => {
        if (!track) return 0;
        const half = track.scrollWidth / 2;
        return half > 0 && speed > 0 ? half / speed : 0;
      });
      setDurations((prev) =>
        prev.length === next.length && prev.every((v, i) => Math.abs(v - next[i]) < 0.01) ? prev : next,
      );
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    trackRefs.current.forEach((t) => {
      if (t) ro?.observe(t);
    });
    return () => ro?.disconnect();
  }, [gap, speed, logos, measureTick]);

  if (!logos.length) return null;

  const renderRow = (items: MarqueeLogo[], rowIdx: number) => {
    const reverse = (rowIdx % 2 === 1) !== (direction === "right");
    const duration = durations[rowIdx] ?? 0;
    return (
      <div key={rowIdx} className="sn-logomarquee__row">
        <div
          ref={(el) => {
            trackRefs.current[rowIdx] = el;
          }}
          className={cx("sn-logomarquee__track", reverse && "sn-logomarquee__track--reverse")}
          style={duration > 0 ? { animationDuration: `${duration}s` } : undefined}
        >
          {[false, true].map((dup) => (
            <div
              key={String(dup)}
              className="sn-logomarquee__group"
              aria-hidden={dup || undefined}
              inert={dup || undefined}
            >
              {items.map((logo) => (
                <LogoItem
                  key={logo.name}
                  logo={logo}
                  labels={labels}
                  onImageLoad={() => setMeasureTick((t) => t + 1)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      data-slot="logo-marquee"
      aria-label={label ?? messages.logosLabel}
      className={cx(
        "sn-logomarquee",
        pauseOnHover && "sn-logomarquee--pause",
        grayscale && "sn-logomarquee--gray",
        className,
      )}
      {...rest}
    >
      {rowLogos.map((items, i) => renderRow(items, i))}
    </section>
  );
}
