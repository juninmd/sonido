import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { createPortal } from "react-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CommandPalette,
  CommentThread,
  DataTable,
  Drawer,
  FilterMenu,
  Lightbox,
  MediaControls,
  Menubar,
  NavigationMenu,
  Resizable,
  SlideButton,
  Slider,
  TagInput,
  WheelPicker,
} from "..";

// O do jsdom recusa ponteiros que não vieram de um toque real.
Element.prototype.setPointerCapture = vi.fn();

afterEach(() => vi.useRealTimers());

const photos = [{ url: "a.png" }, { url: "b.png" }, { url: "c.png" }];

describe("Lightbox", () => {
  function Page({ onClose = () => {} }: { onClose?: () => void }) {
    const [open, setOpen] = useState(false);
    const [, tick] = useState(0);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Abrir
        </button>
        <button type="button" onClick={() => tick((n) => n + 1)}>
          Render
        </button>
        {open && (
          <Lightbox
            label="Fotos"
            images={photos}
            onClose={() => {
              onClose();
              setOpen(false);
            }}
          />
        )}
      </>
    );
  }

  it("devolve o foco a quem abriu, mesmo que o app renderize de novo no meio", () => {
    render(<Page />);
    screen.getByText("Abrir").focus();
    fireEvent.click(screen.getByText("Abrir"));
    const next = screen.getByRole("button", { name: "Próxima imagem" });
    next.focus();
    fireEvent.click(screen.getByText("Render"));
    expect(next).toHaveFocus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByText("Abrir")).toHaveFocus();
  });

  it("o botão Fechar avisa uma vez só", () => {
    const onClose = vi.fn();
    render(<Page onClose={onClose} />);
    fireEvent.click(screen.getByText("Abrir"));
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("deixa Alt+← para o navegador", () => {
    render(<Lightbox label="Fotos" images={photos} onClose={() => {}} />);
    expect(fireEvent.keyDown(window, { key: "ArrowLeft", altKey: true })).toBe(true);
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
  });
});

describe("FilterMenu", () => {
  const groups = [
    {
      id: "cor",
      label: "Cor",
      options: [
        { id: "a", label: "Azul" },
        { id: "v", label: "Verde" },
      ],
    },
  ];

  it("remover chips mantém o foco no painel", () => {
    render(<FilterMenu groups={groups} defaultValue={{ cor: ["a", "v"] }} />);
    const remove = (name: RegExp) => screen.getByRole("button", { name });
    remove(/Azul/).focus();
    fireEvent.click(remove(/Azul/));
    expect(remove(/Verde/)).toHaveFocus();
    fireEvent.click(remove(/Verde/));
    expect(document.activeElement).toHaveClass("sn-filtermenu__group");
  });

  it("Limpar tudo também", () => {
    render(<FilterMenu groups={groups} defaultValue={{ cor: ["a"] }} />);
    const clear = screen.getByRole("button", { name: "Limpar tudo" });
    clear.focus();
    fireEvent.click(clear);
    expect(document.activeElement).toHaveClass("sn-filtermenu__group");
  });
});

describe("CommandPalette", () => {
  it("a busca não repete o título do grupo", () => {
    const cmd = (id: string, label: string, group: string) => ({ id, label, group, run: () => {} });
    render(
      <CommandPalette
        open
        onClose={() => {}}
        commands={[
          cmd("1", "Tema claro", "Tema"),
          cmd("2", "Ir para temas", "Navegar"),
          cmd("3", "Alterar o tema do sistema", "Tema"),
          cmd("4", "Tem mais algo", "Tema"),
        ]}
      />,
    );
    fireEvent.change(screen.getByRole("combobox", { hidden: true }), { target: { value: "tem" } });
    const heads = [...document.querySelectorAll(".sn-palette__group")].map((g) => g.textContent);
    expect(document.querySelectorAll('[role="option"]')).toHaveLength(4);
    expect([...heads].sort()).toEqual(["Navegar", "Tema"]);
  });
});

describe("toque nos menus de barra", () => {
  // Num toque o navegador manda pointerenter e, em seguida, click no mesmo botão.
  const tap = (el: Element) => {
    const enter = createEvent.pointerOver(el);
    Object.defineProperty(enter, "pointerType", { value: "touch" });
    fireEvent(el, enter);
    fireEvent.click(el);
  };

  it("NavigationMenu: tocar em outro item abre o painel dele", () => {
    render(
      <NavigationMenu defaultValue="a">
        <NavigationMenu.List>
          {["a", "b"].map((v) => (
            <NavigationMenu.Item key={v} value={v}>
              <NavigationMenu.Trigger>Item {v}</NavigationMenu.Trigger>
              <NavigationMenu.Content>Painel {v}</NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
      </NavigationMenu>,
    );
    tap(screen.getByText("Item b"));
    expect(screen.getByText("Painel b")).toBeInTheDocument();
  });

  it("Menubar: idem", () => {
    render(
      <Menubar defaultValue="a">
        {["a", "b"].map((v) => (
          <Menubar.Menu key={v} value={v}>
            <Menubar.Trigger>Menu {v}</Menubar.Trigger>
            <Menubar.Content>
              <Menubar.Item>Opção {v}</Menubar.Item>
            </Menubar.Content>
          </Menubar.Menu>
        ))}
      </Menubar>,
    );
    tap(screen.getByText("Menu b"));
    expect(screen.getByText("Opção b")).toBeInTheDocument();
  });
});

describe("DataTable com onRowClick", () => {
  it("o clique num controle da célula, ou num menu dela em portal, não conta como clique na linha", () => {
    const onRowClick = vi.fn();
    const cell = (extra: ReactNode) => (
      <>
        <span>Ana</span>
        <button type="button">Excluir</button>
        {extra}
      </>
    );
    render(
      <DataTable
        label="Pessoas"
        rows={[{ id: "1" }]}
        rowKey={(r) => r.id}
        onRowClick={onRowClick}
        columns={[
          { key: "n", label: "Nome", render: () => cell(createPortal(<div>Item do menu</div>, document.body)) },
        ]}
      />,
    );
    fireEvent.click(screen.getByText("Excluir"));
    fireEvent.click(screen.getByText("Item do menu"));
    expect(onRowClick).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("Ana"));
    expect(onRowClick).toHaveBeenCalledTimes(1);
  });
});

describe("gestos", () => {
  it("Drawer: quando o navegador assume o toque para rolar, a gaveta fica como estava", () => {
    const onOpenChange = vi.fn();
    const onSnapChange = vi.fn();
    render(
      <Drawer defaultOpen onOpenChange={onOpenChange} onSnapChange={onSnapChange}>
        <Drawer.Content>Conteúdo</Drawer.Content>
      </Drawer>,
    );
    const panel = document.querySelector(".sn-drawer__panel") as HTMLElement;
    fireEvent.pointerDown(panel, { clientY: 100 });
    fireEvent.pointerMove(panel, { clientY: 300 });
    fireEvent.pointerCancel(panel, { clientY: 300 });
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(onSnapChange).not.toHaveBeenCalled();
    expect(panel).not.toHaveClass("sn-drawer__panel--drag");
  });

  it("SlideButton: clicar no fim do trilho não confirma; deslizar confirma", () => {
    const onConfirm = vi.fn();
    render(<SlideButton label="Pagar" onConfirm={onConfirm} />);
    const slider = screen.getByRole("slider");
    slider.getBoundingClientRect = () => ({ left: 0, right: 300, width: 300 }) as DOMRect;
    const slide = (from: number) => {
      fireEvent.pointerDown(slider, { clientX: from });
      fireEvent.change(slider, { target: { value: "100" } });
      fireEvent.pointerUp(slider);
    };
    slide(290);
    expect(onConfirm).not.toHaveBeenCalled();
    slide(20);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("WheelPicker: duas colunas girando juntas não desfazem uma à outra", () => {
    vi.useFakeTimers();
    function Time() {
      const [value, setValue] = useState(["1", "1"]);
      return (
        <>
          <output>{value.join(":")}</output>
          <WheelPicker
            label="Hora"
            value={value}
            onChange={setValue}
            columns={["H", "M"].map((label) => ({ label, options: ["1", "2"] }))}
          />
        </>
      );
    }
    render(<Time />);
    act(() => vi.advanceTimersByTime(400));
    const lists = screen.getAllByRole("listbox");
    for (const list of lists) {
      [...list.children].forEach((o, i) => {
        Object.defineProperty(o, "offsetTop", { value: i * 40 });
        Object.defineProperty(o, "offsetHeight", { value: 40 });
      });
      list.scrollTop = 60;
    }
    fireEvent.scroll(lists[0] as HTMLElement);
    act(() => vi.advanceTimersByTime(30));
    fireEvent.scroll(lists[1] as HTMLElement);
    act(() => vi.advanceTimersByTime(60));
    act(() => vi.advanceTimersByTime(60));
    expect(screen.getByText("2:2")).toBeInTheDocument();
  });
});

describe("entradas no limite", () => {
  it("TagInput: a vírgula do teclado de celular, que só chega pelo texto, fecha o chip", () => {
    const onChange = vi.fn();
    render(<TagInput label="Tags" onChange={onChange} validate={(t) => t.length > 1 || "curto"} />);
    const input = screen.getByLabelText("Tags") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ana," } });
    expect(onChange).toHaveBeenLastCalledWith(["ana"]);
    expect(input.value).toBe("");
    fireEvent.change(input, { target: { value: "x," } });
    expect(input.value).toBe("x");
    expect(screen.getByText("curto")).toBeInTheDocument();
  });

  it("Slider com min igual a max não gera NaN no trilho", () => {
    const { container } = render(<Slider label="Volume" value={0} min={0} max={0} onChange={() => {}} />);
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue("--sn-pct")).toBe("0%");
  });

  it("CommentThread: o Enter que confirma a composição não envia", () => {
    const onReply = vi.fn();
    render(<CommentThread messages={[]} currentUser={{ name: "Ana" }} onReply={onReply} />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "こんにちは" } });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(onReply).not.toHaveBeenCalled();
  });

  it("Resizable: painel que entra depois ganha tamanho", () => {
    const group = (third: boolean) => (
      <Resizable>
        <Resizable.Panel>A</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel>B</Resizable.Panel>
        {third && <Resizable.Handle />}
        {third && <Resizable.Panel>C</Resizable.Panel>}
      </Resizable>
    );
    const { rerender } = render(group(false));
    rerender(group(true));
    expect(Number(screen.getByText("C").style.flexGrow)).toBeCloseTo(33.3, 0);
  });

  it("MediaControls mostra horas em mídia longa", () => {
    render(
      <MediaControls
        status="paused"
        title="Filme"
        time={{ current: 3725, duration: 7200 }}
        onSeek={() => {}}
        onPlayPause={() => {}}
      />,
    );
    expect(screen.getByText("1:02:05")).toBeInTheDocument();
    expect(screen.getByText("2:00:00")).toBeInTheDocument();
  });
});
