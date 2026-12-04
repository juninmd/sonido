import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Artwork, Case3D, DropOverlay, ErrorBoundary, FacetList, StatusBanner, TitleBar } from "../index";

afterEach(() => vi.restoreAllMocks());

function Bomb({ on }: { on: boolean }) {
  if (on) throw new Error("boom");
  return <p>ok</p>;
}

describe("ErrorBoundary", () => {
  it("keeps a render error inside the region and retries on demand", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const onError = vi.fn();
    function Host() {
      const [on, setOn] = useState(true);
      return (
        <>
          <p>fora</p>
          <ErrorBoundary onError={onError} onReset={() => setOn(false)}>
            <Bomb on={on} />
          </ErrorBoundary>
        </>
      );
    }
    render(<Host />);
    expect(screen.getByText("fora")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toContain("Esta parte não carregou.");
    expect(onError).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(screen.getByText("ok")).toBeTruthy();
  });

  it("clears the error when a reset key changes", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { rerender } = render(
      <ErrorBoundary resetKeys={["/a"]} fallback={(e) => <p>caiu: {e.message}</p>}>
        <Bomb on />
      </ErrorBoundary>,
    );
    expect(screen.getByText("caiu: boom")).toBeTruthy();
    rerender(
      <ErrorBoundary resetKeys={["/b"]} fallback={(e) => <p>caiu: {e.message}</p>}>
        <Bomb on={false} />
      </ErrorBoundary>,
    );
    expect(screen.getByText("ok")).toBeTruthy();
  });
});

describe("FacetList", () => {
  const facets = Array.from({ length: 9 }, (_, i) => ({ id: `f${i}`, label: i ? `Item ${i}` : "Pokémon", count: i }));

  it("selects one facet and clears it on a second click", () => {
    const onChange = vi.fn();
    const { rerender } = render(<FacetList title="Séries" facets={facets} value={null} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Item 3/ }));
    expect(onChange).toHaveBeenLastCalledWith("f3");
    rerender(<FacetList title="Séries" facets={facets} value="f3" onChange={onChange} />);
    const row = screen.getByRole("button", { name: /Item 3/ });
    expect(row.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(row);
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("searches ignoring accents and shows the empty state", () => {
    render(<FacetList title="Séries" facets={facets} value={null} onChange={() => {}} />);
    const box = screen.getByRole("searchbox");
    fireEvent.change(box, { target: { value: "pokemon" } });
    expect(screen.getAllByRole("button", { pressed: false })).toHaveLength(1);
    fireEvent.change(box, { target: { value: "zzz" } });
    expect(screen.getByText("Nada encontrado")).toBeTruthy();
  });

  it("hides the search box on short lists and renders nothing when empty", () => {
    const { container, rerender } = render(
      <FacetList title="X" facets={facets.slice(0, 3)} value={null} onChange={() => {}} />,
    );
    expect(screen.queryByRole("searchbox")).toBeNull();
    rerender(<FacetList title="X" facets={[]} value={null} onChange={() => {}} />);
    expect(container.innerHTML).toBe("");
  });
});

describe("DropOverlay", () => {
  const drag = (type: string, files: File[] = []) => {
    const e = new Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(e, "dataTransfer", { value: { types: ["Files"], files } });
    act(() => {
      window.dispatchEvent(e);
    });
    return e;
  };

  it("shows while files hover the window and hands over only accepted files", () => {
    const onDrop = vi.fn();
    render(<DropOverlay accept={[".zip", "image/*"]} onDrop={onDrop} />);
    expect(screen.queryByText("Solte os arquivos aqui")).toBeNull();
    drag("dragenter");
    expect(screen.getByText("Solte os arquivos aqui")).toBeTruthy();
    const files = [
      new File(["a"], "rom.ZIP"),
      new File(["b"], "cover.png", { type: "image/png" }),
      new File(["c"], "notes.txt", { type: "text/plain" }),
    ];
    expect(drag("drop", files).defaultPrevented).toBe(true);
    expect(onDrop).toHaveBeenCalledWith([files[0], files[1]]);
    expect(screen.queryByText("Solte os arquivos aqui")).toBeNull();
  });

  it("does not call onDrop when nothing matches, and ignores page events when controlled", () => {
    const onDrop = vi.fn();
    const { rerender } = render(<DropOverlay accept={[".zip"]} onDrop={onDrop} />);
    drag("drop", [new File(["c"], "notes.txt")]);
    expect(onDrop).not.toHaveBeenCalled();
    rerender(<DropOverlay active={false} onDrop={onDrop} />);
    drag("dragenter");
    expect(screen.queryByText("Solte os arquivos aqui")).toBeNull();
    rerender(<DropOverlay active onDrop={onDrop} label="Solte a ROM" />);
    expect(screen.getByText("Solte a ROM")).toBeTruthy();
  });
  it("stays on mid-drag when the parent re-renders with a new but equal accept array", () => {
    const onDrop = vi.fn();
    const { rerender } = render(<DropOverlay accept={[".zip", "image/*"]} onDrop={onDrop} />);
    drag("dragenter");
    expect(screen.getByText("Solte os arquivos aqui")).toBeTruthy();
    rerender(<DropOverlay accept={[".zip", "image/*"]} onDrop={onDrop} />);
    expect(screen.getByText("Solte os arquivos aqui")).toBeTruthy();
    drag("drop", [new File(["a"], "rom.zip")]);
    expect(onDrop).toHaveBeenCalledOnce();
  });

  it("does not stay stuck on after being disabled mid-drag", () => {
    const { rerender } = render(<DropOverlay />);
    drag("dragenter");
    expect(screen.getByText("Solte os arquivos aqui")).toBeTruthy();
    rerender(<DropOverlay disabled />);
    rerender(<DropOverlay />);
    expect(screen.queryByText("Solte os arquivos aqui")).toBeNull();
  });
});

describe("Case3D", () => {
  it("rotates with the arrow keys as a slider", () => {
    render(<Case3D label="Caixa" front="capa" interactive defaultAngle={0} />);
    const slider = screen.getByRole("slider", { name: "Caixa" });
    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(slider.getAttribute("aria-valuenow")).toBe("345");
    fireEvent.keyDown(slider, { key: "End" });
    expect(slider.getAttribute("aria-valuenow")).toBe("180");
  });

  it("is a static image when not interactive", () => {
    render(<Case3D label="Caixa" front="capa" />);
    expect(screen.getByRole("img", { name: "Caixa" })).toBeTruthy();
    expect(screen.queryByRole("slider")).toBeNull();
  });
});

describe("TitleBar", () => {
  it("wires window controls and resize edges only when not maximized", () => {
    const onToggle = vi.fn();
    const onResize = vi.fn();
    const { container, rerender } = render(
      <TitleBar title="App" onToggleMaximize={onToggle} onClose={() => {}} onResizeStart={onResize} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Maximizar" }));
    expect(onToggle).toHaveBeenCalledOnce();
    expect(screen.queryByRole("button", { name: "Minimizar" })).toBeNull();
    const edge = container.querySelector(".sn-titlebar__edge--north")!;
    fireEvent.pointerDown(edge, { button: 0 });
    expect(onResize).toHaveBeenCalledWith("North", expect.anything());
    rerender(<TitleBar title="App" maximized onToggleMaximize={onToggle} onResizeStart={onResize} />);
    expect(screen.getByRole("button", { name: "Restaurar" })).toBeTruthy();
    expect(container.querySelector(".sn-titlebar__edge")).toBeNull();
  });
});

describe("StatusBanner", () => {
  it("uses alert only for danger and hides with show=false", () => {
    const { rerender } = render(<StatusBanner>Sem conexão</StatusBanner>);
    expect(screen.getByRole("status").textContent).toBe("Sem conexão");
    rerender(<StatusBanner tone="danger">Falhou</StatusBanner>);
    expect(screen.getByRole("alert")).toBeTruthy();
    rerender(<StatusBanner show={false}>x</StatusBanner>);
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("Artwork fit=contain", () => {
  it("shows the whole art over a blurred copy once it loads", () => {
    const { container } = render(<Artwork title="Jogo" src="/a.png" fit="contain" />);
    expect(container.querySelector(".sn-artwork--contain")).toBeTruthy();
    expect(container.querySelector(".sn-artwork__backdrop")).toBeNull();
    fireEvent.load(container.querySelector(".sn-artwork__img")!);
    const backdrop = container.querySelector(".sn-artwork__backdrop")!;
    expect(backdrop.getAttribute("src")).toBe("/a.png");
    expect(backdrop.getAttribute("alt")).toBe("");
  });
});
