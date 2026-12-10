import { describe, expect, it } from "vitest";
import avatarCss from "../components/Avatar/Avatar.css?raw";
import badgeCss from "../components/Badge/Badge.css?raw";
import batteryCss from "../components/BatteryMeter/BatteryMeter.css?raw";
import progressCss from "../components/ProgressBar/ProgressBar.css?raw";
import segmentedCss from "../components/SegmentedControl/SegmentedControl.css?raw";
import skeletonCss from "../components/Skeleton/Skeleton.css?raw";

// Forced colors (Windows High Contrast): o navegador apaga fundos/sombras/gradientes e
// força as cores para o sistema. Indicador que existia só pelo fundo some; volta com
// contorno CanvasText/GrayText ou preenchimento Highlight (CSS Color Adjustment §3 e §5).
function fcBlock(css: string): string {
  return css.match(/@media \(forced-colors: active\) \{[\s\S]*?\n\}/)?.[0] ?? "";
}

describe("forced-colors: indicadores sobrevivem", () => {
  it("badge sólido ganha contorno (o soft já tinha borda)", () => {
    expect(fcBlock(badgeCss)).toContain(".sn-badge--solid");
    expect(fcBlock(badgeCss)).toContain("border: 1px solid CanvasText");
  });

  it("avatar desenha o círculo com outline na cor de sistema", () => {
    expect(fcBlock(avatarCss)).toContain(".sn-avatar__img");
    expect(fcBlock(avatarCss)).toContain("outline: 1px solid CanvasText");
  });

  it("progresso: trilho contornado e barra em Highlight", () => {
    expect(fcBlock(progressCss)).toContain(".sn-progress__track");
    expect(fcBlock(progressCss)).toContain("border: 1px solid CanvasText");
    expect(fcBlock(progressCss)).toContain("background: Highlight");
  });

  it("bateria: preenchimento em Highlight separa o nível", () => {
    expect(fcBlock(batteryCss)).toContain(".sn-battery__fill");
    expect(fcBlock(batteryCss)).toContain("background: Highlight");
  });

  it("skeleton: formas contornadas em GrayText", () => {
    expect(fcBlock(skeletonCss)).toContain(".sn-shimmer");
    expect(fcBlock(skeletonCss)).toContain("border: 1px solid GrayText");
  });

  it("segmented já resolvia: thumb com borda Highlight segue no CSS", () => {
    expect(fcBlock(segmentedCss)).toContain(".sn-segmented__thumb");
    expect(fcBlock(segmentedCss)).toContain("border: 2px solid Highlight");
  });
});
