import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{No as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Stack gap="lg" style={{ maxWidth: 360 }}>
      <Stack gap="sm">
        <Label htmlFor="nome" required>Nome completo</Label>
        <input id="nome" type="text" placeholder="Como aparece no cartão" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="apelido" optional>Apelido</Label>
        <input id="apelido" type="text" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="email" invalid required>E-mail</Label>
        <input id="email" type="email" defaultValue="ana@" aria-invalid="true" />
      </Stack>
      <Stack gap="sm">
        <Label htmlFor="codigo" disabled>Código</Label>
        <input id="codigo" type="text" defaultValue="A1B2" disabled />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Label`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Rótulo de campo com a mesma tipografia do `TextField`. Ligue ao controle com `htmlFor` para que o clique e o leitor de tela o associem. `required` mostra o asterisco e anuncia "obrigatório"; `optional` mostra "opcional"; `invalid` usa a cor de perigo; `disabled` (ou um controle desabilitado dentro do rótulo) reduz a opacidade.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};