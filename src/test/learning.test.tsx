import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Flashcard, LevelBadge, StreakFlame } from "..";

describe("Flashcard", () => {
  it("vira, mostra o verso e devolve a autoavaliação", () => {
    const onAnswer = vi.fn();
    render(<Flashcard label="casa" front="casa" back="house" onAnswer={onAnswer} />);
    expect(screen.getByText("casa")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Virar: casa" }));
    expect(screen.getByText("house")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Aprendi" }));
    expect(onAnswer).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Ainda não" }));
    expect(onAnswer).toHaveBeenCalledWith(false);
  });

  it("respeita o estado controlado", () => {
    const onFlip = vi.fn();
    render(<Flashcard label="casa" front="casa" back="house" flipped onFlip={onFlip} />);
    expect(screen.getByText("house")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Virar: casa" }));
    expect(onFlip).toHaveBeenCalledWith(false);
    expect(screen.getByText("house")).toBeInTheDocument();
  });
});

describe("StreakFlame", () => {
  it("usa o idioma do provider e a variante compacta", () => {
    const { container } = render(
      <StreakFlame
        count={12}
        days={[true, true, false, true, true, true, true]}
        caption="Continue"
        variant="compact"
      />,
    );
    expect(screen.getByRole("group", { name: "12 dias: Continue" })).toBeInTheDocument();
    expect(container.querySelector(".sn-streak--compact")).not.toBeNull();
    expect(container.querySelectorAll(".sn-streak__day")).toHaveLength(7);
  });

  it("usa singular para um dia", () => {
    render(<StreakFlame count={1} />);
    expect(screen.getByText("1 dia")).toBeInTheDocument();
  });
});

describe("LevelBadge", () => {
  it("expõe nível e descrição no nome acessível", () => {
    render(<LevelBadge level="B1" description="Intermediário" />);
    const badge = screen.getByText("B1");
    expect(badge).toHaveAttribute("aria-label", "Nível B1: Intermediário");
    expect(badge).toHaveAttribute("title", "Intermediário");
  });
});
