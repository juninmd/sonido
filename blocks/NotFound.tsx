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
  /** Navegação no cliente para o início (seu roteador). Sem ela, o link recarrega a página. */
  onHome?: () => void;
  /** Dentro de uma casca de app (bloco `app-shell`): sem `<main>` próprio e sem ocupar a tela toda. */
  embedded?: boolean;
}

/** Página 404: explica o que houve e dá dois caminhos de volta. */
export function NotFound({ homeHref = "/", onBack, path, onHome, embedded = false }: NotFoundProps) {
  const Root = embedded ? "div" : "main";
  return (
    <div className="sn-blk">
      <Root className="sn-blk-auth" data-embedded={embedded || undefined}>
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
            <Button
              href={homeHref}
              iconStart={<Icon name="home" size={16} />}
              onClick={(e) => {
                if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                onHome();
              }}
            >
              Ir para o início
            </Button>
            <Button variant="ghost" onClick={() => (onBack ? onBack() : history.back())}>
              Voltar
            </Button>
          </div>
        </div>
      </Root>
    </div>
  );
}
