import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,rr as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [q, setQ] = useState(["4k", "1080p"]);
  const [fallback, setFallback] = useState(true);
  return (
    <Stack gap="lg">
      <SettingRow
        title="Qualidade de vídeo"
        description="Selecione as resoluções que deseja encontrar."
        meta={q.length + " selecionadas"}
      >
        <FilterChips
          multiple
          check
          label="Qualidade de vídeo"
          chips={[
            { key: "4k", label: "4K" },
            { key: "1080p", label: "1080p" },
            { key: "720p", label: "720p" },
            { key: "cam", label: "CAM/TS" },
          ]}
          values={q}
          onChangeValues={setQ}
        />
      </SettingRow>
      <SettingSwitch
        label="Fallback automático"
        description="Mostra alternativas se a sua preferência não estiver disponível."
        checked={fallback}
        onChange={setFallback}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/SettingRow`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Linha de configuração: título, descrição, resumo da escolha ("4 selecionadas") e o controle. `SettingSwitch` é a versão liga/desliga em cartão. Combine com `FilterChips check`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};