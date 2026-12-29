import { ArgTypes, Description, Title, useOf } from "@storybook/addon-docs/blocks";
import { themes } from "prism-react-renderer";
import * as React from "react";
import { LiveEditor, LiveError, LivePreview, LiveProvider } from "react-live";
import { SonidoProvider, useCopy } from "../src";
import { useStorybookGlobals } from "./globals";
import { scope, toCopy } from "./live-scope";
import "./live.css";

export { Icon, scope, toCopy } from "./live-scope";

function SonidoPreview({ children }: { children: React.ReactNode }) {
  const { locale, dir, density } = useStorybookGlobals();
  return (
    <SonidoProvider locale={locale} dir={dir} density={density}>
      {children}
    </SonidoProvider>
  );
}

/** Só o resultado, usado no canvas das histórias. */
export function LiveExample({ code }: { code: string }) {
  return (
    <LiveProvider code={code} scope={scope} noInline enableTypeScript={false}>
      <SonidoPreview>
        <LivePreview />
        <LiveError className="sb-live__error" />
      </SonidoPreview>
    </LiveProvider>
  );
}

/** Editor ao vivo: edite o código, veja o resultado e copie com os imports. */
export function LivePlayground({ code: initial }: { code: string }) {
  const [code, setCode] = React.useState(initial);
  const { state, copy } = useCopy();
  React.useEffect(() => setCode(initial), [initial]);
  return (
    <LiveProvider code={code} scope={scope} noInline enableTypeScript={false} theme={themes.nightOwl}>
      <div className="sb-live">
        {/* sb-unstyled: sem isto o CSS das docs do Storybook (fora de @layer) pinta links de azul sublinhado, até o Button com href. */}
        <div className="sb-live__preview sb-unstyled">
          <SonidoPreview>
            <LivePreview />
            <LiveError className="sb-live__error" />
          </SonidoPreview>
        </div>
        <div className="sb-live__bar">
          <span className="sb-live__hint">Edite o código: o resultado atualiza na hora.</span>
          <div className="sb-live__actions">
            {code !== initial && (
              <button type="button" className="sb-live__btn" onClick={() => setCode(initial)}>
                Restaurar
              </button>
            )}
            <button type="button" className="sb-live__btn sb-live__btn--primary" onClick={() => copy(toCopy(code))}>
              {state === "copied" ? "Copiado!" : state === "failed" ? "Não deu para copiar" : "Copiar código"}
            </button>
          </div>
        </div>
        <LiveEditor className="sb-live__editor" onChange={setCode} />
      </div>
    </LiveProvider>
  );
}

/** Página de docs de cada componente. */
export function LiveDocsPage() {
  const { csfFile } = useOf("meta", ["meta"]);
  const code = (csfFile.meta.parameters as { sonido?: { code: string } } | undefined)?.sonido?.code;
  return (
    <>
      <Title />
      <Description />
      {code && (
        <>
          <h2 className="sb-live__h">Teste ao vivo</h2>
          <LivePlayground code={code} />
        </>
      )}
      <h2 className="sb-live__h">Props</h2>
      <ArgTypes />
    </>
  );
}
