import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Combobox, ConfirmButton, DropdownMenu, HoverCard, Popover, TagInput, TimePicker } from "../index";

// Com o diálogo modal aberto, tudo que está fora dele é inerte: camada montada no body não recebe clique nem foco.
describe("camadas flutuantes dentro de <dialog>", () => {
  const inDialog = (el: React.ReactNode) =>
    render(
      <dialog open data-testid="d">
        {el}
      </dialog>,
    );

  it("Popover, DropdownMenu e HoverCard são montados no diálogo", () => {
    inDialog(
      <>
        <Popover label="Data" trigger={(p) => <button {...p}>Abrir data</button>}>
          conteúdo
        </Popover>
        <DropdownMenu>
          <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Editar</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
        <HoverCard>
          <HoverCard.Trigger>
            <button type="button">Perfil</button>
          </HoverCard.Trigger>
          <HoverCard.Content>Ana</HoverCard.Content>
        </HoverCard>
      </>,
    );
    const dialog = screen.getByTestId("d");
    fireEvent.focus(screen.getByRole("button", { name: "Perfil" }));
    expect(dialog.contains(screen.getByText("Ana"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Abrir data" }));
    expect(dialog.contains(screen.getByText("conteúdo"))).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    expect(dialog.contains(screen.getByRole("menuitem", { name: "Editar" }))).toBe(true);
  });

  it("fora de diálogo continua no body, livre de overflow do pai", () => {
    const { container } = render(
      <Popover label="Data" trigger={(p) => <button {...p}>Abrir</button>}>
        conteúdo
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(container.contains(screen.getByText("conteúdo"))).toBe(false);
  });

  // `fireEvent` devolve false quando houve preventDefault: é o que impede o <dialog> nativo de fechar junto.
  const esc = (el: Element) => fireEvent.keyDown(el, { key: "Escape" });

  it("Esc com a lista aberta fecha só a lista; com ela fechada, segue para o diálogo", () => {
    render(
      <>
        <Combobox label="Cidade" value={null} onChange={() => {}} options={[{ value: "a", label: "Santos" }]} />
        <TimePicker label="Hora" defaultValue="09:00" />
      </>,
    );
    for (const name of ["Cidade", "Hora"]) {
      const field = screen.getByRole("combobox", { name });
      fireEvent.focus(field);
      fireEvent.keyDown(field, { key: "ArrowDown" });
      expect(field.getAttribute("aria-expanded")).toBe("true");
      expect(esc(field)).toBe(false);
      expect(field.getAttribute("aria-expanded")).toBe("false");
      expect(esc(field)).toBe(true);
    }
  });

  it("Esc que limpa o TagInput ou desiste da confirmação não fecha o diálogo", () => {
    render(
      <>
        <TagInput label="Marcas" />
        <ConfirmButton ask="Excluir mesmo?" onConfirm={vi.fn()}>
          Excluir
        </ConfirmButton>
      </>,
    );
    const tags = screen.getByLabelText("Marcas");
    fireEvent.change(tags, { target: { value: "novo" } });
    expect(esc(tags)).toBe(false);
    expect(esc(tags)).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Excluir" }));
    expect(esc(document.activeElement as Element)).toBe(false);
  });
});
