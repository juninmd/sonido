import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SelectMenu } from "../components/SelectMenu";

const options = [
  { value: "pt", label: "Português" },
  { value: "en", label: "Inglês" },
  { value: "es", label: "Espanhol" },
  { value: "ja", label: "Japonês", disabled: true },
];

function Demo({ onValue }: { onValue?: (v: string) => void }) {
  const [v, setV] = useState("pt");
  return (
    <form>
      <SelectMenu
        label="Idioma"
        name="idioma"
        value={v}
        onChange={(x) => {
          setV(x);
          onValue?.(x);
        }}
        options={options}
      />
    </form>
  );
}

describe("SelectMenu", () => {
  it("expõe combobox com listbox e opção marcada", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    const trigger = screen.getByRole("combobox", { name: "Idioma" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveTextContent("Português");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox", { name: "Idioma" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Português" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("option", { name: "Japonês" })).toHaveAttribute("aria-disabled", "true");
  });

  it("setas, Enter escolhem e devolvem o foco ao botão; desabilitada é pulada", async () => {
    const user = userEvent.setup();
    const seen: string[] = [];
    render(<Demo onValue={(v) => seen.push(v)} />);
    const trigger = screen.getByRole("combobox");
    trigger.focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}");
    // pt -> en -> es -> (ja pulada) -> pt
    expect(trigger).toHaveAttribute("aria-activedescendant", expect.stringMatching(/-o0$/));
    await user.keyboard("{End}{Enter}");
    expect(seen).toEqual(["es"]);
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(document.querySelector<HTMLInputElement>('input[name="idioma"]')?.value).toBe("es");
  });

  it("Esc fecha sem mudar o valor e busca por digitação salta para a opção", async () => {
    const user = userEvent.setup();
    const seen: string[] = [];
    render(<Demo onValue={(v) => seen.push(v)} />);
    const trigger = screen.getByRole("combobox");
    trigger.focus();
    await user.keyboard("{Enter}i");
    expect(trigger).toHaveAttribute("aria-activedescendant", expect.stringMatching(/-o1$/));
    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(seen).toEqual([]);
  });

  it("clique escolhe a opção", async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Inglês" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("Inglês");
  });
});
