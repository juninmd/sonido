import { describe, expect, it } from "vitest";
import { initials } from "../utils/hue";

describe("initials", () => {
  it("usa a primeira letra de até duas palavras", () => {
    expect(initials("ana maria braga")).toBe("AM");
    expect(initials("  ")).toBe("");
  });

  it("não parte emoji, bandeira nem sequência com ZWJ ao meio", () => {
    expect(initials("Quero 🎬 ver")).toBe("Q🎬");
    expect(initials("🇧🇷 brasil")).toBe("🇧🇷B");
    expect(initials("👩‍🚀 espaço")).toBe("👩‍🚀E");
  });
});
