import type { ComponentProps } from "react";
import { AreaChart } from "./components/AreaChart";
import { BarChart } from "./components/BarChart";
import { DonutChart } from "./components/DonutChart";
import { EmptyState } from "./components/EmptyState";
import { GroupedBarChart } from "./components/GroupedBarChart";
import { ProgressBar } from "./components/ProgressBar";
import { Select } from "./components/Select";
import { Text } from "./components/Text";
import { TextField } from "./components/TextField";
import { ToastProvider } from "./components/Toast";

/**
 * Nomes do shadcn/ui para componentes que o Sonido já tinha com outro nome.
 * Tudo aqui é alias fino: mesma implementação, mesmas props.
 */

/** `Input` do shadcn = `TextField`. */
export const Input = TextField;
/** `Textarea` do shadcn = `TextField multiline`. */
export function Textarea(props: Omit<Extract<ComponentProps<typeof TextField>, { multiline: true }>, "multiline">) {
  return <TextField {...props} multiline />;
}
/** `Empty` do shadcn = `EmptyState`. */
export const Empty = EmptyState;
/** `Typography` do shadcn = `Text`. */
export const Typography = Text;
/** `NativeSelect` do shadcn = `Select` (já é um `<select>` nativo). */
export const NativeSelect = Select;
/** `Progress` do shadcn = `ProgressBar`. */
export const Progress = ProgressBar;
/** `Toaster`/`Sonner` do shadcn = `ToastProvider`. */
export const Toaster = ToastProvider;
export const Sonner = ToastProvider;

/** `Chart` do shadcn, um alias por gráfico (consts soltos para o tree-shaking continuar valendo). */
export const ChartArea = AreaChart;
export const ChartBar = BarChart;
export const ChartDonut = DonutChart;
export const ChartGroupedBar = GroupedBarChart;
