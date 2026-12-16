import { themes } from "prism-react-renderer";
import { useState } from "react";
import { LiveEditor as Editor, LiveError, LivePreview, LiveProvider } from "react-live";
import { scope } from "../../../.storybook/live-scope";
import { useCopy } from "../../../src/utils/useCopy";

/** Editor ao vivo (react-live) com o pacote inteiro no escopo. Só carrega quando a pessoa pede. */
export default function LiveEditor({ code: initial, copy }: { code: string; copy: string }) {
  const [code, setCode] = useState(initial);
  const { state, copy: doCopy } = useCopy();
  return (
    <LiveProvider code={code} scope={scope} noInline enableTypeScript={false} theme={themes.nightOwl}>
      <div className="site-preview__stage">
        <LivePreview />
      </div>
      <LiveError className="site-live__error" />
      <div className="site-live">
        <div className="site-preview__bar">
          <small>Edite o código: o resultado atualiza na hora.</small>
          <div style={{ display: "flex", gap: "var(--sn-space-2)" }}>
            {code !== initial && (
              <button
                type="button"
                className="sn-button sn-button--ghost sn-button--sm"
                onClick={() => setCode(initial)}
              >
                <span className="sn-button__label">Restaurar</span>
              </button>
            )}
            <button
              type="button"
              className="sn-button sn-button--secondary sn-button--sm"
              onClick={() => doCopy(code === initial ? copy : code)}
            >
              <span className="sn-button__label" aria-live="polite">
                {state === "copied" ? "Copiado" : state === "failed" ? "Não deu para copiar" : "Copiar código"}
              </span>
            </button>
          </div>
        </div>
        <Editor onChange={setCode} aria-label="Código do exemplo" />
      </div>
    </LiveProvider>
  );
}
