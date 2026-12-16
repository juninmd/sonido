import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,cl as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Exibição/AnnotatedText`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Texto com palavras interativas: cada token com `id` abre um único popover ancorado, com o conteúdo de `renderPanel`. Sem painel, só dispara `onWordClick`."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};