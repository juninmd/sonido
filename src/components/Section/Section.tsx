import { type ElementType, forwardRef, type HTMLAttributes, type ReactNode, useId } from "react";
import { cx } from "../../utils/cx";
import "./Section.css";

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Título da seção. Começa direto no título: sem sobrelinha, selo ou numeração decorativa acima. */
  title?: ReactNode;
  /** Uma ou duas linhas de apoio, abaixo do título. */
  description?: ReactNode;
  /** Ação da seção (uma só), alinhada ao título. Ex.: `<Button variant="ghost">Ver tudo</Button>`. */
  action?: ReactNode;
  /** Nível do título. Padrão `2`. */
  level?: 2 | 3;
  /** Ritmo vertical: `sm` 24px, `md` 40px (padrão), `lg` 64px entre seções. */
  spacing?: "none" | "sm" | "md" | "lg";
  as?: ElementType;
  children?: ReactNode;
}

/**
 * Bloco de página com título, descrição, ação e espaço vertical da escala. Empilhe seções
 * em vez de somar margens à mão: o ritmo entre blocos fica igual em todas as telas.
 */
export const Section = /* @__PURE__ */ forwardRef<HTMLElement, SectionProps>(function Section(
  { title, description, action, level = 2, spacing = "md", as: Tag = "section", className, children, ...rest },
  ref,
) {
  const id = useId();
  const H = `h${level}` as const;
  return (
    <Tag
      data-slot="section"
      ref={ref}
      className={cx("sn-section", className)}
      data-spacing={spacing}
      aria-labelledby={title ? `${id}-t` : undefined}
      {...rest}
    >
      {(title || action) && (
        <header className="sn-section__head">
          <div className="sn-section__titles">
            {title && (
              <H id={`${id}-t`} className="sn-section__title">
                {title}
              </H>
            )}
            {description && <p className="sn-section__desc">{description}</p>}
          </div>
          {action && <div className="sn-section__action">{action}</div>}
        </header>
      )}
      {children}
    </Tag>
  );
});
