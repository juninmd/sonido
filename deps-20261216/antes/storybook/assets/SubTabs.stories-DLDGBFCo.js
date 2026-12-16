import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,on as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("desejos");
  return (
    <Stack>
      <SubTabs
        label="Seções da Steam"
        value={value}
        onChange={setValue}
        items={[
          { key: "loja", label: "Loja" },
          { key: "desejos", label: "Desejos", badge: 12 },
          { key: "jogos", label: "Jogos" },
          { key: "atualizacoes", label: "Atualizações", badge: 1, tone: "hot" },
        ]}
      />
      <SubTabs
        label="Densidade"
        dense
        value={value}
        onChange={setValue}
        items={[
          { key: "loja", label: "Loja" },
          { key: "desejos", label: "Desejos", badge: 12 },
          { key: "jogos", label: "Jogos" },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/SubTabs`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Controle segmentado pequeno, do tamanho de uma linha, para as sub-abas de um painel (Status, GitHub, Steam). Porte do `SubTabs` do canto-widget: pílula compacta, contador, tom `hot` para novidade, `dense` para dividir a largura e `iconsOnly` para mostrar só o ícone até a seleção. Foco itinerante com setas, Home e End."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};