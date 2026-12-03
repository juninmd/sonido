import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../components/Button/Button";
import { parseLocaleNumber } from "../components/NumberInput/NumberInput";

describe("varredura de bugs", () => {
  it("Button asChild desabilitado não dispara onClick", () => {
    const onClick = vi.fn();
    render(
      <Button asChild disabled onClick={onClick}>
        <a href="/x">Ir</a>
      </Button>,
    );
    fireEvent.click(screen.getByText("Ir"));
    expect(onClick).not.toHaveBeenCalled();
  });
  it("parseLocaleNumber distingue milhar de decimal", () => {
    expect(parseLocaleNumber("1.234,5")).toBe(1234.5);
    expect(parseLocaleNumber("1.234")).toBe(1234);
    expect(parseLocaleNumber("1.5")).toBe(1.5);
  });
});
