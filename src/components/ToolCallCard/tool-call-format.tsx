import "./ToolCallCard.css";

export function formatDuration(ms: number, locale: string): string {
  if (ms < 1000) return `${Math.round(ms)} ms`;
  const seconds = ms / 1000;
  if (seconds < 60) {
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: "second",
      unitDisplay: "narrow",
      maximumFractionDigits: seconds < 10 ? 1 : 0,
    }).format(seconds);
  }
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  const min = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "minute",
    unitDisplay: "narrow",
    maximumFractionDigits: 0,
  }).format(minutes);
  if (!rest) return min;
  const sec = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "second",
    unitDisplay: "narrow",
    maximumFractionDigits: 0,
  }).format(rest);
  return `${min} ${sec}`;
}

export function formatValue(value: unknown): { code: string; language: string } {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        return { code: JSON.stringify(JSON.parse(trimmed), null, 2), language: "json" };
      } catch {
        return { code: value, language: "" };
      }
    }
    return { code: value, language: "" };
  }
  try {
    const json = JSON.stringify(value, null, 2);
    if (json !== undefined) return { code: json, language: "json" };
  } catch {
    // valor circular ou não serializável cai no texto puro abaixo
  }
  return { code: String(value), language: "" };
}

export function WrenchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}
