import { describe, expect, it } from "vitest";
import { formatCount } from "../utils/format";

describe("formatCount nas bordas", () => {
  it("999,6 arredonda para 1 mil, não para 1.000", () => {
    expect(formatCount(999.6)).toBe("1 mil");
    expect(formatCount(999.4)).toBe("999");
  });

  it("negativos usam as mesmas unidades, com sinal", () => {
    expect(formatCount(-1500)).toBe("-1,5 mil");
    expect(formatCount(-2_500_000)).toBe("-2,5 mi");
    expect(formatCount(-42)).toBe("-42");
    expect(formatCount(-0.3)).toBe("0");
  });

  it("NaN e infinito não vazam para a tela", () => {
    expect(formatCount(Number.NaN)).toBe("0");
    expect(formatCount(Number.POSITIVE_INFINITY)).toBe("∞");
    expect(formatCount(Number.NaN, "en-US")).toBe("0");
  });
});
