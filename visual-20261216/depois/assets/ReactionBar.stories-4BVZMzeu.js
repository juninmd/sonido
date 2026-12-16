import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Rr as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Stack gap="md">
      <ReactionBar
        label="Reações ao post"
        reactions={{
          like: { count: 42, active: true },
          comment: { count: 7 },
          repost: { count: 3 },
          share: { count: 1280 },
        }}
        onReact={() => {}}
      />
      <ReactionBar
        label="Avalie a resposta"
        actions={["like", "share"]}
        reactions={{ like: { count: 0 }, share: { count: 1 } }}
        onReact={() => {}}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/ReactionBar`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Curtir, comentar, repostar e compartilhar numa pílula só, com contadores compactos que rolam ao mudar. Curtir e repostar são alternáveis (o coração preenche e conta sobe e desce); comentar e compartilhar só avisam via `onReact`. Cada botão é um toggle com o número no nome acessível."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};