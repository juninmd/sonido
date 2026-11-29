export interface Finding {
  file: string;
  line: number;
  rule: string;
  level: "error" | "warn";
  message: string;
}
export function lintSource(src: string, file?: string): Finding[];
export function lintPaths(paths: string[]): Finding[];
export function formatFindings(findings: Finding[]): string;
