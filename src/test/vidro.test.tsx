import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BrandReveal,
  CardStack,
  DeviceFrame,
  FloatingHeader,
  Lens,
  RadialMenu,
  ScrollArea,
  SegmentedControl,
  Surface,
  SwipeRow,
  WheelPicker,
} from "..";

afterEach(() => vi.useRealTimers());

describe("Surface", () => {
  it("aplica profundidade, tinta e asChild", () => {
    render(
      <Surface depth="recessed" tone="aqua" asChild>
        <section aria-label="Poço">x</section>
      </Surface>,
    );
    const el = screen.getByRole("region", { name: "Poço" });
    expect(el).toHaveClass("sn-surface", "sn-surface--recessed", "sn-surface--tinted");
    expect(el.style.getPropertyValue("--sn-surface-tone")).toContain("--sn-color-aqua");
  });
});

describe("ScrollArea", () => {
  it("é uma região nomeada e focável", () => {
    render(<ScrollArea label="Fila">conteúdo</ScrollArea>);
    const r = screen.getByRole("region", { name: "Fila" });
    expect(r).toHaveAttribute("tabindex", "0");
  });
});

describe("SegmentedControl", () => {
  function Demo() {
    const [v, setV] = useState("b");
    return (
      <SegmentedControl
        label="Período"
        value={v}
        onChange={setV}
        options={[
          { value: "a", label: "Dia" },
          { value: "b", label: "Semana" },
          { value: "c", label: "Mês", disabled: true },
          { value: "d", label: "Ano" },
        ]}
      />
    );
  }
  it("setas trocam, pulam desabilitadas e mantêm foco itinerante", () => {
    render(<Demo />);
    const semana = screen.getByRole("radio", { name: "Semana" });
    expect(semana).toHaveAttribute("aria-checked", "true");
    expect(semana).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(semana, { key: "ArrowRight" });
    const ano = screen.getByRole("radio", { name: "Ano" });
    expect(ano).toHaveAttribute("aria-checked", "true");
    expect(ano).toHaveFocus();
    fireEvent.keyDown(ano, { key: "Home" });
    expect(screen.getByRole("radio", { name: "Dia" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("FloatingHeader", () => {
  it("abre o menu compacto e fecha com Esc devolvendo o foco", () => {
    render(<FloatingHeader brand="Sonido" links={[{ label: "Blocos", href: "#b", current: true }]} />);
    expect(screen.getByRole("navigation", { name: "Principal" })).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const current = screen.getAllByRole("link", { name: "Blocos" });
    expect(current[0]).toHaveAttribute("aria-current", "page");
    fireEvent.keyDown(current[1] as HTMLElement, { key: "Escape" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(btn).toHaveFocus();
  });
});

describe("Lens", () => {
  it("tem rótulo, esconde a cópia ampliada e anuncia o zoom", () => {
    vi.useFakeTimers();
    render(
      <Lens>
        <p>Gráfico</p>
      </Lens>,
    );
    const lens = screen.getByRole("button", { name: /Lupa/ });
    act(() => {
      vi.runAllTimers();
    });
    expect(document.querySelector(".sn-lens > .sn-lens__content p")).toBeVisible();
    expect(document.querySelector(".sn-lens__zoomed p")?.textContent).toBe("Gráfico");
    fireEvent.keyDown(lens, { key: "+" });
    expect(screen.getByText("Zoom 2.5x")).toBeInTheDocument();
  });
});

describe("DeviceFrame", () => {
  it("com label vira imagem; sem label o conteúdo segue navegável", () => {
    const { rerender } = render(
      <DeviceFrame device="phone" label="Painel no celular">
        <button type="button">Abrir</button>
      </DeviceFrame>,
    );
    expect(screen.getByRole("img", { name: "Painel no celular" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Abrir" })).toBeNull();
    rerender(
      <DeviceFrame device="laptop">
        <button type="button">Abrir</button>
      </DeviceFrame>,
    );
    expect(screen.getByRole("button", { name: "Abrir" })).toBeInTheDocument();
  });
});

describe("BrandReveal", () => {
  it("anuncia o nome e chama onDone", () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    render(<BrandReveal label="Sonido" mark="S" duration={500} onDone={onDone} />);
    expect(screen.getByRole("img", { name: "Sonido" })).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(onDone).toHaveBeenCalledOnce();
  });
});

describe("SwipeRow", () => {
  it("o botão ⋯ abre as ações, que ficam fora do Tab quando fechadas", () => {
    const onSelect = vi.fn();
    const { container } = render(
      <SwipeRow itemLabel="Marina" actions={[{ label: "Arquivar", onSelect }]}>
        Marina
      </SwipeRow>,
    );
    const actions = container.querySelector(".sn-swipe__actions") as HTMLElement;
    expect(actions).toHaveAttribute("inert");
    const more = screen.getByRole("button", { name: "Mais ações para Marina" });
    fireEvent.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    expect(actions).not.toHaveAttribute("inert");
    fireEvent.click(screen.getByRole("button", { name: "Arquivar" }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(more).toHaveAttribute("aria-expanded", "false");
  });
});

describe("SwipeRow em RTL", () => {
  // O delta vem do dedo; o CSS espelha a transformação em [dir="rtl"]. O JS precisa inverter o sinal
  // uma única vez, senão a linha anda contra o dedo (ou não revela as ações).
  // Sem soltar: o pointerUp fecha/abre a linha e zera o dx que estamos medindo.
  function drag(container: HTMLElement, from: number, to: number) {
    const row = container.querySelector(".sn-swipe__row") as HTMLElement;
    fireEvent.pointerDown(row, { clientX: from, pointerId: 1 });
    fireEvent.pointerMove(row, { clientX: to, pointerId: 1 });
  }
  const offsetOf = (el: HTMLElement) =>
    el.closest<HTMLElement>('[data-slot="swipe-row"]')?.style.getPropertyValue("--sn-swipe-dx");

  it("LTR: arrastar para a esquerda revela as ações (dx negativo)", () => {
    const { container } = render(
      <SwipeRow itemLabel="Marina" actions={[{ label: "Arquivar", onSelect: vi.fn() }]}>
        Marina
      </SwipeRow>,
    );
    drag(container, 300, 200);
    expect(offsetOf(container.querySelector(".sn-swipe__row") as HTMLElement)).toBe("-100px");
  });

  it("RTL: arrastar para a direita revela as ações (o JS inverte o sinal, o CSS espelha de novo)", () => {
    const { container } = render(
      <div dir="rtl">
        <SwipeRow itemLabel="Marina" actions={[{ label: "Arquivar", onSelect: vi.fn() }]}>
          Marina
        </SwipeRow>
      </div>,
    );
    drag(container, 200, 300);
    expect(offsetOf(container.querySelector(".sn-swipe__row") as HTMLElement)).toBe("-100px");
  });

  it("RTL: arrastar para a esquerda (contra o gesto de revelar) não revela", () => {
    const { container } = render(
      <div dir="rtl">
        <SwipeRow itemLabel="Marina" actions={[{ label: "Arquivar", onSelect: vi.fn() }]}>
          Marina
        </SwipeRow>
      </div>,
    );
    drag(container, 300, 200);
    expect(offsetOf(container.querySelector(".sn-swipe__row") as HTMLElement)).toBe("0px");
  });
});

describe("CardStack", () => {
  it("salva, pula, anuncia e desfaz", () => {
    vi.useFakeTimers();
    const onDecide = vi.fn();
    render(
      <CardStack
        label="Álbuns"
        items={["Vidro", "Coral"]}
        getLabel={(a) => a}
        renderItem={(a) => <span>{a}</span>}
        onDecide={onDecide}
      />,
    );
    expect(screen.getByRole("article", { name: "Vidro" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onDecide).toHaveBeenCalledWith("Vidro", "save");
    expect(screen.getByText("Salvo: Vidro")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    const top = screen.getByRole("article", { name: "Coral" });
    fireEvent.keyDown(top, { key: "ArrowLeft" });
    expect(onDecide).toHaveBeenLastCalledWith("Coral", "skip");
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByText("Você viu todos os cartões.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salvar" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(screen.getByRole("article", { name: "Coral" })).toBeInTheDocument();
  });
});

describe("RadialMenu foco", () => {
  function Demo() {
    const [open, setOpen] = useState(false);
    return (
      <RadialMenu
        open={open}
        onClose={() => setOpen(false)}
        items={[
          { key: "a", label: "Ação A", icon: "A", onSelect: vi.fn() },
          { key: "b", label: "Ação B", icon: "B", onSelect: vi.fn() },
        ]}
        hub={
          <button type="button" onClick={() => setOpen(true)}>
            Abrir
          </button>
        }
      />
    );
  }

  it("ao fechar, devolve o foco ao elemento que o tinha ao abrir (e não ao body)", () => {
    render(<Demo />);
    const hub = screen.getByRole("button", { name: "Abrir" });
    hub.focus();
    fireEvent.click(hub);
    expect(screen.getByRole("menuitem", { name: /Ação A/ })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(hub).toHaveFocus();
  });

  it("escolher um item também devolve o foco ao gatilho", () => {
    render(<Demo />);
    const hub = screen.getByRole("button", { name: "Abrir" });
    hub.focus();
    fireEvent.click(hub);
    fireEvent.click(screen.getByRole("menuitem", { name: /Ação B/ }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(hub).toHaveFocus();
  });
});

describe("CardStack durante a animação", () => {
  it("desfazer fica bloqueado enquanto o cartão sai (220ms) e não corrompe o histórico", () => {
    vi.useFakeTimers();
    render(
      <CardStack
        label="Álbuns"
        items={["Vidro", "Coral", "Neve"]}
        getLabel={(a) => a}
        renderItem={(a) => <span>{a}</span>}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByRole("article", { name: "Coral" })).toBeInTheDocument();

    // Pular Coral: o cartão começa a sair. Durante a animação o desfazer não pode agir.
    fireEvent.click(screen.getByRole("button", { name: "Pular" }));
    const undo = screen.getByRole("button", { name: "Desfazer" });
    expect(undo).toBeDisabled();
    fireEvent.click(undo);
    act(() => {
      vi.advanceTimersByTime(300);
    });

    // Pilha avançou uma vez por decisão, sem voltar: Neve é o topo, Vidro e Coral já foram decididos.
    expect(screen.getByRole("article", { name: "Neve" })).toBeInTheDocument();
    expect(screen.queryByRole("article", { name: "Coral" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pular" }));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByText("Você viu todos os cartões.")).toBeInTheDocument();

    // Desfazer depois da animação volta exatamente uma decisão (Neve).
    fireEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(screen.getByRole("article", { name: "Neve" })).toBeInTheDocument();
  });
});

describe("WheelPicker", () => {
  function Demo() {
    const [v, setV] = useState(["21", "30"]);
    return (
      <WheelPicker
        label="Horário"
        value={v}
        onChange={setV}
        separator=":"
        columns={[
          { label: "Hora", options: ["20", "21", "22"] },
          { label: "Minuto", options: ["00", "30"] },
        ]}
      />
    );
  }
  it("setas e Home mudam a coluna e o item ativo", () => {
    render(<Demo />);
    const hora = screen.getByRole("listbox", { name: "Hora" });
    expect(screen.getByRole("option", { name: "21", selected: true })).toBeInTheDocument();
    fireEvent.keyDown(hora, { key: "ArrowDown" });
    const sel = screen.getByRole("option", { name: "22", selected: true });
    expect(hora).toHaveAttribute("aria-activedescendant", sel.id);
    fireEvent.keyDown(hora, { key: "Home" });
    expect(screen.getByRole("option", { name: "20", selected: true })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "30", selected: true })).toBeInTheDocument();
  });
});
