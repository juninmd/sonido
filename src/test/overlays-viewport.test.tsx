import { render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import appHeaderCss from "../components/AppHeader/AppHeader.css?raw";
import bottomNavCss from "../components/BottomNav/BottomNav.css?raw";
import commandPaletteCss from "../components/CommandPalette/CommandPalette.css?raw";
import contextMenuCss from "../components/ContextMenu/ContextMenu.css?raw";
import dialogCss from "../components/Dialog/Dialog.css?raw";
import dockCss from "../components/Dock/Dock.css?raw";
import drawerCss from "../components/Drawer/Drawer.css?raw";
import dropdownMenuCss from "../components/DropdownMenu/DropdownMenu.css?raw";
import floatingHeaderCss from "../components/FloatingHeader/FloatingHeader.css?raw";
import heroCss from "../components/Hero/Hero.css?raw";
import menubarCss from "../components/Menubar/Menubar.css?raw";
import navRailCss from "../components/NavRail/NavRail.css?raw";
import popoverCss from "../components/Popover/Popover.css?raw";
import sidebarCss from "../components/Sidebar/Sidebar.css?raw";
import timePickerCss from "../components/TimePicker/TimePicker.css?raw";
import toastCss from "../components/Toast/Toast.css?raw";
import tooltipCss from "../components/Tooltip/Tooltip.css?raw";
import tourCss from "../components/Tour/Tour.css?raw";
import { usePopoverPosition } from "../utils/usePopoverPosition";

function block(css: string, marker: string): string {
  const start = css.indexOf(marker);
  if (start < 0) return "";
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  return "";
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function domRect({ top, left, width, height }: Rect): DOMRect {
  return {
    x: left,
    y: top,
    top,
    left,
    width,
    height,
    right: left + width,
    bottom: top + height,
    toJSON: () => ({}),
  } as DOMRect;
}

function PositionHarness({ placement = "bottom-start" }: { placement?: "bottom-start" | "top-start" }) {
  const anchor = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const pos = usePopoverPosition(true, anchor, layer, placement);
  return (
    <>
      <div ref={anchor} className="test-anchor" />
      <div ref={layer} className="test-layer" data-top={pos.top} data-left={pos.left} data-side={pos.side} />
    </>
  );
}

function mockLayout(viewport: { width: number; height: number }, anchor: Rect, layer: Rect) {
  Object.defineProperty(window, "innerWidth", { configurable: true, value: viewport.width });
  Object.defineProperty(window, "innerHeight", { configurable: true, value: viewport.height });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.classList.contains("test-anchor")) return domRect(anchor);
    if (this.classList.contains("test-layer")) return domRect(layer);
    return domRect({ top: 0, left: 0, width: 0, height: 0 });
  });
}

const desktop = { width: 1024, height: 768 };

afterEach(() => {
  vi.restoreAllMocks();
  Object.defineProperty(window, "innerWidth", { configurable: true, value: 1024 });
  Object.defineProperty(window, "innerHeight", { configurable: true, value: 768 });
});

describe("usePopoverPosition: clampa dentro da viewport", () => {
  it("não deixa o popover sair por baixo quando não há espaço acima para virar", () => {
    mockLayout(
      { width: 1024, height: 375 },
      { top: 100, left: 20, width: 40, height: 40 },
      { top: 0, left: 0, width: 200, height: 300 },
    );
    const { container } = render(<PositionHarness />);
    const layer = container.querySelector<HTMLElement>(".test-layer") as HTMLElement;
    expect(layer.dataset.side).toBe("bottom");
    expect(layer.dataset.top).toBe("67");
  });

  it("prende no topo (8px) quando o popover é mais alto que a viewport", () => {
    mockLayout(
      { width: 1024, height: 375 },
      { top: 100, left: 20, width: 40, height: 40 },
      { top: 0, left: 0, width: 200, height: 400 },
    );
    const { container } = render(<PositionHarness />);
    const layer = container.querySelector<HTMLElement>(".test-layer") as HTMLElement;
    expect(layer.dataset.side).toBe("bottom");
    expect(layer.dataset.top).toBe("8");
  });

  it("vira para cima e mantém o top dentro da viewport em tela curta", () => {
    mockLayout(
      { width: 1024, height: 375 },
      { top: 250, left: 20, width: 40, height: 40 },
      { top: 0, left: 0, width: 200, height: 100 },
    );
    const { container } = render(<PositionHarness />);
    const layer = container.querySelector<HTMLElement>(".test-layer") as HTMLElement;
    expect(layer.dataset.side).toBe("top");
    expect(layer.dataset.top).toBe("142");
  });

  it("mantém a posição original quando cabe tanto em cima quanto embaixo", () => {
    mockLayout(desktop, { top: 100, left: 20, width: 40, height: 40 }, { top: 0, left: 0, width: 200, height: 120 });
    const { container } = render(<PositionHarness />);
    const layer = container.querySelector<HTMLElement>(".test-layer") as HTMLElement;
    expect(layer.dataset.side).toBe("bottom");
    expect(layer.dataset.top).toBe("148");
    expect(layer.dataset.left).toBe("20");
  });

  it("clampa no topo (8px) em top-start quando a camada é maior que a viewport", () => {
    mockLayout(
      { width: 1024, height: 300 },
      { top: 220, left: 20, width: 40, height: 40 },
      { top: 0, left: 0, width: 200, height: 400 },
    );
    const { container } = render(<PositionHarness placement="top-start" />);
    const layer = container.querySelector<HTMLElement>(".test-layer") as HTMLElement;
    expect(layer.dataset.top).toBe("8");
    expect(Number(layer.dataset.top)).toBeGreaterThanOrEqual(8);
  });
});

describe("overlays ancorados: limite de altura e rolagem", () => {
  it("Popover limita à altura da viewport e rola, inclusive no modo âncora nativa", () => {
    const base = block(popoverCss, ".sn-popover {");
    expect(base).toMatch(/max-height:\s*calc\(100dvh - 16px\)/);
    expect(base).toMatch(/overflow-y:\s*auto/);
    const native = block(popoverCss, ".sn-popover[popover]");
    expect(native).toMatch(/max-height:\s*calc\(100dvh - 16px\)/);
    expect(native).toMatch(/overflow-y:\s*auto/);
    expect(native).not.toMatch(/overflow:\s*visible/);
  });

  it.each([
    ["DropdownMenu", dropdownMenuCss],
    ["ContextMenu", contextMenuCss],
    ["Menubar", menubarCss],
  ])("%s rola e limita o menu à altura da viewport", (_name, css) => {
    const menu = block(css, "__content,");
    expect(menu).toMatch(/max-height:\s*calc\(100dvh - 16px\)/);
    expect(menu).toMatch(/overflow-y:\s*auto/);
  });

  it("TimePicker limita a lista à viewport mantendo o teto de 260px", () => {
    const list = block(timePickerCss, ".sn-timepicker__list {");
    expect(list).toMatch(/max-height:\s*min\(260px,\s*calc\(100dvh - 16px\)\)/);
    expect(list).toMatch(/overflow-y:\s*auto/);
  });

  it("Tour limita o cartão à viewport e rola com overscroll contido", () => {
    const card = block(tourCss, ".sn-tour__card {");
    expect(card).toMatch(/max-height:\s*calc\(100dvh - 16px\)/);
    expect(card).toMatch(/overflow-y:\s*auto/);
    expect(card).toMatch(/overscroll-behavior:\s*contain/);
  });

  it("Tooltip quebra texto longo e não passa da largura da viewport em 320px", () => {
    const bubble = block(tooltipCss, ".sn-tooltip__bubble {");
    expect(bubble).toMatch(/max-width:\s*min\(260px,\s*calc\(100vw - 16px\)\)/);
    expect(bubble).toMatch(/white-space:\s*normal/);
    expect(tooltipCss).not.toMatch(/white-space:\s*nowrap/);
  });
});

describe("casca e navegação: encolhe sem cortar em telas estreitas/baixas", () => {
  it("AppHeader permite encolher navegação e busca em vez de estourar entre 561px e 960px", () => {
    expect(block(appHeaderCss, ".sn-appheader__nav {")).toMatch(/min-width:\s*0/);
    expect(block(appHeaderCss, ".sn-appheader__nav {")).toMatch(/flex:\s*0 1 auto/);
    expect(block(appHeaderCss, ".sn-appheader__links {")).toMatch(/min-width:\s*0/);
    expect(block(appHeaderCss, ".sn-appheader__search {")).toMatch(/flex:\s*0 1/);
  });

  it("FloatingHeader limita o painel móvel à altura da viewport e rola", () => {
    const panel = block(floatingHeaderCss, ".sn-fheader__panel--open {");
    expect(panel).toMatch(/max-height:\s*calc\(100dvh - 80px\)/);
    expect(panel).toMatch(/overflow-y:\s*auto/);
    expect(panel).toMatch(/overscroll-behavior:\s*contain/);
    expect(block(floatingHeaderCss, ".sn-fheader__bar {")).toMatch(/min-width:\s*0/);
  });

  it("Sidebar compacta cabeçalho/rodapé em telas baixas e mantém o conteúdo rolável", () => {
    const short = block(sidebarCss, "@media (max-height: 480px)");
    expect(short).toContain(".sn-sidebar__header");
    expect(short).toContain(".sn-sidebar__footer");
    expect(short).toContain(".sn-sidebar__content");
    expect(short).toMatch(/min-height:\s*0/);
    expect(short).toMatch(/overflow-y:\s*auto/);
    expect(block(sidebarCss, ".sn-sidebar {")).toMatch(/overflow:\s*hidden/);
  });

  it("NavRail rola verticalmente e não passa da altura da viewport", () => {
    const rail = block(navRailCss, ".sn-navrail {");
    expect(rail).toMatch(/max-height:\s*100dvh/);
    expect(rail).toMatch(/overflow-y:\s*auto/);
  });

  it("BottomNav usa reticências para rótulos longos", () => {
    const button = block(bottomNavCss, ".sn-bottomnav button {");
    expect(button).toMatch(/overflow:\s*hidden/);
    expect(button).toMatch(/text-overflow:\s*ellipsis/);
    expect(button).toMatch(/white-space:\s*nowrap/);
  });

  it("Dock estreito rola na horizontal sem espremer os itens", () => {
    const narrow = block(dockCss, "@media (max-width: 480px)");
    expect(narrow).toMatch(/\.sn-dock \{[^}]*overflow-x:\s*auto/);
    expect(narrow).toMatch(/\.sn-dock__slot \{[^}]*flex:\s*none/);
  });

  it("Toast limita a pilha à viewport e não espreme ações/fechar", () => {
    const stack = block(toastCss, ".sn-toasts {");
    expect(stack).toMatch(/max-height:\s*calc\(100dvh - 24px\)/);
    expect(stack).toMatch(/overflow-y:\s*auto/);
    expect(stack).toMatch(/overscroll-behavior:\s*contain/);
    expect(block(toastCss, ".sn-toast__action {")).toMatch(/flex:\s*none/);
    expect(block(toastCss, ".sn-toast__close {")).toMatch(/flex:\s*none/);
  });
});

describe("Dialog, Drawer, CommandPalette e Hero em viewports baixas", () => {
  it("Dialog encolhe e rola no painel base, nas laterais e em xl/full no celular", () => {
    const base = block(dialogCss, ".sn-dialog__panel {");
    expect(base).toMatch(/min-height:\s*0\b/);
    expect(block(dialogCss, ".sn-dialog--flush:not(.sn-dialog--full) .sn-dialog__panel")).toMatch(
      /overflow:\s*hidden auto|overflow-y:\s*auto/,
    );
    const drawer = block(dialogCss, ".sn-dialog--drawer .sn-dialog__panel {");
    expect(drawer).toMatch(/box-sizing:\s*border-box/);
    expect(drawer).toMatch(/max-height:\s*100dvh/);
    expect(drawer).toMatch(/overflow-y:\s*auto/);
    expect(drawer).toMatch(/min-height:\s*0\b/);
    const mobile = block(dialogCss, "@media (max-width: 640px)");
    const mobilePanel = block(mobile, ".sn-dialog--xl .sn-dialog__panel");
    expect(mobilePanel).toMatch(/overflow-y:\s*auto/);
    expect(mobilePanel).toMatch(/min-height:\s*0\b/);
  });

  it("Drawer quebra o rodapé e compacta handle/cabeçalho/rodapé em altura curta", () => {
    const footer = block(drawerCss, ".sn-drawer__footer {");
    expect(footer).toMatch(/flex-wrap:\s*wrap/);
    expect(footer).toMatch(/min-width:\s*0\b/);
    const panel = block(drawerCss, ".sn-drawer__panel {");
    expect(panel).toMatch(/box-sizing:\s*border-box/);
    expect(panel).toMatch(/max-height:\s*100dvh/);
    const short = block(drawerCss, "@media (max-height: 500px)");
    expect(short).not.toBe("");
    for (const part of [".sn-drawer__handle", ".sn-drawer__header", ".sn-drawer__footer"]) {
      expect(short).toContain(part);
    }
    expect(short).toMatch(/padding(?:-[a-z]+)?:\s*[^;]*var\(--sn-space-/);
  });

  it("CommandPalette começa abaixo do topo, limita à viewport e deixa só a lista rolar", () => {
    const palette = block(commandPaletteCss, ".sn-palette {");
    expect(palette).toMatch(/inset-block-start:\s*min\(10dvh,\s*48px\)/);
    expect(palette).toMatch(/inset-block-end:\s*auto/);
    expect(palette).toMatch(/margin-inline:\s*auto/);
    expect(palette).toMatch(/margin-block:\s*0/);
    expect(palette).toMatch(/max-height:\s*calc\(100dvh\s*-\s*32px\)/);
    expect(palette).toMatch(/display:\s*flex/);
    expect(palette).toMatch(/flex-direction:\s*column/);
    expect(block(commandPaletteCss, ".sn-palette:not([open]) {")).toMatch(/display:\s*none/);
    const list = block(commandPaletteCss, ".sn-palette__list {");
    expect(list).toMatch(/flex:\s*1\s+1\s+auto/);
    expect(list).toMatch(/min-height:\s*0\b/);
    expect(list).toMatch(/max-height:\s*min\(56dvh,\s*420px\)/);
    expect(list).toMatch(/overflow-y:\s*auto/);
  });

  it("Hero limita a altura à viewport em telas curtas e nunca deixa um min-height fixo vencer", () => {
    expect(block(heroCss, ".sn-hero {")).toMatch(/min-height:\s*min\(420px,\s*75dvh\)/);
    const short = block(heroCss, "@media (max-height: 768px)");
    expect(block(short, ".sn-hero")).toMatch(/min-height:\s*min\([^;]*70dvh\)/);
    const tiny = block(heroCss, "@media (max-height: 500px)");
    expect(tiny).not.toBe("");
    expect(tiny).toMatch(/(?:--sn-hero-title-(?:base|size)|font-size)\s*:\s*[^;]*min\([^)]*dvh\)/);

    const heights = [...heroCss.matchAll(/\.sn-hero\s*\{([^}]*)\}/g)].flatMap((match) =>
      [...(match[1] ?? "").matchAll(/min-height:\s*([^;]+);?/g)].map((m) => (m[1] ?? "").trim()),
    );
    expect(heights.length).toBeGreaterThan(0);
    for (const value of heights) {
      const fixed = /^(\d+(?:\.\d+)?)px$/.exec(value);
      if (fixed) expect(Number(fixed[1])).toBeLessThanOrEqual(360);
      else expect(value).toMatch(/min\([^)]*dvh\)/);
    }
    // A última declaração vence a cascata em viewports baixas: precisa ser limitada por dvh.
    expect(heights.at(-1)).toMatch(/min\([^)]*dvh\)/);
  });
});
