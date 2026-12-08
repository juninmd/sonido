import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import type { Hsv } from "./color-math";

type Update = (patch: Partial<Hsv>) => void;

export const sliderKeyHandler =
  (kind: "hue" | "alpha", current: Hsv, update: Update) => (e: ReactKeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 10 : 1;
    const apply = (next: number) => {
      if (kind === "hue") update({ h: next });
      else update({ a: next });
    };
    const valueNow = kind === "hue" ? current.h : current.a;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      apply(valueNow + step);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      apply(valueNow - step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      apply(valueNow + 10);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      apply(valueNow - 10);
    } else if (e.key === "Home") {
      e.preventDefault();
      apply(0);
    } else if (e.key === "End") {
      e.preventDefault();
      apply(kind === "hue" ? 359 : 100);
    }
  };

export const areaKeyHandler = (current: Hsv, update: Update) => (e: ReactKeyboardEvent<HTMLElement>) => {
  const step = e.shiftKey ? 10 : 1;
  if (e.key === "ArrowRight") {
    e.preventDefault();
    update({ s: current.s + step });
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    update({ s: current.s - step });
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    update({ v: current.v + step });
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    update({ v: current.v - step });
  } else if (e.key === "PageUp") {
    e.preventDefault();
    update({ v: current.v + 10 });
  } else if (e.key === "PageDown") {
    e.preventDefault();
    update({ v: current.v - 10 });
  } else if (e.key === "Home") {
    e.preventDefault();
    update({ s: 0 });
  } else if (e.key === "End") {
    e.preventDefault();
    update({ s: 100 });
  }
};
