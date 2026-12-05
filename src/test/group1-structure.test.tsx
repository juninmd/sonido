import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AspectRatio } from "../components/AspectRatio";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../components/Collapsible";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "../components/Item";
import { Resizable, ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../components/Resizable";
import { Separator } from "../components/Separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/Table";

describe("Separator", () => {
  it("é decorativo por padrão (role none) e vira separator com decorative={false}", () => {
    const { container, rerender } = render(<Separator />);
    const el = container.querySelector('[data-slot="separator"]');
    expect(el?.getAttribute("role")).toBe("none");
    rerender(<Separator decorative={false} />);
    expect(container.querySelector('[data-slot="separator"]')?.getAttribute("role")).toBe("separator");
  });

  it("informa a orientação vertical ao leitor de tela", () => {
    render(<Separator decorative={false} orientation="vertical" />);
    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
  });

  it("repassa className e atributos à raiz", () => {
    const { container } = render(<Separator data-x="1" className="extra" />);
    const el = container.querySelector('[data-slot="separator"]');
    expect(el?.getAttribute("data-x")).toBe("1");
    expect(el?.classList.contains("extra")).toBe(true);
  });
});

describe("AspectRatio", () => {
  it("aplica a proporção no estilo e repassa filhos", () => {
    const { container } = render(
      <AspectRatio ratio={4 / 3}>
        <span>conteúdo</span>
      </AspectRatio>,
    );
    const el = container.querySelector('[data-slot="aspect-ratio"]') as HTMLElement;
    expect(el.getAttribute("style")).toContain("aspect-ratio");
    expect(el.textContent).toBe("conteúdo");
  });
});

describe("Collapsible", () => {
  const setup = (props: Partial<Parameters<typeof Collapsible>[0]> = {}) =>
    render(
      <Collapsible {...props}>
        <CollapsibleTrigger>Mostrar</CollapsibleTrigger>
        <CollapsibleContent>Corpo</CollapsibleContent>
      </Collapsible>,
    );

  it("começa fechado: aria-expanded falso e conteúdo escondido", () => {
    setup();
    const btn = screen.getByRole("button", { name: "Mostrar" });
    expect(btn.getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("Corpo")).not.toBeVisible();
  });

  it("abre e fecha ao clicar, com aria-controls apontando para o conteúdo", () => {
    setup();
    const btn = screen.getByRole("button", { name: "Mostrar" });
    fireEvent.click(btn);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Corpo")).toBeVisible();
    const controls = btn.getAttribute("aria-controls");
    expect(controls).toBeTruthy();
    expect(document.getElementById(controls as string)).toBe(screen.getByText("Corpo"));
    fireEvent.click(btn);
    expect(screen.getByText("Corpo")).not.toBeVisible();
  });

  it("modo controlado chama onOpenChange sem mudar sozinho", () => {
    const onOpenChange = vi.fn();
    setup({ open: true, onOpenChange });
    const btn = screen.getByRole("button", { name: "Mostrar" });
    fireEvent.click(btn);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(btn.getAttribute("aria-expanded")).toBe("true");
  });

  it("disabled impede o clique", () => {
    const onOpenChange = vi.fn();
    setup({ disabled: true, onOpenChange });
    const btn = screen.getByRole("button", { name: "Mostrar" });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("expõe Collapsible.Trigger e Collapsible.Content", () => {
    expect(Collapsible.Trigger).toBe(CollapsibleTrigger);
    expect(Collapsible.Content).toBe(CollapsibleContent);
  });
});

describe("Item", () => {
  it("monta as partes com data-slot e repassa atributos", () => {
    const { container } = render(
      <ItemGroup>
        <Item variant="outline" size="sm" data-x="1">
          <ItemMedia variant="icon">ic</ItemMedia>
          <ItemContent>
            <ItemTitle>Título</ItemTitle>
            <ItemDescription>Desc</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button type="button">Ação</button>
          </ItemActions>
        </Item>
      </ItemGroup>,
    );
    for (const slot of [
      "item-group",
      "item",
      "item-media",
      "item-content",
      "item-title",
      "item-description",
      "item-actions",
    ]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    }
    const root = container.querySelector('[data-slot="item"]');
    expect(root?.getAttribute("data-x")).toBe("1");
    expect(root?.getAttribute("data-variant")).toBe("outline");
    expect(root?.getAttribute("data-size")).toBe("sm");
    expect(screen.getByRole("button", { name: "Ação" })).toBeInTheDocument();
  });

  it("expõe Item.Group, Item.Media e as demais partes", () => {
    expect(Item.Group).toBe(ItemGroup);
    expect(Item.Media).toBe(ItemMedia);
    expect(Item.Content).toBe(ItemContent);
    expect(Item.Title).toBe(ItemTitle);
    expect(Item.Description).toBe(ItemDescription);
    expect(Item.Actions).toBe(ItemActions);
  });
});

describe("Table", () => {
  it("monta cabeçalho, corpo, rodapé e legenda com a semântica da tabela", () => {
    const { container } = render(
      <Table data-x="1" className="extra">
        <TableCaption>Vendas</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Produto</TableHead>
            <TableHead>Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Boné</TableCell>
            <TableCell>R$ 45</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell>R$ 45</TableCell>
          </TableRow>
        </TableFooter>
      </Table>,
    );
    const table = screen.getByRole("table");
    expect(table.getAttribute("data-x")).toBe("1");
    expect(table.classList.contains("extra")).toBe(true);
    expect(container.querySelector("caption")?.textContent).toBe("Vendas");
    expect(screen.getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.getAllByRole("cell")).toHaveLength(4);
    expect(screen.getByRole("columnheader", { name: "Produto" }).getAttribute("scope")).toBe("col");
  });

  it("a área com rolagem é focável e tem papel de região com nome (WCAG 2.1.1)", () => {
    const { container } = render(
      <Table aria-label="Vendas do mês">
        <TableBody>
          <TableRow>
            <TableCell>Boné</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const wrap = container.querySelector('[data-slot="table-container"]');
    expect(wrap?.getAttribute("tabindex")).toBe("0");
    expect(wrap?.getAttribute("role")).toBe("region");
    expect(wrap?.getAttribute("aria-label")).toBe("Vendas do mês");
    expect(screen.getByRole("region", { name: "Vendas do mês" })).toBe(wrap);
  });

  it("TableHead usa scope col por padrão e aceita override", () => {
    render(
      <table>
        <thead>
          <tr>
            <TableHead scope="row">x</TableHead>
          </tr>
        </thead>
      </table>,
    );
    expect(screen.getByRole("rowheader", { name: "x" }).getAttribute("scope")).toBe("row");
  });
});

describe("Resizable", () => {
  const setup = (direction: "horizontal" | "vertical" = "horizontal", leftMin?: number, rightMin?: number) =>
    render(
      <ResizablePanelGroup direction={direction} data-x="1">
        <ResizablePanel defaultSize={50} minSize={leftMin}>
          A
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50} minSize={rightMin}>
          B
        </ResizablePanel>
      </ResizablePanelGroup>,
    );

  const handle = () => screen.getByRole("separator");
  const panels = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLElement>('[data-slot="resizable-panel"]'));

  it("usa separator focável com valores ARIA e repassa atributos ao grupo", () => {
    const { container } = setup();
    expect(container.querySelector('[data-slot="resizable-panel-group"]')?.getAttribute("data-x")).toBe("1");
    expect(handle().getAttribute("tabindex")).toBe("0");
    expect(handle().getAttribute("aria-orientation")).toBe("vertical");
    expect(handle().getAttribute("aria-valuenow")).toBe("50");
    expect(handle().getAttribute("aria-valuemin")).toBe("0");
    expect(handle().getAttribute("aria-valuemax")).toBe("100");
  });

  it("seta direita aumenta o painel da esquerda em 5% e atualiza os painéis", () => {
    const { container } = setup();
    fireEvent.keyDown(handle(), { key: "ArrowRight" });
    expect(handle().getAttribute("aria-valuenow")).toBe("55");
    expect(panels(container)[0]?.style.flexGrow).toBe("55");
    expect(panels(container)[1]?.style.flexGrow).toBe("45");
  });

  it("Shift dobra o passo e seta esquerda diminui", () => {
    setup();
    fireEvent.keyDown(handle(), { key: "ArrowLeft", shiftKey: true });
    expect(handle().getAttribute("aria-valuenow")).toBe("40");
  });

  it("Home e End levam aos limites respeitando minSize", () => {
    setup("horizontal", 20, 30);
    fireEvent.keyDown(handle(), { key: "Home" });
    expect(handle().getAttribute("aria-valuenow")).toBe("20");
    fireEvent.keyDown(handle(), { key: "End" });
    expect(handle().getAttribute("aria-valuenow")).toBe("70");
  });

  it("não ultrapassa o minSize do painel", () => {
    setup("horizontal", 45, 0);
    fireEvent.keyDown(handle(), { key: "ArrowLeft" });
    fireEvent.keyDown(handle(), { key: "ArrowLeft" });
    expect(handle().getAttribute("aria-valuenow")).toBe("45");
  });

  it("na vertical usa setas para cima e para baixo", () => {
    setup("vertical");
    expect(handle().getAttribute("aria-orientation")).toBe("horizontal");
    fireEvent.keyDown(handle(), { key: "ArrowRight" });
    expect(handle().getAttribute("aria-valuenow")).toBe("50");
    fireEvent.keyDown(handle(), { key: "ArrowDown" });
    expect(handle().getAttribute("aria-valuenow")).toBe("55");
  });

  it("sem defaultSize, três painéis dividem o espaço e cada divisória tem seu índice", () => {
    render(
      <ResizablePanelGroup>
        <ResizablePanel>1</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>2</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>3</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const [h1, h2] = screen.getAllByRole("separator");
    expect(h1?.getAttribute("aria-valuenow")).toBe("33");
    fireEvent.keyDown(h2 as HTMLElement, { key: "ArrowRight" });
    expect(h2?.getAttribute("aria-valuenow")).toBe("38");
    expect(h1?.getAttribute("aria-valuenow")).toBe("33");
  });

  it("expõe Resizable.Panel e Resizable.Handle", () => {
    expect(Resizable.Panel).toBe(ResizablePanel);
    expect(Resizable.Handle).toBe(ResizableHandle);
    expect(Resizable).toBe(ResizablePanelGroup);
  });
});
