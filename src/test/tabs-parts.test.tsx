import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tabs } from "..";

function Demo(props: { activation?: "automatic" | "manual"; onValueChange?: (v: string) => void }) {
  return (
    <Tabs.Root defaultValue="a" {...props}>
      <Tabs.List label="Seções">
        <Tabs.Trigger value="a">Alfa</Tabs.Trigger>
        <Tabs.Trigger value="b">Beta</Tabs.Trigger>
        <Tabs.Trigger value="c" disabled>
          Gama
        </Tabs.Trigger>
        <Tabs.Trigger value="d">Delta</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="a">painel a</Tabs.Content>
      <Tabs.Content value="b">painel b</Tabs.Content>
      <Tabs.Content value="d">painel d</Tabs.Content>
    </Tabs.Root>
  );
}

describe("Tabs composável", () => {
  it("liga aba e painel por aria e mostra só o painel ativo", () => {
    render(<Demo />);
    const tab = screen.getByRole("tab", { name: "Alfa" });
    const panel = screen.getByRole("tabpanel", { name: "Alfa" });
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(tab.getAttribute("aria-controls")).toBe(panel.id);
    expect(screen.queryByText("painel b")).not.toBeVisible();
  });

  it("setas movem foco e ativam (automático), pulando abas desabilitadas, com Home/End", () => {
    const onValueChange = vi.fn();
    render(<Demo onValueChange={onValueChange} />);
    const list = screen.getByRole("tablist", { name: "Seções" });
    screen.getByRole("tab", { name: "Alfa" }).focus();
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveFocus();
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Delta" })).toHaveFocus();
    expect(onValueChange).toHaveBeenLastCalledWith("d");
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Alfa" })).toHaveFocus();
    fireEvent.keyDown(list, { key: "End" });
    expect(screen.getByRole("tab", { name: "Delta" })).toHaveFocus();
    expect(screen.getByText("painel d")).toBeVisible();
  });

  it("modo manual só move o foco; Enter (clique) ativa", () => {
    render(<Demo activation="manual" />);
    screen.getByRole("tab", { name: "Alfa" }).focus();
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Alfa" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
  });

  it("só a aba ativa entra na ordem de Tab (foco itinerante)", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: "Alfa" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("tabindex", "-1");
  });

  it("falha com mensagem clara fora da raiz", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Tabs.Trigger value="x">x</Tabs.Trigger>)).toThrow(/Tabs\.Root/);
    spy.mockRestore();
  });
});
