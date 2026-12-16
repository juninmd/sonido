import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,lc as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [checked, setChecked] = useState(true);
  const [checked2, setChecked2] = useState(false);
  return (
    <Stack>
      <Checkbox defaultChecked label="Não controlado" description="Sem checked: o estado fica no componente." />
      <Checkbox
        checked={checked}
        onChange={setChecked}
        label="Notificar ofertas"
        description="Quando um jogo da lista de desejos baixar de preço."
      />
      <Checkbox
        checked={checked2}
        onChange={setChecked2}
        label="Sincronizar conquistas"
      />
      <Checkbox
        checked={false}
        indeterminate
        onChange={() => {}}
        label="Selecionar todos"
      />
      <Checkbox
        checked={false}
        onChange={() => {}}
        label="Aceitar os termos de uso"
        error="É obrigatório aceitar para continuar."
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Checkbox`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Caixa de seleção com rótulo e descrição, marca que salta (canto-check) estado `indeterminate` e, sem `checked`, uso não controlado com `defaultChecked`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};