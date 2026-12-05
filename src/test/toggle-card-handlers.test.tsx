import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ToggleCard } from "..";

describe("ToggleCard: onClick do consumidor", () => {
  it("chama o onClick do consumidor e também troca o estado", () => {
    const onClick = vi.fn();
    const onChange = vi.fn();
    render(<ToggleCard title="Wi-Fi" checked={false} onChange={onChange} onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: /Wi-Fi/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("não troca o estado quando o consumidor chama preventDefault", () => {
    const onChange = vi.fn();
    render(<ToggleCard title="Wi-Fi" checked={false} onChange={onChange} onClick={(e) => e.preventDefault()} />);
    fireEvent.click(screen.getByRole("button", { name: /Wi-Fi/ }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
