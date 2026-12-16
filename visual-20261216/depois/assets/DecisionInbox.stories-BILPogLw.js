import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ps as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const decisions = [
    {
      id: "renovar",
      title: "Renovar a assinatura do Figma?",
      detail: "12 licenças · R$ 9.600 por ano · renova em 5 dias",
      primary: "Renovar",
      secondary: "Trocar licenças",
    },
    {
      id: "remoto",
      title: "Aprovar sexta remota da equipe?",
      detail: "8 pessoas pediram · política atual permite 1 dia por semana",
      primary: "Aprovar",
      secondary: "Manter como está",
    },
    {
      id: "projeto",
      title: "Arquivar o projeto legado?",
      detail: "Sem acesso há 90 dias · 3 pessoas ainda têm link salvo",
      primary: "Arquivar",
      secondary: "Adiar",
      collapsed: true,
    },
  ];
  return <DecisionInbox decisions={decisions} onDecide={() => {}} />;
}

render(<Demo />);
`,c={title:`Assistente/DecisionInbox`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Decisões abertas com duas respostas rápidas cada, para aprovações, renovações e alertas de um clique. Ao responder, a linha confirma e dobra (dá para reabrir), e o título com a contagem é uma região ao vivo. Decisões que pedem formulário devem linkar para a página em vez de morar aqui.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};