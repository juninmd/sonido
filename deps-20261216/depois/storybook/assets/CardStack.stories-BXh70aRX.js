import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,vc as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`const albuns = [
  { tipo: "Álbum · 2026", nome: "Vidro e Maré", info: "Indie, 11 faixas · 42 min", tone: "violet" },
  { tipo: "EP · 2025", nome: "Coral Elétrico", info: "Synthpop, 5 faixas · 19 min", tone: "accent" },
  { tipo: "Ao vivo · 2024", nome: "Sereno no Cais", info: "MPB, 14 faixas · 61 min", tone: "aqua" },
  { tipo: "Álbum · 2023", nome: "Ouro Velho", info: "Jazz, 9 faixas · 48 min", tone: "gold" },
];

function Demo() {
  return (
    <CardStack
      label="Sugestões de álbuns"
      items={albuns}
      getKey={(a) => a.nome}
      getLabel={(a) => a.nome}
      getTone={(a) => a.tone}
      renderItem={(a) => (
        <>
          <Text size="xs" tone="dim">{a.tipo}</Text>
          <Text as="h3" size="lg" weight="strong">{a.nome}</Text>
          <Text size="xs" tone="dim">{a.info}</Text>
        </>
      )}
    />
  );
}

render(<Demo />);
`,c={title:`Ações/CardStack`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Pilha de cartões para decidir rápido: arraste para a direita para salvar e para a esquerda para pular. Botões e setas fazem o mesmo, o resultado é anunciado e dá para desfazer.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};