import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BarChart } from "..";

describe("BarChart com rótulos repetidos", () => {
  afterEach(() => vi.restoreAllMocks());

  it("renderiza sem aviso de key duplicada", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <BarChart
        label="Horas"
        data={[
          { label: "Seg", value: 3 },
          { label: "Seg", value: 5 },
        ]}
      />,
    );
    const keyWarnings = error.mock.calls.filter((args) => String(args[0]).includes("same key"));
    expect(keyWarnings).toHaveLength(0);
  });
});
