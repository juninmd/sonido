import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ao as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Stack gap="xl">
      <Stack gap="xs">
        <strong>Notificações</strong>
        <span>Escolha o que chega no seu e-mail.</span>
      </Stack>
      <Stack gap="md">
        <Switch label="Ofertas da lista de desejos" defaultChecked />
        <Switch label="Conquistas dos amigos" />
      </Stack>
      <Stack direction="row" gap="sm" align="center">
        <Text className={STACK_GROW_CLASS} tone="dim">Entrega em 2 dias úteis</Text>
        <Button variant="ghost">Alterar</Button>
      </Stack>
      <Stack direction="row" gap="sm" justify="end">
        <Button variant="ghost">Cancelar</Button>
        <Button>Salvar</Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Layout/Stack`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Empilha ou alinha filhos com espaço da escala (`gap="xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"`). Use no lugar de `div` com `display: flex` e `gap` em px. Em `direction="row"` a linha quebra no celular em vez de vazar; `justify="between"` empurra o último item para a ponta. Um filho com `className={STACK_GROW_CLASS}` ocupa o espaço que sobra numa linha (campo ao lado de um botão). `hidden` esconde o bloco mesmo com `direction="row"`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};