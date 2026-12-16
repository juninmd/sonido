import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ac as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const config = [
    'import { defineAgent } from "@acme/agents";',
    "",
    "export const reviewer = defineAgent({",
    '  name: "Code reviewer",',
    '  model: "claude-opus",',
    '  tools: ["github", "linear"],',
    "  // Perguntar antes de qualquer coisa sair do repositório",
    '  approval: { required: true, timeout: "2h" },',
    "  maxSteps: 24,",
    "});",
  ].join("\\n");
  const install = ["$ npm create sonido meu-app", "$ cd meu-app", "$ npm run dev"].join("\\n");
  return (
    <Stack gap="lg">
      <Text tone="dim">Configuração de um agente revisor, um comando de terminal e um JSON:</Text>
      <CodeBlock
        code={config}
        language="ts"
        filename="agents/reviewer.ts"
        showLineNumbers
        highlightLines={[8]}
      />
      <CodeBlock code={install} language="bash" />
      <CodeBlock
        code={'{"tema":"hueco-mundo","componentes":164,"temas":8,"acessivel":true}'}
        language="json"
        showLineNumbers
        wrap
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/CodeBlock`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Bloco de código para ler e copiar: cabeçalho com o nome do arquivo ou da linguagem, botão de copiar com retorno para leitores de tela, números de linha que ficam parados ao rolar, linhas marcadas e um colorizador próprio para TypeScript, JavaScript, JSON, Bash e Python. Linhas longas rolam por dentro ou quebram com `wrap`, e o código selecionado sai limpo, sem os números."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};