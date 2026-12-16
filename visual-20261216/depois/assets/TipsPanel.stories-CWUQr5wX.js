import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gt as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const tips = [
    {
      id: "busca",
      title: "Busca rápida",
      description: (
        <span>
          Aperte <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> para chegar a qualquer tela.
        </span>
      ),
      action: "Experimentar",
      primary: true,
    },
    {
      id: "tema",
      title: "Troque o tema",
      description: "Oito temas com contraste conferido. O dark é o padrão.",
      action: "Ver os temas",
    },
    {
      id: "cli",
      title: "Crie um app",
      description: "npx @juninmd/sonido create meu-app sobe o Vite com o pacote.",
      action: "Começar",
    },
    {
      id: "blocos",
      title: "Blocos prontos",
      description: "Painel, login, checkout Pix e preços para começar do cópia e cola.",
      action: "Explorar",
      done: true,
    },
  ];
  return <TipsPanel tips={tips} onClose={() => {}} />;
}

render(<Demo />);
`,c={title:`Feedback/TipsPanel`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Grade de dicas curtas com uma ação cada, para apontar recursos novos no painel ou num diálogo. Ao agir, a dica vira concluída e a contagem no cabeçalho anuncia a mudança. Para passos que dependem uns dos outros, use o `ProgressTracker`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};