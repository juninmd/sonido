import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContextMenu } from "../components/ContextMenu";
import { DropdownMenu } from "../components/DropdownMenu";
import { HoverCard } from "../components/HoverCard";
import { Menu } from "../components/Menu";
import { Menubar } from "../components/Menubar";
import { NavigationMenu } from "../components/NavigationMenu";

const active = () => document.activeElement as HTMLElement;
const key = (k: string, init: KeyboardEventInit = {}) => fireEvent.keyDown(active(), { key: k, ...init });

afterEach(() => {
  vi.useRealTimers();
});

describe("DropdownMenu", () => {
  it("abre com foco no primeiro item, navega com setas (pulando desabilitado) e Esc devolve o foco ao gatilho", () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Editar</DropdownMenu.Item>
          <DropdownMenu.Item>Duplicar</DropdownMenu.Item>
          <DropdownMenu.Item disabled>Arquivar</DropdownMenu.Item>
          <DropdownMenu.Item>Excluir</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Ações" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-slot", "dropdown-menu-content");
    expect(active()).toHaveTextContent("Editar");
    key("ArrowDown");
    expect(active()).toHaveTextContent("Duplicar");
    key("ArrowDown");
    expect(active()).toHaveTextContent("Excluir");
    key("Home");
    expect(active()).toHaveTextContent("Editar");
    key("End");
    expect(active()).toHaveTextContent("Excluir");
    key("Escape");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("ArrowDown no gatilho abre e foca o primeiro item; Enter escolhe, dispara onSelect, fecha e devolve o foco", () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onSelect={onSelect}>
            Editar
            <DropdownMenu.Shortcut>⌘E</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Ações" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(active()).toHaveTextContent("Editar");
    key("Enter");
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("Shortcut e Separator têm data-slot e aceitam className", () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Conta</DropdownMenu.Label>
          <DropdownMenu.Separator className="extra" data-x="1" />
          <DropdownMenu.Shortcut className="extra">⌘K</DropdownMenu.Shortcut>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const sep = screen.getByRole("separator");
    expect(sep).toHaveAttribute("data-slot", "dropdown-menu-separator");
    expect(sep).toHaveClass("extra");
    expect(sep).toHaveAttribute("data-x", "1");
    expect(screen.getByText("⌘K")).toHaveAttribute("data-slot", "dropdown-menu-shortcut");
  });

  it("CheckboxItem alterna aria-checked e mantém o menu aberto; RadioItem marca um por vez", () => {
    function Prefs() {
      const [side, setSide] = useState(false);
      const [theme, setTheme] = useState("claro");
      return (
        <DropdownMenu>
          <DropdownMenu.Trigger>Ver</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.CheckboxItem checked={side} onCheckedChange={setSide}>
              Barra lateral
            </DropdownMenu.CheckboxItem>
            <DropdownMenu.Separator />
            <DropdownMenu.RadioGroup value={theme} onValueChange={setTheme}>
              <DropdownMenu.RadioItem value="claro">Claro</DropdownMenu.RadioItem>
              <DropdownMenu.RadioItem value="escuro">Escuro</DropdownMenu.RadioItem>
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu>
      );
    }
    render(<Prefs />);
    fireEvent.click(screen.getByRole("button", { name: "Ver" }));
    const check = screen.getByRole("menuitemcheckbox", { name: "Barra lateral" });
    expect(check).toHaveAttribute("aria-checked", "false");
    fireEvent.click(check);
    expect(check).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitemradio", { name: "Claro" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Escuro" }));
    expect(screen.getByRole("menuitemradio", { name: "Escuro" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: "Claro" })).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("submenu abre com ArrowRight, foca o primeiro item e ArrowLeft fecha devolvendo o foco ao SubTrigger", () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Mais</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Compartilhar</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item>E-mail</DropdownMenu.Item>
              <DropdownMenu.Item>Link</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
          <DropdownMenu.Item>Sair</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Mais" }));
    const sub = screen.getByRole("menuitem", { name: "Compartilhar" });
    expect(sub).toHaveAttribute("aria-haspopup", "menu");
    fireEvent.keyDown(sub, { key: "ArrowRight" });
    expect(screen.getAllByRole("menu")).toHaveLength(2);
    expect(active()).toHaveTextContent("E-mail");
    key("ArrowLeft");
    expect(screen.getAllByRole("menu")).toHaveLength(1);
    expect(sub).toHaveFocus();
  });

  it("clique fora fecha o menu", () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Editar</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("ContextMenu", () => {
  function Area({ onSelect = () => {} }: { onSelect?: () => void }) {
    return (
      <ContextMenu>
        <ContextMenu.Trigger>
          <button type="button">Área</button>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onSelect={onSelect}>Copiar</ContextMenu.Item>
          <ContextMenu.Item>Colar</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    );
  }

  it("clique direito abre na posição do ponteiro com foco no primeiro item", () => {
    render(<Area />);
    fireEvent.contextMenu(screen.getByRole("button", { name: "Área" }), { clientX: 40, clientY: 50 });
    const menu = screen.getByRole("menu");
    expect(menu).toHaveAttribute("data-slot", "context-menu-content");
    expect(menu.style.left).toBe("40px");
    expect(menu.style.top).toBe("50px");
    expect(active()).toHaveTextContent("Copiar");
  });

  it("Shift+F10 abre a partir do foco e Esc devolve o foco ao elemento anterior", () => {
    render(<Area />);
    const area = screen.getByRole("button", { name: "Área" });
    area.focus();
    fireEvent.keyDown(area, { key: "F10", shiftKey: true });
    expect(screen.getByRole("menu")).toBeInTheDocument();
    key("Escape");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(area).toHaveFocus();
  });

  it("escolher um item dispara onSelect e fecha", () => {
    const onSelect = vi.fn();
    render(<Area onSelect={onSelect} />);
    fireEvent.contextMenu(screen.getByRole("button", { name: "Área" }), { clientX: 1, clientY: 1 });
    fireEvent.click(within(screen.getByRole("menu")).getByRole("menuitem", { name: "Copiar" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("Menubar", () => {
  it("setas esquerda/direita trocam de menu e abrem o vizinho com foco no primeiro item", () => {
    render(
      <Menubar>
        <Menubar.Menu value="arquivo">
          <Menubar.Trigger>Arquivo</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Novo</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="editar">
          <Menubar.Trigger>Editar</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>Desfazer</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>,
    );
    expect(screen.getByRole("menubar")).toBeInTheDocument();
    const arquivo = screen.getByRole("menuitem", { name: "Arquivo" });
    fireEvent.click(arquivo);
    expect(active()).toHaveTextContent("Novo");
    key("ArrowRight");
    expect(screen.queryByRole("menuitem", { name: "Novo" })).toBeNull();
    expect(active()).toHaveTextContent("Desfazer");
    key("ArrowLeft");
    expect(active()).toHaveTextContent("Novo");
    key("Escape");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(arquivo).toHaveFocus();
  });
});

describe("HoverCard", () => {
  it("abre após o atraso do hover, fecha após o atraso ao sair", () => {
    vi.useFakeTimers();
    render(
      <HoverCard openDelay={500} closeDelay={200}>
        <HoverCard.Trigger>
          <a href="#perfil">@ana</a>
        </HoverCard.Trigger>
        <HoverCard.Content>Ana Souza</HoverCard.Content>
      </HoverCard>,
    );
    const trigger = screen.getByRole("link", { name: "@ana" }).parentElement as HTMLElement;
    fireEvent.pointerEnter(trigger);
    expect(screen.queryByText("Ana Souza")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByText("Ana Souza")).toHaveAttribute("data-slot", "hover-card-content");
    fireEvent.pointerLeave(trigger);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByText("Ana Souza")).toBeNull();
  });

  it("foco abre na hora, blur fecha e Esc fecha", () => {
    render(
      <HoverCard>
        <HoverCard.Trigger>
          <a href="#perfil">@ana</a>
        </HoverCard.Trigger>
        <HoverCard.Content>Ana Souza</HoverCard.Content>
      </HoverCard>,
    );
    const link = screen.getByRole("link", { name: "@ana" });
    act(() => link.focus());
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("Ana Souza")).toBeNull();
    act(() => link.blur());
    act(() => link.focus());
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    act(() => link.blur());
    expect(screen.queryByText("Ana Souza")).toBeNull();
  });

  it("gatilho aponta aria-describedby para o conteúdo só enquanto o cartão está aberto", () => {
    render(
      <HoverCard>
        <HoverCard.Trigger>
          <a href="#perfil">@ana</a>
        </HoverCard.Trigger>
        <HoverCard.Content>Ana Souza</HoverCard.Content>
      </HoverCard>,
    );
    const link = screen.getByRole("link", { name: "@ana" });
    const trigger = link.parentElement as HTMLElement;
    expect(trigger).not.toHaveAttribute("aria-describedby");
    act(() => link.focus());
    const content = screen.getByText("Ana Souza");
    expect(content.id).not.toBe("");
    expect(trigger).toHaveAttribute("aria-describedby", content.id);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });
});

describe("NavigationMenu", () => {
  it("clique abre o painel, Esc fecha devolvendo o foco ao gatilho; link ativo tem aria-current", () => {
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item value="produtos">
            <NavigationMenu.Trigger>Produtos</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#componentes">Componentes</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#docs" active>
              Docs
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Produtos" });
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const link = screen.getByRole("link", { name: "Componentes" });
    fireEvent.keyDown(link, { key: "Escape" });
    expect(screen.queryByRole("link", { name: "Componentes" })).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("ArrowDown no gatilho abre e foca o primeiro link", () => {
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item value="produtos">
            <NavigationMenu.Trigger>Produtos</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#componentes">Componentes</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Produtos" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(screen.getByRole("link", { name: "Componentes" })).toHaveFocus();
  });
});

describe("Menu variant", () => {
  it("ghost marca o gatilho sem moldura; o padrão continua com moldura", () => {
    render(
      <>
        <Menu trigger="Ghost" variant="ghost" items={[{ key: "a", label: "A", onSelect: () => {} }]} />
        <Menu trigger="Padrão" items={[{ key: "a", label: "A", onSelect: () => {} }]} />
      </>,
    );
    expect(screen.getByRole("button", { name: "Ghost" })).toHaveClass("sn-menu__trigger--ghost");
    expect(screen.getByRole("button", { name: "Padrão" })).not.toHaveClass("sn-menu__trigger--ghost");
  });
});

describe("NavigationMenu clique em área não focável", () => {
  it("clicar em texto do painel não fecha o painel, que é focável", async () => {
    const user = userEvent.setup();
    render(
      <NavigationMenu>
        <NavigationMenu.List>
          <NavigationMenu.Item value="produtos">
            <NavigationMenu.Trigger>Produtos</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#componentes">Componentes</NavigationMenu.Link>
              <p>Descrição do painel</p>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Produtos" }));
    const link = screen.getByRole("link", { name: "Componentes" });
    link.focus();
    const region = link.closest(".sn-navigation-menu__content") as HTMLElement;
    expect(region).toHaveAttribute("tabindex", "-1");

    await user.click(screen.getByText("Descrição do painel"));
    expect(screen.getByRole("link", { name: "Componentes" })).toBeInTheDocument();
  });
});
