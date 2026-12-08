import { Children, cloneElement, type HTMLAttributes, isValidElement, type ReactNode, type Ref } from "react";
import { cx } from "./cx";

type AnyProps = Record<string, unknown>;

/** Junta várias refs numa só (callback ou objeto). */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const r of refs) {
      if (typeof r === "function") r(node);
      else if (r && typeof r === "object") (r as { current: T | null }).current = node;
    }
  };
}

/** Mistura props do Slot com as do filho: classes somadas, estilos mesclados, handlers encadeados (filho primeiro). */
export function mergeProps(slot: AnyProps, child: AnyProps): AnyProps {
  const out: AnyProps = { ...slot, ...child };
  for (const k of Object.keys(slot)) {
    const a = slot[k];
    const b = child[k];
    if (/^on[A-Z]/.test(k) && typeof a === "function" && b === undefined) out[k] = a;
    else if (/^on[A-Z]/.test(k) && typeof a === "function" && typeof b === "function") {
      out[k] = (...args: unknown[]) => {
        (b as (...x: unknown[]) => unknown)(...args);
        const ev = args[0] as { defaultPrevented?: boolean } | undefined;
        if (!ev?.defaultPrevented) (a as (...x: unknown[]) => unknown)(...args);
      };
    } else if (k === "className") out[k] = cx(a as string, b as string);
    else if (k === "style") out[k] = { ...(a as object), ...(b as object) };
  }
  return out;
}

export interface SlotProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
}

/**
 * Base do `asChild`: em vez de renderizar a própria tag, passa classes, eventos, ARIA e ref para o único filho.
 * `<Button asChild><Link href="/docs">Docs</Link></Button>` vira um link com o visual de botão.
 */
export function Slot({ children, ref, ...props }: SlotProps & { ref?: Ref<HTMLElement> }) {
  const child = Children.only(children);
  if (!isValidElement(child)) return null;
  const childProps = child.props as AnyProps;
  // React 19 guarda a ref em props.
  const childRef = childProps.ref as Ref<HTMLElement> | undefined;
  return cloneElement(child, {
    ...mergeProps(props as AnyProps, childProps),
    ref: ref ? mergeRefs(ref, childRef) : childRef,
  } as AnyProps);
}
