import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SpeechBubble } from "..";

describe("SpeechBubble", () => {
  it("mescla o style do consumidor com o maxWidth padrão", () => {
    render(<SpeechBubble text="Olá." style={{ color: "rgb(255, 0, 0)" }} />);
    const bubble = document.querySelector('[data-slot="speech-bubble"]') as HTMLElement;
    expect(bubble.style.color).toBe("rgb(255, 0, 0)");
    expect(bubble.style.maxWidth).toBe("340px");
  });

  it("mantém o accent como variável CSS junto do style do consumidor", () => {
    render(<SpeechBubble text="Olá." accent="rgb(0, 128, 0)" style={{ color: "rgb(255, 0, 0)" }} />);
    const bubble = document.querySelector('[data-slot="speech-bubble"]') as HTMLElement;
    expect(bubble.style.color).toBe("rgb(255, 0, 0)");
    expect(bubble.style.getPropertyValue("--sn-sp-accent")).toBe("rgb(0, 128, 0)");
  });
});
