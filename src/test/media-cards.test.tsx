import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, Card, Carousel, Hero, PosterCard, ProgressBar } from "../index";

afterEach(() => vi.restoreAllMocks());

describe("PosterCard modo seleção", () => {
  it("a caixa nativa tem o nome do título e reflete o estado controlado", () => {
    render(<PosterCard title="Duas Luas" selectable selected onSelectedChange={() => {}} />);
    const box = screen.getByRole("checkbox", { name: "Duas Luas" });
    expect(box).toBeChecked();
  });

  it("marcar a caixa informa o novo estado", () => {
    const onChange = vi.fn();
    render(<PosterCard title="Duas Luas" selectable selected={false} onSelectedChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Duas Luas" }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("tocar no cartão inteiro alterna a marca, sem abrir o item", () => {
    const onChange = vi.fn();
    const onOpen = vi.fn();
    render(<PosterCard title="Duas Luas" selectable selected={false} onSelectedChange={onChange} onOpen={onOpen} />);
    fireEvent.click(screen.getByText("Duas Luas"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(onOpen).not.toHaveBeenCalled();
  });

  it("não aninha botão nem link dentro do cartão marcável", () => {
    const { container } = render(<PosterCard title="Duas Luas" selectable onSelectedChange={() => {}} />);
    expect(container.querySelector("label button, label a, button input, a input")).toBeNull();
  });

  it("controlado: sem mudar o estado, a caixa volta ao valor de `selected`", () => {
    function Host() {
      const [on, setOn] = useState(false);
      return <PosterCard title="Duas Luas" selectable selected={on} onSelectedChange={setOn} />;
    }
    render(<Host />);
    const box = screen.getByRole("checkbox", { name: "Duas Luas" });
    fireEvent.click(box);
    expect(box).toBeChecked();
  });
});

describe("PosterCard rank e ações", () => {
  it("mostra o número de ranking sobre a arte", () => {
    const { container } = render(<PosterCard title="Duas Luas" rank={3} onOpen={() => {}} />);
    expect(container.querySelector(".sn-poster-card__art .sn-poster-card__rank")).toHaveTextContent("3");
    expect(container.querySelector(".sn-poster-card--ranked")).not.toBeNull();
  });

  it("ações ficam fora do link: o botão não aninha no cartão", () => {
    const onRemove = vi.fn();
    render(
      <PosterCard
        title="Duas Luas"
        href="/titulo/2"
        actions={
          <Button size="sm" onClick={onRemove}>
            Remover
          </Button>
        }
      />,
    );
    const link = screen.getByRole("link", { name: /Duas Luas/ });
    const remove = screen.getByRole("button", { name: "Remover" });
    expect(link).not.toContainElement(remove);
    fireEvent.click(remove);
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("ações aparecem sob a capa mesmo sem hover (sem classe de hover)", () => {
    const { container } = render(
      <PosterCard title="Duas Luas" onOpen={() => {}} actions={<button type="button">Visto</button>} />,
    );
    const frame = container.querySelector(".sn-poster-card__frame") as HTMLElement;
    const actions = frame.querySelector(".sn-poster-card__actions") as HTMLElement;
    const art = frame.querySelector(".sn-poster-card__art") as HTMLElement;
    expect(art.compareDocumentPosition(actions) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("button", { name: "Visto" })).toBeInTheDocument();
  });

  it("ratio wide põe nome e fatos abaixo da capa", () => {
    const { container } = render(<PosterCard title="Duas Luas" meta="T2 · E4" ratio="wide" onOpen={() => {}} />);
    const root = container.querySelector(".sn-poster-card--wide");
    expect(root).not.toBeNull();
    const art = root?.querySelector(".sn-poster-card__art") as HTMLElement;
    const meta = screen.getByText("T2 · E4");
    expect(art.compareDocumentPosition(meta) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe("Card href e como", () => {
  it("com href, o conteúdo é o link e as ações ficam fora dele", () => {
    render(
      <Card href="/licao/3" actions={<Button size="sm">Remover</Button>}>
        <span>Lição 3</span>
      </Card>,
    );
    const link = screen.getByRole("link", { name: "Lição 3" });
    expect(link).toHaveAttribute("href", "/licao/3");
    expect(link).not.toContainElement(screen.getByRole("button", { name: "Remover" }));
  });

  it("sem href não cria link", () => {
    render(<Card>Só texto</Card>);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("as=fieldset renderiza fieldset com a classe do cartão", () => {
    const { container } = render(
      <Card as="fieldset">
        <legend>Lembretes</legend>
      </Card>,
    );
    const fs = container.querySelector("fieldset.sn-card");
    expect(fs).not.toBeNull();
  });

  it("interactive continua elevando, e o cartão com href também recebe a classe", () => {
    const { container, rerender } = render(<Card interactive>x</Card>);
    expect(container.querySelector(".sn-card")).toHaveClass("sn-card--interactive");
    rerender(<Card href="/x">x</Card>);
    expect(container.querySelector(".sn-card")).toHaveClass("sn-card--interactive", "sn-card--linked");
  });

  it("tilt segue o ponteiro com mouse e grava as variáveis de inclinação", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
    } as DOMRect);
    const { container } = render(<Card tilt>x</Card>);
    const el = container.querySelector(".sn-card") as HTMLElement;
    expect(el).toHaveClass("sn-card--tilt");
    fireEvent.pointerMove(el, { clientX: 200, clientY: 0, pointerType: "mouse" });
    expect(el.style.getPropertyValue("--sn-ry")).toBe("3.00deg");
    expect(el.style.getPropertyValue("--sn-rx")).toBe("3.00deg");
    fireEvent.pointerLeave(el);
    expect(el.style.getPropertyValue("--sn-ry")).toBe("");
  });
});

describe("Hero paginação", () => {
  it("mostra um ponto por slide com aria-current no atual e troca pelo clique", () => {
    const onChange = vi.fn();
    render(<Hero title="Duna" slides={3} slideIndex={1} onSlideChange={onChange} />);
    const dots = screen.getAllByRole("button", { name: /Página \d/ });
    expect(dots).toHaveLength(3);
    expect(dots[1]).toHaveAttribute("aria-current", "true");
    expect(dots[0]).not.toHaveAttribute("aria-current");
    fireEvent.click(dots[2]);
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("setas trocam de slide e desabilitam nas pontas", () => {
    const onChange = vi.fn();
    const { rerender } = render(<Hero title="Duna" slides={2} slideIndex={0} arrows onSlideChange={onChange} />);
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Próximo" }));
    expect(onChange).toHaveBeenCalledWith(1);
    rerender(<Hero title="Duna" slides={2} slideIndex={1} arrows onSlideChange={onChange} />);
    expect(screen.getByRole("button", { name: "Próximo" })).toBeDisabled();
  });

  it("dots={false} esconde os pontos e sem slides não há paginação", () => {
    const { rerender } = render(<Hero title="Duna" slides={3} dots={false} arrows />);
    expect(screen.queryAllByRole("button", { name: /Página \d/ })).toHaveLength(0);
    rerender(<Hero title="Duna" />);
    expect(screen.queryByRole("button", { name: /Página \d/ })).toBeNull();
  });

  it("ambient com backdrop acende o halo; sem backdrop não há halo", () => {
    const { container, rerender } = render(<Hero title="Duna" backdrop="/capa.jpg" ambient />);
    expect(container.querySelector(".sn-hero__halo img")).toHaveAttribute("src", "/capa.jpg");
    rerender(<Hero title="Duna" ambient />);
    expect(container.querySelector(".sn-hero__halo")).toBeNull();
  });
});

describe("Carousel rail e vazio", () => {
  it("rail=auto alinha ao topo; o padrão estica", () => {
    const { container, rerender } = render(
      <Carousel title="Faixa">
        <div>a</div>
      </Carousel>,
    );
    expect(container.querySelector(".sn-carousel__rail")).not.toHaveClass("sn-carousel__rail--auto");
    rerender(
      <Carousel title="Faixa" rail="auto">
        <div>a</div>
      </Carousel>,
    );
    expect(container.querySelector(".sn-carousel__rail")).toHaveClass("sn-carousel__rail--auto");
  });

  it("emptyLabel aparece sem itens, sem trilho nem setas", () => {
    const { container } = render(
      <Carousel title="Vazio" emptyLabel="Nada na lista ainda.">
        {null}
      </Carousel>,
    );
    expect(screen.getByText("Nada na lista ainda.")).toBeInTheDocument();
    expect(container.querySelector(".sn-carousel__rail")).toBeNull();
    expect(screen.queryByRole("button", { name: "Próximo" })).toBeNull();
  });

  it("emptyLabel não aparece quando há itens", () => {
    render(
      <Carousel title="Cheio" emptyLabel="Nada na lista ainda.">
        <div>item</div>
      </Carousel>,
    );
    expect(screen.queryByText("Nada na lista ainda.")).toBeNull();
    expect(screen.getByText("item")).toBeInTheDocument();
  });
});

describe("ProgressBar overlay", () => {
  it("overlay cola a barra no pé e tira o texto da vista, mantendo o valor para leitor de tela", () => {
    const { container } = render(<ProgressBar value={0.42} label="42% assistido" size="sm" showValue overlay />);
    const root = container.querySelector(".sn-progress");
    expect(root).toHaveClass("sn-progress--overlay", "sn-progress--sm");
    expect(container.querySelector(".sn-progress__meta")).toBeNull();
    expect(screen.getByRole("progressbar", { name: "42% assistido" })).toHaveAttribute("aria-valuenow", "42");
  });

  it("sem overlay, o texto continua visível", () => {
    const { container } = render(<ProgressBar value={0.42} label="Conquistas" showValue />);
    expect(container.querySelector(".sn-progress__meta")).not.toBeNull();
    expect(container.querySelector(".sn-progress--overlay")).toBeNull();
  });
});
