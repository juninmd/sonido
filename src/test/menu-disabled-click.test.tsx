import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DropdownMenu } from "../components/DropdownMenu";

describe("DropdownMenu item desabilitado", () => {
  it("não chama onClick nem onSelect ao clicar, e previne o clique", () => {
    const onClick = vi.fn();
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item disabled onClick={onClick} onSelect={onSelect}>
            Arquivar
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    const item = screen.getByRole("menuitem", { name: "Arquivar" });
    const naoCancelado = fireEvent.click(item);
    expect(onClick).not.toHaveBeenCalled();
    expect(onSelect).not.toHaveBeenCalled();
    expect(naoCancelado).toBe(false);
  });
});
