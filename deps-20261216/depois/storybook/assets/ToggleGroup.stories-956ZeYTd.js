import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,st as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [align, setAlign] = useState("left");
  const [tags, setTags] = useState(["pdf"]);
  return (
    <Stack>
      <ToggleGroup type="single" value={align} onValueChange={setAlign} aria-label="Alinhamento">
        <ToggleGroup.Item value="left">Esquerda</ToggleGroup.Item>
        <ToggleGroup.Item value="center">Centro</ToggleGroup.Item>
        <ToggleGroup.Item value="right">Direita</ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup type="multiple" value={tags} onValueChange={setTags} variant="outline" aria-label="Formatos">
        <ToggleGroup.Item value="pdf">PDF</ToggleGroup.Item>
        <ToggleGroup.Item value="docx">DOCX</ToggleGroup.Item>
        <ToggleGroup.Item value="md">Markdown</ToggleGroup.Item>
      </ToggleGroup>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/ToggleGroup`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Conjunto de botões ligado/desligado. `type="single"` deixa uma opção ligada por vez (clicar na ligada a desliga); `type="multiple"` liga várias. Cada item é `ToggleGroup.Item` com `value`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};