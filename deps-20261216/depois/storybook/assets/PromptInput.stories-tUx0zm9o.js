import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,ti as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState("");
  return (
    <Stack gap="md">
      <PromptInput
        label="Mensagem para o assistente"
        placeholder="Pergunte alguma coisa"
        accept="image/*,.pdf,.csv"
        busy={busy}
        onStop={() => setBusy(false)}
        onSubmit={(text, files) => {
          setSent(text || files.length + " anexo(s)");
          setBusy(true);
        }}
        tools={<Badge tone="violet">Modo análise</Badge>}
      />
      <Text tone="dim" size="xs">
        {sent ? "Enviado: " + sent : "Nada enviado ainda."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/PromptInput`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Compositor de mensagem: cresce com o texto, Enter envia, Shift+Enter quebra linha, aceita anexos e troca enviar por parar durante a resposta.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};