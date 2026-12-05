import { describe, expect, it } from "vitest";
import { hhmm } from "..";

describe("AgendaRail hhmm", () => {
  it("arredonda o total de minutos antes de separar hora e minuto", () => {
    expect(hhmm(10 * 60 + 59.75)).toBe("11:00");
    expect(hhmm(9 * 60 + 59.4)).toBe("09:59");
    expect(hhmm(0)).toBe("00:00");
  });
});
