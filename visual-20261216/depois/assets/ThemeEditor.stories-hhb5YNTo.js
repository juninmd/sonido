import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <ThemeEditor
      name="minha-marca"
      onApply={(vars) => {
        for (const [k, v] of Object.entries(vars)) document.documentElement.style.setProperty(k, v);
      }}
    />
  );
}

render(<Demo />);
`,c={title:`Temas/ThemeEditor`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Editor de tema ao vivo: parte de um dos 8 temas, troca as cores (ação, foco, progresso, destaque, fundo, superfície, texto), o raio e a fonte de títulos, mostra o contraste AA de cada par e gera o CSS com os tokens `--sn-*`. `onApply` recebe as variáveis para aplicar na página."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};