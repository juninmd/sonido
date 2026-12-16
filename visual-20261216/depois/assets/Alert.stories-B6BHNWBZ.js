import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_l as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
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
`,c={title:`Feedback/Alert`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Mensagem em linha. `danger` usa `role=alert`; os outros, `role=status`. Diga o que aconteceu e como resolver; `action` para o próximo passo. `id`, `className` e `aria-*` vão para o elemento raiz."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};