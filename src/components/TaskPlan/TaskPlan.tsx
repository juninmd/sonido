import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./TaskPlan.css";

export type PlanStatus = "pending" | "running" | "done" | "error";

export interface PlanTask {
  id: string;
  title: string;
  status: PlanStatus;
  /** O que está sendo feito ou o que falhou. */
  detail?: string;
}

export interface TaskPlanProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  tasks: PlanTask[];
  defaultOpen?: boolean;
}

const MARK: Record<PlanStatus, string> = { pending: "○", running: "◐", done: "✓", error: "✕" };

/** Plano de um assistente de IA: o que já fez, o que está fazendo e o que falta. */
export function TaskPlan({ title, tasks, defaultOpen = true, className, ...rest }: TaskPlanProps) {
  const { messages } = useSonido();
  const done = tasks.filter((t) => t.status === "done").length;
  return (
    <details data-slot="task-plan" className={cx("sn-plan", className)} open={defaultOpen} {...rest}>
      <summary className="sn-plan__head">
        <strong>{title}</strong>
        <span>{messages.progressOf(done, tasks.length)}</span>
      </summary>
      <ol className="sn-plan__list">
        {tasks.map((task) => (
          <li key={task.id} className={`sn-plan__task sn-plan__task--${task.status}`}>
            <span className="sn-plan__mark" aria-hidden="true">
              {MARK[task.status]}
            </span>
            <span>
              {task.title}
              <span className="sn-visually-hidden">: {messages.planStatus[task.status]}</span>
              {task.detail && <small>{task.detail}</small>}
            </span>
          </li>
        ))}
      </ol>
    </details>
  );
}
