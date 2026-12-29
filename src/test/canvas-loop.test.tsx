import { act, render } from "@testing-library/react";
import { useRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { useCanvasLoop } from "../utils/useCanvasLoop";

// jsdom não tem contexto de canvas, IntersectionObserver útil nem matchMedia mutável:
// dublês mínimos para contar quadros e disparar as três transições do loop.
interface FakeCtx {
  clearRect: () => void;
  setTransform: () => void;
}

class FakeIO {
  static instances: FakeIO[] = [];
  cb: (entries: { target: Element; isIntersecting: boolean }[]) => void;
  constructor(cb: FakeIO["cb"]) {
    this.cb = cb;
    FakeIO.instances.push(this);
  }
  observe() {}
  disconnect() {}
  fire(target: Element, isIntersecting: boolean) {
    this.cb([{ target, isIntersecting }]);
  }
}

class FakeRO {
  static cbs: (() => void)[] = [];
  constructor(cb: () => void) {
    FakeRO.cbs.push(cb);
  }
  observe() {}
  disconnect() {}
}

interface FakeMq {
  matches: boolean;
  listeners: (() => void)[];
  set(next: boolean): void;
}

function installFakes() {
  FakeIO.instances = [];
  FakeRO.cbs = [];
  const ctx: FakeCtx = { clearRect() {}, setTransform() {} };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
  Object.defineProperty(HTMLCanvasElement.prototype, "clientWidth", { get: () => 100, configurable: true });
  Object.defineProperty(HTMLCanvasElement.prototype, "clientHeight", { get: () => 50, configurable: true });
  const g = globalThis as unknown as Record<string, unknown>;
  g.IntersectionObserver = FakeIO;
  g.ResizeObserver = FakeRO;
  const mq: FakeMq = {
    matches: false,
    listeners: [],
    set(next: boolean) {
      mq.matches = next;
      for (const fn of mq.listeners) fn();
    },
  };
  const mql = {
    media: "",
    addEventListener: (_: string, fn: () => void) => mq.listeners.push(fn),
    removeEventListener: (_: string, fn: () => void) => {
      mq.listeners = mq.listeners.filter((f) => f !== fn);
    },
  };
  Object.defineProperty(mql, "matches", { get: () => mq.matches });
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => {
      mql.media = query;
      return mql;
    },
  });
  Object.defineProperty(window, "devicePixelRatio", { configurable: true, get: () => dpr });
  let dpr = 2;
  return {
    mq,
    setDpr(v: number) {
      dpr = v;
    },
    resize() {
      for (const cb of FakeRO.cbs) cb();
    },
    ioFire(target: Element, isIntersecting: boolean) {
      for (const io of FakeIO.instances) io.fire(target, isIntersecting);
    },
  };
}

function Harness({ draws }: { draws: { still: boolean }[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasLoop(
    ref,
    () => ({
      draw: (f) => {
        draws.push({ still: f.still });
      },
    }),
    [],
  );
  return <canvas ref={ref} data-testid="cv" />;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("useCanvasLoop", () => {
  it("pausa fora da viewport e volta ao entrar", async () => {
    const env = installFakes();
    const draws: { still: boolean }[] = [];
    const { getByTestId } = render(<Harness draws={draws} />);
    await act(async () => {
      await sleep(90);
    });
    const cv = getByTestId("cv");
    expect(draws.length).toBeGreaterThan(1);
    expect(cv.getAttribute("width")).toBe("200"); // 100 CSS x DPR 2 (limitado)

    const before = draws.length;
    act(() => env.ioFire(cv, false));
    await act(async () => {
      await sleep(90);
    });
    expect(draws.length).toBe(before);

    act(() => env.ioFire(cv, true));
    await act(async () => {
      await sleep(90);
    });
    expect(draws.length).toBeGreaterThan(before);
  });

  it("reduced-motion ao vivo: para o loop e pinta um quadro parado; voltar religa", async () => {
    const env = installFakes();
    const draws: { still: boolean }[] = [];
    render(<Harness draws={draws} />);
    await act(async () => {
      await sleep(70);
    });
    const animated = draws.filter((d) => !d.still).length;
    expect(animated).toBeGreaterThan(0);

    act(() => env.mq.set(true));
    const afterOn = draws.length;
    expect(draws[draws.length - 1]?.still).toBe(true);
    await act(async () => {
      await sleep(80);
    });
    expect(draws.length).toBe(afterOn);

    act(() => env.mq.set(false));
    await act(async () => {
      await sleep(80);
    });
    expect(draws.length).toBeGreaterThan(afterOn);
  });

  it("relê o DPR a cada resize (troca de monitor/zoom)", () => {
    const env = installFakes();
    const draws: { still: boolean }[] = [];
    const { getByTestId } = render(<Harness draws={draws} />);
    const cv = getByTestId("cv") as HTMLCanvasElement;
    expect(cv.width).toBe(200);
    env.setDpr(1);
    act(() => env.resize());
    expect(cv.width).toBe(100);
    env.setDpr(3);
    act(() => env.resize());
    expect(cv.width).toBe(200); // teto 2
  });

  it.each([60, 75, 144, 240])("desenha perto de 60 quadros por segundo em monitor de %i Hz", (hz) => {
    installFakes();
    let next: FrameRequestCallback = () => {};
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      next = cb;
      return 1;
    });
    const draws: { still: boolean }[] = [];
    render(<Harness draws={draws} />);
    // Um segundo de quadros, com o tremor de ±1 ms do relógio real.
    for (let i = 0; i < hz; i++) act(() => next(5000 + (i * 1000) / hz + (i % 3) - 1));
    expect(draws.length).toBeGreaterThanOrEqual(58);
    expect(draws.length).toBeLessThanOrEqual(63);
  });
});
