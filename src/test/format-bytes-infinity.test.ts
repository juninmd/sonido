import { describe, expect, it } from "vitest";
import { formatBytes, splitBytes } from "../utils/format";

describe("formatBytes com Infinity", () => {
  it("não trata Infinity como zero", () => {
    expect(formatBytes(Infinity)).toBe("∞");
    expect(formatBytes(Infinity)).not.toBe("0 B");
  });
  it("mantém zero e valores finitos", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(1536)).toBe("1,5 KB");
  });
  it("splitBytes repassa o símbolo de infinito", () => {
    expect(splitBytes(Infinity)).toEqual(["∞", ""]);
  });
});
