import type { ReactNode } from "react";

export const Icon = ({ d, children }: { d?: string; children?: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    {d ? <path d={d} /> : children}
  </svg>
);
