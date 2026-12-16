import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,sl as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const dictionary = { casa: "house", azul: "blue" };
  return (
    <AnnotatedText
      label="Texto com palavras interativas"
      tokens={[
        { text: "A " },
        { text: "casa", id: "casa" },
        { text: " é " },
        { text: "azul", id: "azul" },
        { text: "." },
      ]}
      onWordClick={() => {}}
      renderPanel={(id) => <Text size="sm">{dictionary[id]}</Text>}
    />
  );
}

render(<Demo />);
`,c={title:`Exibição/AnnotatedText`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Texto com palavras interativas: cada token com `id` abre um único popover ancorado, com o conteúdo de `renderPanel`. Sem painel, só dispara `onWordClick`."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};