import { describe, expect, it } from "vitest";
import { formatElapsed } from "../utils/format";

describe("formatElapsed com valores não finitos", () => {
  it("trata NaN como 0", () => {
    expect(formatElapsed(NaN)).toBe("0:00");
  });
  it("trata Infinity como 0", () => {
    expect(formatElapsed(Infinity)).toBe("0:00");
  });
  it("mantém valores finitos", () => {
    expect(formatElapsed(65)).toBe("1:05");
    expect(formatElapsed(3725)).toBe("1:02:05");
  });
});
