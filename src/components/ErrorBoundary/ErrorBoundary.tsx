import { Component, type ErrorInfo, type ReactNode } from "react";
import { Alert } from "../Alert";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./ErrorBoundary.css";

export interface ErrorBoundaryProps {
  children: ReactNode;
  /** Título do aviso. Padrão: `messages.renderError`. */
  title?: string;
  /** O que a pessoa pode fazer, ex.: "Os outros painéis seguem funcionando." */
  description?: ReactNode;
  /** Troca o aviso padrão. Recebe o erro e a função que tenta renderizar de novo. */
  fallback?: (error: Error, reset: () => void) => ReactNode;
  /** Chamado com o erro, ex.: para enviar ao log. */
  onError?: (error: Error, info: ErrorInfo) => void;
  /** Chamado antes de tentar de novo, ex.: para recarregar os dados. */
  onReset?: () => void;
  /** Quando algum valor muda (ex.: a rota), o erro é limpo sozinho. */
  resetKeys?: readonly unknown[];
}

interface State {
  error: Error | null;
}

function DefaultFallback({
  title,
  description,
  reset,
}: {
  title?: string;
  description?: ReactNode;
  reset: () => void;
}) {
  const { messages } = useSonido();
  return (
    <div data-slot="error-boundary" className="sn-error-boundary">
      <Alert
        tone="danger"
        title={title ?? messages.renderError}
        action={
          <Button size="sm" variant="secondary" onClick={reset}>
            {messages.retry}
          </Button>
        }
      >
        {description}
      </Alert>
    </div>
  );
}

const changed = (a: readonly unknown[] = [], b: readonly unknown[] = []) =>
  a.length !== b.length || a.some((v, i) => !Object.is(v, b[i]));

/** Prende um erro de render dentro de uma região: o resto da tela continua usável e a região oferece "Tentar de novo" (games-gallery). */
export class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  componentDidUpdate(prev: ErrorBoundaryProps) {
    if (this.state.error && changed(prev.resetKeys, this.props.resetKeys)) this.setState({ error: null });
  }

  reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return <DefaultFallback title={this.props.title} description={this.props.description} reset={this.reset} />;
  }
}
