import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,it as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`function Demo() {
  return (
    <ToolCallGroup defaultOpen>
      <ToolCallCard
        name="search_web"
        summary="Preço do Sonido no npm"
        status="success"
        duration={842}
        args={{ query: "@juninmd/sonido", limit: 3 }}
        result={{ name: "@juninmd/sonido", version: "2.47.0" }}
        defaultOpen
      />
      <ToolCallCard
        name="read_file"
        summary="package.json"
        status="success"
        duration={120}
        args={{ path: "package.json" }}
        result="linhas 1 a 40 de package.json"
      />
      <ToolCallCard
        name="run_tests"
        summary="vitest run"
        status="running"
        duration={2400}
        args={{ command: "npm run test" }}
      />
      <ToolCallCard
        name="deploy"
        summary="Publicar no npm"
        status="error"
        duration={3100}
        args={{ tag: "latest" }}
        error="Token sem permissão de publicação."
        onRetry={() => {}}
        defaultOpen
      />
    </ToolCallGroup>
  );
}

render(<Demo />);
`,c={title:`Assistente/ToolCallCard`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Uma chamada de ferramenta do agente em uma linha: nome, resumo, estado e duração, com cronômetro ao vivo enquanto roda. Ao abrir, mostra argumentos e resultado em `CodeBlock` com cópia separada, a mensagem de erro com botão de tentar de novo, e abre sozinho quando falha. O `ToolCallGroup` resume várias chamadas sob um cabeçalho que conta quantas foram e quanto levaram no total."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};