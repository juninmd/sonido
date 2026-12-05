import { describe, expect, it } from "vitest";
import { formatBrl } from "../utils/br";

describe("formatBrl com valores não finitos", () => {
  it("trata NaN como zero", () => {
    expect(formatBrl(NaN)).not.toContain("NaN");
    expect(formatBrl(NaN)).toBe(formatBrl(0));
    expect(formatBrl(NaN)).toMatch(/0,00$/);
  });
  it("trata Infinity como zero", () => {
    expect(formatBrl(Infinity)).toBe(formatBrl(0));
  });
  it("mantém valores finitos", () => {
    expect(formatBrl(1234.5)).toMatch(/^R\$\s1\.234,50$/);
  });
});
