/** Nuvem e neblina borradas uma vez, fora da tela. */
export type Sprite = { image: HTMLCanvasElement; x: number; y: number; w: number; h: number };

/**
 * `ctx.filter = "blur()"` a cada quadro ocupava o processador inteiro; copiar a imagem pronta custa quase nada.
 * `box` é a área do desenho em volta da origem da cena.
 */
function paintOnce(
  ctx: CanvasRenderingContext2D,
  box: Omit<Sprite, "image">,
  blur: number,
  paint: (c: CanvasRenderingContext2D) => void,
): Sprite {
  const ratio = ctx.getTransform().a;
  const image = document.createElement("canvas");
  image.width = Math.ceil(box.w * ratio);
  image.height = Math.ceil(box.h * ratio);
  const c = image.getContext("2d");
  if (c) {
    c.scale(ratio, ratio);
    c.translate(-box.x, -box.y);
    c.filter = `blur(${blur}px)`;
    paint(c);
  }
  return { image, ...box };
}

const PUFFS = [
  [0, 18, 34],
  [32, 4, 40],
  [70, 16, 32],
  [36, 26, 46],
] as const;

export function cloudSprite(ctx: CanvasRenderingContext2D, k: number, alpha: number, color: string): Sprite {
  // As elipses vão de -41 a 109 na horizontal e de -26 a 61 na vertical; sobram 30 px para o borrão.
  const box = { x: -41 * k - 30, y: -26 * k - 30, w: 150 * k + 60, h: 87 * k + 60 };
  return paintOnce(ctx, box, 10, (c) => {
    c.globalAlpha = alpha;
    c.fillStyle = color;
    for (const [dx, dy, r] of PUFFS) {
      c.beginPath();
      c.ellipse(dx * k, dy * k, r * k * 1.2, r * k * 0.75, 0, 0, Math.PI * 2);
      c.fill();
    }
  });
}

export function fogSprite(ctx: CanvasRenderingContext2D, rx: number): Sprite {
  return paintOnce(ctx, { x: -rx - 42, y: -58, w: rx * 2 + 84, h: 116 }, 14, (c) => {
    c.fillStyle = "rgba(226,232,240,.16)";
    c.beginPath();
    c.ellipse(0, 0, rx, 16, 0, 0, Math.PI * 2);
    c.fill();
  });
}

/** Copia o desenho com a origem em `x`, `y`. */
export function stamp(ctx: CanvasRenderingContext2D, s: Sprite, x: number, y: number) {
  ctx.drawImage(s.image, x + s.x, y + s.y, s.w, s.h);
}
