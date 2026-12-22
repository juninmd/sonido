import type { ReactNode } from "react";

/** Texto com as letras de `indices` (posições em code points) dentro de `<mark>`. */
export function Highlight({ text, indices }: { text: string; indices: number[] }) {
  if (!indices.length) return <>{text}</>;
  const set = new Set(indices);
  const out: ReactNode[] = [];
  let buf = "";
  let on = false;
  const flush = (k: number) => {
    if (!buf) return;
    out.push(on ? <mark key={k}>{buf}</mark> : buf);
    buf = "";
  };
  [...text].forEach((ch, i) => {
    const hit = set.has(i);
    if (hit !== on) {
      flush(i);
      on = hit;
    }
    buf += ch;
  });
  flush(text.length);
  return <>{out}</>;
}
