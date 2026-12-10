import { type HTMLAttributes, useEffect, useRef } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import { useMotionPref } from "../../utils/useMotionPref";
import "./ShaderBackground.css";

export interface ShaderBackgroundProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** `aurora` são cortinas de luz, `waves` faixas que ondulam, `plasma` manchas que se misturam. */
  variant?: "aurora" | "waves" | "plasma";
  /** As duas cores, tiradas do tema. */
  tones?: [Tone, Tone];
  /** Multiplicador de velocidade. */
  speed?: number;
}

const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

const HEAD = `precision mediump float;
uniform vec2 r; uniform float t; uniform vec3 a; uniform vec3 b;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
void main() { vec2 uv = gl_FragCoord.xy / r; `;

// Cada variante calcula a cor `c` e a opacidade `o` sobre o fundo do tema.
const BODY: Record<NonNullable<ShaderBackgroundProps["variant"]>, string> = {
  aurora: `float n = noise(vec2(uv.x * 3.0 + t * 0.15, t * 0.1));
    float band = exp(-pow((uv.y - 0.55 - 0.3 * (n - 0.5)) * 4.0, 2.0));
    float streak = noise(vec2(uv.x * 14.0 - t * 0.2, uv.y * 1.5));
    vec3 c = mix(a, b, noise(vec2(uv.x * 2.0 - t * 0.1, 1.0)));
    float o = band * (0.35 + 0.65 * streak);`,
  waves: `float o = 0.0; vec3 c = a;
    for (int i = 0; i < 4; i++) {
      float k = float(i);
      float y = 0.25 + k * 0.17 + 0.07 * sin(uv.x * (4.0 + k) + t * (0.5 + k * 0.15) + k);
      float line = smoothstep(0.012, 0.0, abs(uv.y - y)) + 0.12 * smoothstep(0.12, 0.0, abs(uv.y - y));
      c = mix(c, mix(a, b, k / 3.0), clamp(line, 0.0, 1.0));
      o = max(o, line);
    }`,
  plasma: `vec2 p = uv * vec2(r.x / r.y, 1.0) * 2.0;
    float v = noise(p + t * 0.12) + 0.5 * noise(p * 2.0 - t * 0.17);
    vec3 c = mix(a, b, smoothstep(0.5, 1.0, v));
    float o = smoothstep(0.25, 1.2, v);`,
};

/** Converte qualquer cor CSS (inclusive oklch) em RGB de 0 a 1, pintando um pixel. */
function toRgb(color: string): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return [0.5, 0.5, 0.5];
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [x = 0, y = 0, z = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return [x / 255, y / 255, z / 255];
}

/**
 * Fundo animado em WebGL com as cores do tema; use dentro de um pai posicionado.
 * Pausa fora da tela, vira um quadro parado com movimento reduzido e um degradê onde não há WebGL.
 */
export function ShaderBackground({
  variant = "aurora",
  tones = ["accent", "violet"],
  speed = 1,
  className,
  ...rest
}: ShaderBackgroundProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { animate } = useMotionPref();
  const [first, second] = tones;

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { premultipliedAlpha: false });
    if (!canvas || !gl) return;
    const program = gl.createProgram();
    if (!program) return;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, `${HEAD}${BODY[variant]} gl_FragColor = vec4(c, o * 0.75); }`],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      // Só marca: é liberado junto com o programa.
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    // Com o WebGL de pé, o degradê de reserva sai.
    canvas.dataset.ready = "";
    // biome-ignore lint/correctness/useHookAtTopLevel: `useProgram` é do WebGL, não é hook
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const lost = () => delete canvas.dataset.ready;
    canvas.addEventListener("webglcontextlost", lost);
    // Um triângulo que cobre a tela toda.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uTime = at("t");
    const uSize = at("r");
    const paintColors = () => {
      for (const [name, tone] of [
        ["a", first],
        ["b", second],
      ] as const) {
        canvas.style.color = toneVar(tone);
        gl.uniform3fv(at(name), toRgb(getComputedStyle(canvas).color));
      }
    };

    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      // Resolução pela metade: o desenho é suave e a placa de vídeo agradece.
      const w = Math.max(1, Math.round(canvas.clientWidth / 2));
      const h = Math.max(1, Math.round(canvas.clientHeight / 2));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uSize, w, h);
      gl.uniform1f(uTime, animate ? (now / 1000) * speed : 8);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = animate && visible && !document.hidden ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    paintColors();
    wake();
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => {
            visible = entries.some((e) => e.isIntersecting);
            if (visible) wake();
          });
    io?.observe(canvas);
    const ro = new ResizeObserver(wake);
    ro.observe(canvas);
    // Trocar de tema muda as cores sem remontar.
    const mo = new MutationObserver(() => {
      paintColors();
      wake();
    });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", lost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [variant, first, second, speed, animate]);

  return (
    <div data-slot="shader-background" aria-hidden="true" className={cx("sn-shader", className)} {...rest}>
      <canvas ref={ref} key={variant} className="sn-shader__canvas" />
    </div>
  );
}
