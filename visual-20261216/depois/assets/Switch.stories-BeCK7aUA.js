import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,ir as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`function Demo() {
  const [checked, setChecked] = useState(true);
  const [checked2, setChecked2] = useState(false);
  return (
    <Stack>
      <Switch
        checked={checked}
        onChange={setChecked}
        label="Sons de acerto"
        description="Toca um efeito ao acertar um exercício."
      />
      <Switch checked={checked2} onChange={setChecked2} label="Modo TV" />
      <Switch defaultChecked label="Sem estado externo" description="Não controlado: o estado fica no componente." />
      <Switch
        checked={false}
        onChange={() => {}}
        label="Compartilhar progresso"
        error="Conecte uma conta para compartilhar."
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Switch`,component:n,parameters:{sonido:{code:s},docs:{description:{component:'Interruptor binário com efeito imediato. Para escolhas que precisam de "Salvar", use checkbox. Sem `checked`, usa `defaultChecked` e guarda o estado sozinho.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};