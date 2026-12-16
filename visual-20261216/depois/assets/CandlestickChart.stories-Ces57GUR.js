import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cc as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const closes = [102, 108, 104, 111, 118, 115, 121, 117, 126, 131, 128, 135];
  const data = closes.map((close, i) => {
    const open = i === 0 ? 100 : closes[i - 1];
    return {
      label: "Dia " + (i + 1),
      open,
      close,
      high: Math.max(open, close) + 3,
      low: Math.min(open, close) - 4,
    };
  });
  return <CandlestickChart label="Cotação diária" data={data} format={formatBrl} />;
}

render(<Demo />);
`,c={title:`Dados/CandlestickChart`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Abertura, máxima, mínima e fechamento por período. Alta vazada e baixa cheia, com tabela para leitor de tela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};