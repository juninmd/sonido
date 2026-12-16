import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const options = [
    { id: "incremental", label: "Sincronizar só o novo", reason: "Só 4% das linhas mudaram desde ontem.", signal: 3 },
    { id: "completa", label: "Atualizar tudo", reason: "Reconstrói cada tabela do zero.", signal: 1 },
    { id: "manual", label: "Perguntar antes", reason: "Nada roda sem a sua confirmação.", signal: 0 },
  ];
  return <SmartRecommendation options={options} onAccept={() => {}} onUndo={() => {}} />;
}

render(<Demo />);
`,c={title:`Assistente/SmartRecommendation`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Cartão de sugestão com sinal de confiança em palavras e barrinhas: a primeira opção é a recomendada, as outras ficam em "Outras opções" para trocar antes de aceitar. Aceitar confirma no lugar e oferece desfazer. Para escolhas sem favorita clara, mostre as opções lado a lado.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};