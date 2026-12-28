import {
  Children,
  cloneElement,
  createContext,
  type FormHTMLAttributes,
  type HTMLAttributes,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { Button, type ButtonProps } from "../Button";
import { ErrorSummary, type ErrorSummaryItem, type ErrorSummaryProps } from "../ErrorSummary";
import "./Form.css";

/** Qualquer schema com `safeParse` no formato do zod (zod 3 e 4, valibot com adaptador, ou o seu). */
export interface SchemaLike<T> {
  safeParse(
    value: unknown,
  ):
    | { success: true; data: T }
    | { success: false; error: { issues: Array<{ path: PropertyKey[]; message: string }> } };
}

export type FormErrors<V> = Partial<Record<keyof V & string, string>>;

export interface UseFormOptions<V extends Record<string, unknown>, T> {
  /** Fonte única das regras e das mensagens. */
  schema: SchemaLike<T>;
  defaultValues: V;
  /** Quando validar cada campo: ao sair dele (padrão), a cada mudança ou só no envio. Depois do 1º envio, valida a cada mudança. */
  mode?: "onBlur" | "onChange" | "onSubmit";
}

/** O bastante de um evento de submit; sem ele, `handleSubmit(fn)()` também funciona. */
type SubmitLike = { preventDefault?: () => void; currentTarget?: unknown };

export interface FormApi<V extends Record<string, unknown>, T> {
  values: V;
  errors: FormErrors<V>;
  touched: Partial<Record<keyof V & string, boolean>>;
  isSubmitting: boolean;
  submitCount: number;
  mode: "onBlur" | "onChange" | "onSubmit";
  setValue: <K extends keyof V & string>(name: K, value: V[K]) => void;
  /** Marca o campo como visitado e valida (chamado no blur). */
  touch: (name: keyof V & string) => void;
  /** Valida tudo; devolve os dados tipados ou `null`. */
  validate: () => T | null;
  /** Envolve o seu envio: valida, foca o 1º erro e chama `fn` com os dados já tipados pelo schema. */
  handleSubmit: (
    fn: (data: T) => unknown | Promise<unknown>,
    options?: { focusFirstError?: boolean | (() => boolean) },
  ) => (e?: SubmitLike) => Promise<void>;
  reset: (values?: V) => void;
}

function toErrors<V>(issues: Array<{ path: PropertyKey[]; message: string }>): FormErrors<V> {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = String(i.path[0] ?? "");
    if (k && !out[k]) out[k] = i.message;
  }
  return out as FormErrors<V>;
}

/**
 * Estado de formulário guiado por schema (zod ou compatível). Sem dependências: o zod fica no seu app.
 *
 * ```tsx
 * const form = useForm({ schema: cadastro, defaultValues: { nome: "", email: "" } });
 * <Form form={form} onSubmit={(dados) => salvar(dados)}>...</Form>
 * ```
 */
export function useForm<V extends Record<string, unknown>, T = V>({
  schema,
  defaultValues,
  mode = "onBlur",
}: UseFormOptions<V, T>): FormApi<V, T> {
  const [values, setValues] = useState<V>(defaultValues);
  const [touched, setTouched] = useState<Partial<Record<keyof V & string, boolean>>>({});
  const [submitCount, setSubmitCount] = useState(0);
  const [isSubmitting, setSubmitting] = useState(false);
  const valuesRef = useRef(values);
  valuesRef.current = values;

  const all = useMemo(() => {
    const r = schema.safeParse(values);
    return r.success ? ({} as FormErrors<V>) : toErrors<V>(r.error.issues);
  }, [schema, values]);

  // Mostra o erro só de campos já visitados (ou de todos depois de tentar enviar).
  const errors = useMemo(() => {
    if (submitCount > 0) return all;
    const out: FormErrors<V> = {};
    for (const k of Object.keys(all) as (keyof V & string)[]) {
      if (touched[k] && mode !== "onSubmit") out[k] = all[k];
    }
    return out;
  }, [all, touched, submitCount, mode]);

  const setValue = useCallback(
    <K extends keyof V & string>(name: K, value: V[K]) => {
      // Atualiza a referência já aqui: validate() e handleSubmit() no mesmo handler leem o valor novo.
      const next = { ...valuesRef.current, [name]: value };
      valuesRef.current = next;
      setValues(next);
      if (mode === "onChange") setTouched((t) => ({ ...t, [name]: true }));
    },
    [mode],
  );
  const touch = useCallback((name: keyof V & string) => setTouched((t) => (t[name] ? t : { ...t, [name]: true })), []);
  const validate = useCallback(() => {
    const r = schema.safeParse(valuesRef.current);
    return r.success ? r.data : null;
  }, [schema]);
  const handleSubmit = useCallback(
    (fn: (data: T) => unknown | Promise<unknown>, options?: { focusFirstError?: boolean | (() => boolean) }) =>
      async (e?: SubmitLike) => {
        e?.preventDefault?.();
        // Lido já: o React zera `currentTarget` depois do handler. Limita a busca a este formulário.
        const scope = e?.currentTarget instanceof HTMLFormElement ? e.currentTarget : document;
        setSubmitCount((n) => n + 1);
        const r = schema.safeParse(valuesRef.current);
        if (!r.success) {
          const first = String(r.error.issues[0]?.path[0] ?? "");
          const shouldFocus =
            typeof options?.focusFirstError === "function"
              ? options.focusFirstError()
              : (options?.focusFirstError ?? true);
          if (shouldFocus && typeof document !== "undefined" && first) {
            requestAnimationFrame(() => {
              const el = scope.querySelector<HTMLElement>(
                `[data-sn-field=${JSON.stringify(first)}] :is(input,select,textarea,button)`,
              );
              el?.focus();
            });
          }
          return;
        }
        setSubmitting(true);
        try {
          await fn(r.data);
        } finally {
          setSubmitting(false);
        }
      },
    [schema],
  );
  const reset = useCallback(
    (v?: V) => {
      const next = v ?? defaultValues;
      valuesRef.current = next;
      setValues(next);
      setTouched({});
      setSubmitCount(0);
    },
    [defaultValues],
  );
  return { values, errors, touched, isSubmitting, submitCount, mode, setValue, touch, validate, handleSubmit, reset };
}

// biome-ignore lint/suspicious/noExplicitAny: o contexto aceita formulários de qualquer forma
type AnyForm = FormApi<any, any>;
const Ctx = createContext<AnyForm | null>(null);
const FieldCtx = createContext<{ name: string; id: string; msgId: string } | null>(null);

type FieldEntry = { id: string; label: string };
interface FormInternal {
  formRef: { current: HTMLFormElement | null };
  fieldsRef: { current: Map<string, FieldEntry> };
  setSummaryPresent: (present: boolean) => void;
}
const InternalCtx = createContext<FormInternal | null>(null);

function useFormInternal(): FormInternal {
  const c = useContext(InternalCtx);
  if (!c) throw new Error("Form precisa estar dentro de <Form>");
  return c;
}

/** O formulário do `useForm` atual (para montar campos próprios). */
export function useFormContext(): AnyForm {
  const c = useContext(Ctx);
  if (!c) throw new Error("useFormContext precisa estar dentro de <Form>");
  return c;
}

export interface FormProps<V extends Record<string, unknown>, T>
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  form: FormApi<V, T>;
  /** Recebe os dados já validados e tipados pelo schema. */
  onSubmit: (data: T) => unknown | Promise<unknown>;
}

function FormRoot<V extends Record<string, unknown>, T>({ form, onSubmit, className, ...rest }: FormProps<V, T>) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef(false);
  const fieldsRef = useRef<Map<string, FieldEntry>>(new Map());
  const setSummaryPresent = useCallback((present: boolean) => {
    summaryRef.current = present;
  }, []);
  const internal = useMemo(() => ({ formRef, fieldsRef, setSummaryPresent }), [setSummaryPresent]);
  return (
    <Ctx.Provider value={form as AnyForm}>
      <InternalCtx.Provider value={internal}>
        <form
          noValidate
          className={cx("sn-form", className)}
          ref={formRef}
          onSubmit={form.handleSubmit(onSubmit, { focusFirstError: () => !summaryRef.current })}
          {...rest}
        />
      </InternalCtx.Provider>
    </Ctx.Provider>
  );
}

/** Lê o valor de um evento de input, de um checkbox ou de um `onChange(valor)` dos componentes do Sonido. */
const readValue = (arg: unknown) => {
  const t = (arg as { target?: HTMLInputElement })?.target;
  if (t && typeof t === "object" && "value" in t) return t.type === "checkbox" ? t.checked : t.value;
  return arg;
};

export interface FormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Chave do campo no schema. */
  name: string;
  /** Rótulo para controles nativos (`<input>`, `<select>`). Componentes do Sonido já trazem o próprio `label`. */
  label?: ReactNode;
  hint?: ReactNode;
  /**
   * Um controle (recebe valor, `onChange`, `name` e o erro automaticamente) ou uma função
   * `(field) => ReactNode` para ligar à mão.
   */
  children:
    | ReactElement
    | ((field: {
        name: string;
        id: string;
        value: unknown;
        error?: string;
        onChange: (v: unknown) => void;
        onBlur: () => void;
      }) => ReactNode);
}

/**
 * Liga um controle ao formulário. Em componentes do Sonido (TextField, MaskedField, Checkbox, Switch, Select...)
 * injeta `value`/`checked`, `onChange` e `error`; em controles nativos, `aria-invalid` e `aria-describedby`.
 */
function FormField({ name, label, hint, children, className, ...rest }: FormFieldProps) {
  const form = useFormContext();
  const internal = useFormInternal();
  const id = useId();
  const msgId = `${id}-msg`;
  const error = form.errors[name] as string | undefined;
  const value = form.values[name];
  const onChange = (...args: unknown[]) => form.setValue(name, readValue(args[0]));
  const onBlur = () => form.touch(name);

  let control: ReactNode;
  let controlId = id;
  let childLabel: unknown;
  if (typeof children === "function") {
    control = children({ name, id, value, error, onChange, onBlur });
  } else {
    const child = Children.only(children);
    const childProps = child.props as { id?: string; label?: unknown; className?: string };
    const native = isValidElement(child) && typeof child.type === "string";
    const isCheck = typeof value === "boolean";
    controlId = childProps.id ?? id;
    childLabel = childProps.label;
    const injected: Record<string, unknown> = { name, onChange, id: controlId };
    if (isCheck) injected.checked = value;
    else injected.value = value === undefined ? "" : value === null && native ? "" : value;
    if (native) {
      injected["aria-invalid"] = error ? true : undefined;
      injected["aria-describedby"] = error ? msgId : undefined;
      if (!isCheck) injected.className = cx("sn-form__control", childProps.className);
    } else injected.error = error;
    control = cloneElement(child, injected);
  }
  const fieldLabel = typeof label === "string" ? label : typeof childLabel === "string" ? childLabel : name;
  const fields = internal.fieldsRef;
  useEffect(() => {
    const map = fields.current;
    map.set(name, { id: controlId, label: fieldLabel });
    return () => {
      if (map.get(name)?.id === controlId) map.delete(name);
    };
  }, [fields, name, controlId, fieldLabel]);
  const native = typeof children !== "function" && isValidElement(children) && typeof children.type === "string";
  return (
    <FieldCtx.Provider value={{ name, id, msgId }}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: só escuta o blur que sobe do controle de dentro */}
      <div
        className={cx("sn-form__field", className)}
        data-sn-field={name}
        {...rest}
        onBlur={(e) => {
          rest.onBlur?.(e);
          onBlur();
        }}
      >
        {label && (
          <label className="sn-form__label" htmlFor={native ? controlId : undefined}>
            {label}
          </label>
        )}
        {control}
        {hint && !error && <p className="sn-form__hint">{hint}</p>}
        {(native || typeof children === "function") && <FormMessage />}
      </div>
    </FieldCtx.Provider>
  );
}

/** Mensagem de erro do campo (vinda do schema). Dentro de `Form.Field` acha o nome sozinha. */
function FormMessage({ name, className, ...rest }: HTMLAttributes<HTMLParagraphElement> & { name?: string }) {
  const form = useFormContext();
  const field = useContext(FieldCtx);
  const key = name ?? field?.name ?? "";
  const error = form.errors[key] as string | undefined;
  if (!error) return null;
  return (
    <p data-slot="form-message" id={field?.msgId} role="alert" className={cx("sn-form__message", className)} {...rest}>
      {error}
    </p>
  );
}

/** Botão de envio que mostra carregando enquanto o `onSubmit` assíncrono roda. */
function FormSubmit(props: ButtonProps) {
  const form = useFormContext();
  return <Button data-slot="form-submit" type="submit" loading={form.isSubmitting} {...props} />;
}

export interface FormSummaryProps<V extends Record<string, unknown> = Record<string, unknown>>
  extends Omit<ErrorSummaryProps, "errors"> {
  /** Rótulos para os campos; por padrão usa o `label` do controle ou o nome do campo. */
  labels?: Partial<Record<keyof V & string, string>>;
}

/** Resumo de erros do formulário, ligado ao `useForm`: aparece após o primeiro envio inválido. */
function FormSummary<V extends Record<string, unknown> = Record<string, unknown>>({
  labels,
  title,
  autoFocus = true,
  onFieldFocus,
  className,
  ...rest
}: FormSummaryProps<V>) {
  const form = useFormContext();
  const internal = useFormInternal();
  const { formRef, fieldsRef, setSummaryPresent } = internal;

  useEffect(() => {
    setSummaryPresent(true);
    return () => setSummaryPresent(false);
  }, [setSummaryPresent]);

  const names = form.submitCount > 0 ? (Object.keys(form.errors) as string[]) : [];
  if (names.length === 0) return null;

  const formEl = formRef.current;
  const registered = fieldsRef.current;
  const order = new Map<string, number>();
  if (formEl) {
    Array.from(formEl.querySelectorAll<HTMLElement>("[data-sn-field]")).forEach((el, index) => {
      const field = el.getAttribute("data-sn-field");
      if (field && !order.has(field)) order.set(field, index);
    });
  }
  const items: ErrorSummaryItem[] = names
    .map((name, index) => ({ name, index }))
    .sort(
      (a, b) =>
        (order.get(a.name) ?? Number.MAX_SAFE_INTEGER) - (order.get(b.name) ?? Number.MAX_SAFE_INTEGER) ||
        a.index - b.index,
    )
    .map(({ name }) => {
      const fallback = formEl?.querySelector<HTMLElement>(
        `[data-sn-field=${JSON.stringify(name)}] :is(input,select,textarea,button)`,
      )?.id;
      const fieldId = registered.get(name)?.id ?? fallback ?? name;
      const label = labels?.[name as keyof V & string] ?? registered.get(name)?.label ?? name;
      return { fieldId, label, message: form.errors[name] as string };
    });

  return (
    <ErrorSummary
      errors={items}
      title={title}
      autoFocus={autoFocus}
      onFieldFocus={onFieldFocus}
      className={className}
      {...rest}
    />
  );
}

/** Formulário ligado ao `useForm`: `Form.Field`, `Form.Message`, `Form.Submit` e `Form.Summary`. */
export const Form = /* @__PURE__ */ Object.assign(FormRoot, {
  Field: FormField,
  Message: FormMessage,
  Submit: FormSubmit,
  Summary: FormSummary,
});
