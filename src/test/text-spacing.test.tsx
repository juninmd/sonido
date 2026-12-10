import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ActivityCard, AppHeader } from "..";
import calendarCss from "../components/Calendar/Calendar.css?raw";
import paginationCss from "../components/Pagination/Pagination.css?raw";

// WCAG 1.4.12: com line-height 1.5 / letter-spacing .12em / word-spacing .16em impostos pelo
// usuário, nada pode clipar. Altura fixa em controle de texto é o risco; min-height acompanha.
describe("espaçamento de texto (WCAG 1.4.12)", () => {
  it("paginação usa min-height (número não clipa se a linha crescer)", () => {
    expect(paginationCss).toContain("min-height: 36px");
    expect(paginationCss).not.toMatch(/\.sn-pagination__btn \{[^}]*\n\s*height:/);
  });

  it("dia do calendário usa min-height no clamp", () => {
    expect(calendarCss).toContain("min-height: clamp(30px, 9.5vw, 44px)");
    expect(calendarCss).not.toMatch(/\.sn-calendar__day \{[^}]*\n\s*height:/);
  });

  it("ActivityCard expõe o texto truncado no title quando o título é string", () => {
    const { container } = render(<ActivityCard title="Um título comprido demais" subtitle="Subtítulo longo" />);
    expect(container.querySelector(".sn-activity__title")?.getAttribute("title")).toBe("Um título comprido demais");
    expect(container.querySelector(".sn-activity__subtitle")?.getAttribute("title")).toBe("Subtítulo longo");
  });

  it("ActivityCard com título em nó não ganha title falso", () => {
    const { container } = render(<ActivityCard title={<strong>Node</strong>} />);
    expect(container.querySelector(".sn-activity__title")?.getAttribute("title")).toBeNull();
  });

  it("AppHeader: marca truncável expõe o nome completo no title", () => {
    render(<AppHeader brand="Nome do aplicativo comprido" />);
    const brand = screen.getByRole("link", { name: "Nome do aplicativo comprido" });
    expect(brand.getAttribute("title")).toBe("Nome do aplicativo comprido");
  });
});
