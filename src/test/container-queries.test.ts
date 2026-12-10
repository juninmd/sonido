import { describe, expect, it } from "vitest";
import alertDialogCss from "../components/AlertDialog/AlertDialog.css?raw";
import bentoCss from "../components/Bento/Bento.css?raw";
import dockCss from "../components/Dock/Dock.css?raw";
import heroCss from "../components/Hero/Hero.css?raw";
import kvCss from "../components/KeyValueList/KeyValueList.css?raw";
import lyricsCss from "../components/Lyrics/Lyrics.css?raw";
import pageheadCss from "../components/PageHeader/PageHeader.css?raw";
import sortableCss from "../components/SortableList/SortableList.css?raw";
import themeEditorCss from "../components/ThemeEditor/ThemeEditor.css?raw";

// Componentes cujas regras estreitas estilizam descendentes viram por container: a mesma
// peça empilha na barra lateral de 340px de uma janela de 1280px, não só no celular.
// Quem estiliza a si mesmo (Bento, Hero, ThemeEditor) ou é fixed (Dock) segue na viewport.
const CONVERTED: [string, string, string][] = [
  ["AlertDialog", alertDialogCss, ".sn-alert-dialog"],
  ["KeyValueList", kvCss, ".sn-kv"],
  ["Lyrics", lyricsCss, ".sn-lyrics"],
  ["PageHeader", pageheadCss, ".sn-pagehead"],
  ["SortableList", sortableCss, ".sn-sortable"],
];

describe("container queries em vez de viewport", () => {
  for (const [name, css, root] of CONVERTED) {
    it(`${name}: raiz é container e zeroza @media de largura`, () => {
      expect(css).toContain("container-type: inline-size");
      expect(css).toContain(root);
      expect(css).toMatch(/@container \(max-width:/);
      expect(css).not.toMatch(/@media \(max-width:/);
    });
  }

  it("Bento, Hero e ThemeEditor seguem em @media: a regra estreita estiliza o próprio elemento", () => {
    for (const css of [bentoCss, heroCss, themeEditorCss]) {
      expect(css).toMatch(/@media \(max-width:/);
      expect(css).not.toContain("container-type: inline-size");
    }
  });

  it("Dock segue em @media: a raiz é fixed e containment prenderia os descendentes", () => {
    expect(dockCss).toMatch(/@media \(max-width:/);
    expect(dockCss).not.toContain("container-type: inline-size");
  });
});
