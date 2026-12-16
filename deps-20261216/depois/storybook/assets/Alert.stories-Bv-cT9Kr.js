import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,vl as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [open, setOpen] = useState(true);
  return (
    <Stack>
      {open && (
        <Alert title="Atualização pronta" tone="success" onDismiss={() => setOpen(false)}>
          Reinicie o app para aplicar.
        </Alert>
      )}
      <Alert title="Nova versão disponível" tone="info">
        Reinicie o app para atualizar para a 2.4.
      </Alert>
      <Alert tone="success" title="Biblioteca sincronizada" icon={<span aria-hidden>✓</span>} />
      <Alert id="sincronia" aria-label="Estado da sincronização" tone="info" title="Sincronizando" />
      <Alert tone="warning" title="Pouco espaço em disco">
        Restam 2 GB na unidade D:.
      </Alert>
      <Alert
        tone="danger"
        title="Não foi possível conectar à Steam"
        action={
          <Button size="sm" variant="secondary">
            Tentar de novo
          </Button>
        }
      >
        Verifique sua conexão.
      </Alert>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/Alert`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Mensagem em linha. `danger` usa `role=alert`; os outros, `role=status`. Diga o que aconteceu e como resolver; `action` para o próximo passo. `id`, `className` e `aria-*` vão para o elemento raiz."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};