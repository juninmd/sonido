import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [q, setQ] = useState(["4k", "1080p"]);
  const link = "https://app.exemplo.com/addon/q=" + (q.join(",") || "todas") + "/manifest.json";
  return (
    <Grid min="300px" gap="xl" align="start">
      <Card>
        <SettingRow title="Qualidade de vídeo" meta={q.length + " selecionadas"}>
          <FilterChips
            multiple
            check
            label="Qualidade de vídeo"
            chips={[
              { key: "4k", label: "4K" },
              { key: "1080p", label: "1080p" },
              { key: "720p", label: "720p" },
            ]}
            values={q}
            onChangeValues={setQ}
          />
        </SettingRow>
      </Card>
      <ResultPanel
        title="Tudo pronto para começar."
        description="O link muda conforme as opções escolhidas."
        summary={<Badge>{q.length} qualidades</Badge>}
        updateKey={link}
        actions={<Button variant="primary">Instalar</Button>}
        footnote="As escolhas são aplicadas ao link."
      >
        <CopyField label="Link personalizado" value={link} />
      </ResultPanel>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Formulários/ResultPanel`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Painel de resultado ao vivo para telas de configuração em duas colunas: o que a pessoa montou, o selo "Atualizado agora" (o ponto pulsa quando `updateKey` muda) e as ações.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};