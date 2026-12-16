import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Wi as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [list, setList] = useState([
    "O Sonido tem 8 temas, i18n em pt, en e es, e roda axe nos oito temas.",
    "Corrigindo: são 8 temas mesmo, e a auditoria roda no check.",
  ]);
  const [version, setVersion] = useState(1);
  return (
    <Stack gap="xl">
      <div data-sn-message>
        <Text>{list[version]}</Text>
        <MessageActions
          text={list[version]}
          versions={list}
          version={version}
          onVersionChange={setVersion}
          onRegenerate={() => {
            const next = [...list, "Nova tentativa: a paleta roda em 140 a 240ms nos oito temas."];
            setList(next);
            setVersion(next.length - 1);
          }}
        />
      </div>
      <div data-sn-message>
        <Text tone="dim">Sem o alternador de versões, só copiar e ouvir:</Text>
        <MessageActions text="Resposta curta para ouvir." versions={1} actions={["copy", "speak"]} quiet={false} />
      </div>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/MessageActions`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Barra de ações sob a resposta do assistente: copiar o texto, gerar de novo com alternador entre versões, avaliar com polegar para cima ou para baixo (o negativo abre motivos rápidos e um campo de texto) e ler em voz alta. Ela fica apagada até a mensagem ou a barra receberem hover ou foco, e muda de versão zera o voto e a leitura.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};