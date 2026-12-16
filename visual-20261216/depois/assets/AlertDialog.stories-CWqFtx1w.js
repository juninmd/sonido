import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,pl as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [deleted, setDeleted] = useState(false);
  return (
    <Stack>
      <AlertDialog>
        <AlertDialog.Trigger>Excluir conta</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Excluir a conta?</AlertDialog.Title>
            <AlertDialog.Description>Esta ação não pode ser desfeita. Seu progresso será apagado.</AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel>Cancelar</AlertDialog.Cancel>
            <AlertDialog.Action variant="danger" onClick={() => setDeleted(true)}>Excluir</AlertDialog.Action>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
      <Text>{deleted ? "Conta excluída." : "Conta ativa."}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/AlertDialog`,component:i,parameters:{sonido:{code:s},docs:{description:{component:'Diálogo de confirmação para ações destrutivas ou irreversíveis (`role="alertdialog"`). O foco começa em Cancelar, Esc fecha e o clique no fundo não fecha, para não confirmar nem cancelar sem querer.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};