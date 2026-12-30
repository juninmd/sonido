import { describe, expect, it } from "vitest";
import codeBlockCss from "../components/CodeBlock/CodeBlock.css?raw";
import comboboxCss from "../components/Combobox/Combobox.css?raw";
import paletteCss from "../components/CommandPalette/CommandPalette.css?raw";
import commentThreadCss from "../components/CommentThread/CommentThread.css?raw";
import dataTableCss from "../components/DataTable/DataTable.css?raw";
import drawerCss from "../components/Drawer/Drawer.css?raw";
import lyricsCss from "../components/Lyrics/Lyrics.css?raw";
import scrollAreaCss from "../components/ScrollArea/ScrollArea.css?raw";
import selectMenuCss from "../components/SelectMenu/SelectMenu.css?raw";
import sidebarCss from "../components/Sidebar/Sidebar.css?raw";
import themeEditorCss from "../components/ThemeEditor/ThemeEditor.css?raw";
import themeGeneratorCss from "../components/ThemeGenerator/ThemeGenerator.css?raw";
import timePickerCss from "../components/TimePicker/TimePicker.css?raw";
import tipsPanelCss from "../components/TipsPanel/TipsPanel.css?raw";
import virtualListCss from "../components/VirtualList/VirtualList.css?raw";
import wheelPickerCss from "../components/WheelPicker/WheelPicker.css?raw";

// Toda região rolável de componente (overflow auto) reserva a calha da scrollbar:
// com scrollbar clássica a largura útil não pula quando o conteúdo passa a transbordar
// (WCAG de movimento/estabilidade e CLS). Campos de texto ficam de fora de propósito.
// Table também: não tem altura própria, nunca rola na vertical, e a calha virava uma faixa vazia à direita.
const REGIONS: [string, string][] = [
  ["ScrollArea", scrollAreaCss],
  ["DataTable", dataTableCss],
  ["CodeBlock", codeBlockCss],
  ["Combobox", comboboxCss],
  ["SelectMenu", selectMenuCss],
  ["Sidebar", sidebarCss],
  ["CommandPalette", paletteCss],
  ["Drawer", drawerCss],
  ["Lyrics", lyricsCss],
  ["TimePicker", timePickerCss],
  ["VirtualList", virtualListCss],
  ["WheelPicker", wheelPickerCss],
  ["ThemeEditor", themeEditorCss],
  ["ThemeGenerator", themeGeneratorCss],
  ["TipsPanel", tipsPanelCss],
  ["CommentThread", commentThreadCss],
];

describe("scrollbar-gutter estável nas regiões roláveis", () => {
  for (const [name, css] of REGIONS) {
    it(`${name} reserva a calha`, () => {
      expect(css).toContain("scrollbar-gutter: stable");
    });
  }

  it("DataTable só reserva a calha quando rola na vertical (stickyHeader)", () => {
    const wrap = dataTableCss.match(/\.sn-table-wrap\s*\{([^}]*)\}/)?.[1] ?? "";
    const sticky = dataTableCss.match(/\.sn-table-wrap--sticky\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(wrap).not.toContain("scrollbar-gutter");
    expect(sticky).toContain("scrollbar-gutter: stable");
  });
});
