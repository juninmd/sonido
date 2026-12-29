import { afterEach, describe, expect, it, vi } from "vitest";
import { Sky, type WeatherCondition } from "../components/WeatherSky/sky";

/** Contexto que aceita qualquer chamada e anota cada `filter` recebido. */
function fakeCtx() {
  const filters: string[] = [];
  const drawImage = vi.fn();
  const target: Record<string, unknown> = { drawImage, getTransform: () => ({ a: 2 }) };
  const ctx = new Proxy(target, {
    get: (t, key: string) => t[key] ?? (() => ({ addColorStop() {} })),
    set: (t, key: string, value) => {
      if (key === "filter") filters.push(value);
      t[key] = value;
      return true;
    },
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, filters, drawImage };
}

afterEach(() => vi.restoreAllMocks());

describe("WeatherSky: o borrão é pintado uma vez, não a cada quadro", () => {
  it.each<[WeatherCondition, number, number]>([
    ["cloudy", 6, 6],
    ["storm", 7, 7],
    ["fog", 1, 3],
  ])("%s", (condition, sprites, copies) => {
    const screen = fakeCtx();
    const off = fakeCtx();
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(off.ctx as never);
    const sky = new Sky(condition, false);
    sky.seed(400, 200);
    for (let i = 0; i < 10; i++) sky.draw(screen.ctx, i * 16, false);
    expect(screen.filters).toEqual([]);
    expect(getContext).toHaveBeenCalledTimes(sprites);
    expect(screen.drawImage).toHaveBeenCalledTimes(copies * 10);
  });
});
