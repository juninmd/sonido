import { useEffect, useState } from "react";
import { toLive } from "../lib/live";
import LiveEditor from "./LiveEditor";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; title: string; code: string };

/**
 * Playground: abre o exemplo de um componente (?c=<nome>) no editor ao vivo, com o pacote inteiro no escopo.
 * O exemplo vem do registry público (r/<nome>.json), o mesmo que o `npx shadcn add` usa.
 */
export default function Playground({ base }: { base: string }) {
  const [state, setState] = useState<State>({ status: "loading" });
  useEffect(() => {
    const name = new URLSearchParams(location.search).get("c") ?? "button";
    if (!/^[a-z0-9-]+$/.test(name)) return setState({ status: "error" });
    fetch(`${base}r/${name}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((item: { title: string; files: { content: string }[] }) => {
        const code = item.files[0]?.content;
        if (!code) throw new Error("sem exemplo");
        document.title = `${item.title} · Playground · Sonido`;
        setState({ status: "ready", title: item.title, code });
      })
      .catch(() => setState({ status: "error" }));
  }, [base]);

  if (state.status === "loading") return <p className="site-lead">Carregando o exemplo…</p>;
  if (state.status === "error")
    return (
      <p className="site-lead">
        Não achei esse exemplo. Escolha um componente no <a href={`${base}componentes/`}>catálogo</a>.
      </p>
    );
  return (
    <>
      <h1 className="site-h1 site-h1--doc">{state.title}</h1>
      <p className="site-lead">Edite o código: o resultado atualiza na hora. Todo o pacote está no escopo.</p>
      <div className="site-preview site-playground" style={{ marginTop: "var(--sn-space-5)" }}>
        <LiveEditor code={toLive(state.code)} copy={state.code} />
      </div>
    </>
  );
}
