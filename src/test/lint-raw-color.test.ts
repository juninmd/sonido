import { describe, expect, it } from "vitest";
import { lintSource } from "../../cli/lint.mjs";

const rawColor = (code: string, file = "trecho.tsx") =>
  lintSource(code, file)
    .filter((f: { rule: string }) => f.rule === "raw-color")
    .map((f: { message: string }) => f.message);

describe("lint: cor crua só em contexto de cor", () => {
  it("não acusa número com # em texto JSX", () => {
    expect(rawColor("<p>Pedido #123 pronto</p>")).toEqual([]);
    expect(rawColor("<p>Item #abc</p>")).toEqual([]);
    expect(rawColor('<a title="Pedido #123">x</a>')).toEqual([]);
  });

  it("continua pegando hex em propriedade de cor e em style", () => {
    expect(rawColor('<i style={{ color: "#123" }} />')).toEqual([
      "cor crua #123: use var(--sn-color-*), que segue os 10 temas.",
    ]);
    expect(rawColor('const c = { background: "linear-gradient(90deg, #abcdef, #fff)" };')).toHaveLength(2);
    expect(rawColor('<p style="color:#abc">x</p>')).toHaveLength(1);
    expect(rawColor('const accent = "#abc";')).toHaveLength(1);
    expect(rawColor('const order = { id: "#1042" };')).toEqual([]);
  });

  it("ignora tokens var(--sn-*) e comentários", () => {
    expect(rawColor('<i style={{ color: "var(--sn-color-accent)" }} />')).toEqual([]);
    expect(rawColor('// cor antiga: color: "#123"\n<p>ok</p>')).toEqual([]);
  });

  it("CSS continua com a regra antiga (qualquer hex de cor)", () => {
    expect(lintSource(".a { color: #123; }", "a.css").map((f: { rule: string }) => f.rule)).toEqual(["raw-color"]);
    expect(lintSource(".a { color: #1234; }", "a.css").map((f: { rule: string }) => f.rule)).toEqual(["raw-color"]);
    expect(lintSource(".a { color: #12345678; }", "a.css").map((f: { rule: string }) => f.rule)).toEqual(["raw-color"]);
  });
});
