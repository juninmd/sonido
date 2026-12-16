import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ft as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Inner() {
  const t = useToast();
  return (
    <Stack direction="row">
      <Button
        onClick={() => {
          t({ title: "Jogo adicionado", description: "Hades está na sua biblioteca." });
        }}
      >
        Toast
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({ title: "Salvo", tone: "success" });
        }}
      >
        Sucesso
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({
            title: "Falha ao sincronizar",
            description: "Sem conexão com a Steam.",
            tone: "danger",
            action: { label: "Tentar", onClick: () => {} },
          });
        }}
      >
        Erro
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({
            title: "Movimento detectado",
            description: "Câmera da sala gravou um clipe.",
            tone: "danger",
            media: (
              <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #7c5cff, #ff3d6e)" }} />
            ),
          });
        }}
      >
        Com mídia
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t.success("3 faixas arquivadas", { action: { label: "Desfazer", onClick: () => {} }, duration: 7000 });
        }}
      >
        Com desfazer
      </Button>
      <Button
        onClick={() => {
          t.promise(new Promise((ok) => setTimeout(() => ok(97), 1800)), {
            loading: "Enviando build…",
            success: (n) => \`Build enviado: \${n} componentes\`,
            error: "Build falhou",
          });
        }}
      >
        Promessa
      </Button>
    </Stack>
  );
}
function Demo() {
  return (
    <ToastProvider position="bottom-right" visibleToasts={3}>
      <Inner />
    </ToastProvider>
  );
}

render(<Demo />);
`,c={title:`Feedback/Toast`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"`ToastProvider` uma vez no app (escolha `position`, `visibleToasts` e `expand`) e `useToast()` para disparar: `toast({...})`, `toast.success`, `toast.error`, `toast.info`, `toast.warning`, `toast.promise` (carregando e depois sucesso ou erro), `toast.update` e `toast.dismiss`. Os toasts se empilham; passe o mouse ou foque para abrir a pilha, o que também pausa o tempo (a barra do rodapé). Com tom, descrição, mídia e ação opcionais. Anunciados por `aria-live`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};