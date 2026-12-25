import { fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { InputOTP } from "../index";

function Otp({ pattern, inputMode }: { pattern?: RegExp; inputMode?: "numeric" | "text" }) {
  const [v, setV] = useState("");
  return (
    <InputOTP maxLength={6} value={v} onChange={setV} pattern={pattern} inputMode={inputMode} aria-label="Código">
      <InputOTP.Group>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <InputOTP.Slot key={i} index={i} />
        ))}
      </InputOTP.Group>
    </InputOTP>
  );
}

const field = (c: HTMLElement) => c.querySelector("input") as HTMLInputElement;

describe("InputOTP com pattern próprio", () => {
  it("só dígitos continua com teclado numérico", () => {
    const { container } = render(<Otp />);
    expect(field(container)).toHaveAttribute("inputmode", "numeric");
  });

  it("pattern com letras abre o teclado de texto no celular", () => {
    const { container } = render(<Otp pattern={/[A-Z0-9]/} />);
    expect(field(container)).toHaveAttribute("inputmode", "text");
  });

  it("inputMode explícito vence o padrão", () => {
    const { container } = render(<Otp pattern={/\d/} inputMode="numeric" />);
    expect(field(container)).toHaveAttribute("inputmode", "numeric");
  });

  it("pattern com flag g não descarta caractere sim, caractere não", () => {
    const { container } = render(<Otp pattern={/[A-Z0-9]/g} />);
    fireEvent.change(field(container), { target: { value: "AB12CD" } });
    expect(field(container).value).toBe("AB12CD");
  });
});
