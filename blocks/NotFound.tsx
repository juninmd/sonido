import { Button } from "@juninmd/sonido";
import { Icon } from "./icons";
import "./blocks.css";

export interface NotFoundProps {
  /** Link da página inicial. */
  homeHref?: string;
  /** Chamado no botão "Voltar". Sem ele, usa o histórico do navegador. */
  onBack?: () => void;
  /** Endereço que não existe, mostrado para quem procurou. */
  path?: string;
}

/** Página 404: explica o que houve e dá dois caminhos de volta. */
export function NotFound({ homeHref = "/", onBack, path }: NotFoundProps) {
  return (
    <div className="sn-blk">
      <main className="sn-blk-auth">
        <div className="sn-blk-center sn-blk-404">
          <p className="sn-blk-code" aria-hidden="true">
            404
          </p>
          <h1 className="sn-blk-title">Esta página não existe</h1>
          <p className="sn-blk-dim">
            {path ? (
              <>
                Não achamos <code>{path}</code>. O endereço pode ter mudado ou ter um erro de digitação.
              </>
            ) : (
              "O endereço pode ter mudado ou ter um erro de digitação."
            )}
          </p>
          <div className="sn-blk-actions">
            <Button href={homeHref} iconStart={<Icon name="home" size={16} />}>
              Ir para o início
            </Button>
            <Button variant="ghost" onClick={() => (onBack ? onBack() : history.back())}>
              Voltar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
