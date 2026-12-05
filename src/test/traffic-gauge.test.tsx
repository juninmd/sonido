import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TrafficGauge } from "../components/RouteMap";

describe("TrafficGauge", () => {
  it("limita aria-valuenow ao intervalo [0, 20] de aria-valuemin/max", () => {
    const { container, rerender } = render(<TrafficGauge delay={35} eta="40 min" />);
    const meter = container.querySelector('[role="meter"]') as HTMLElement;
    expect(meter.getAttribute("aria-valuemin")).toBe("0");
    expect(meter.getAttribute("aria-valuemax")).toBe("20");
    expect(meter.getAttribute("aria-valuenow")).toBe("20");

    rerender(<TrafficGauge delay={-4} eta="20 min" />);
    expect(meter.getAttribute("aria-valuenow")).toBe("0");

    rerender(<TrafficGauge delay={7} eta="27 min" />);
    expect(meter.getAttribute("aria-valuenow")).toBe("7");
  });
});
