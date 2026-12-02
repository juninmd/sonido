import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Captions } from "..";

describe("Captions", () => {
  it("captionsStyle vai para a fala, que é o texto que o app personaliza", () => {
    render(<Captions cues={[{ start: 0, end: 2, text: "Olá." }]} captionsStyle={{ color: "rgb(255, 0, 0)" }} />);
    expect(screen.getByText("Olá.")).toHaveStyle({ color: "rgb(255, 0, 0)" });
  });

  it("mostra só a fala do índice ativo", () => {
    render(
      <Captions
        cues={[
          { start: 0, end: 2, text: "Primeira." },
          { start: 2, end: 4, text: "Segunda." },
        ]}
        activeIndex={1}
      />,
    );
    expect(screen.queryByText("Primeira.")).toBeNull();
    expect(screen.getByText("Segunda.")).toBeInTheDocument();
  });
});
