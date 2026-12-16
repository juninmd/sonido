import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,nn as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <Grid min="160px" gap="sm">
      <Surface depth="raised">
        <Stack gap="xs">
          <Text weight="strong">raised</Text>
          <Text size="xs" tone="dim">Cartões e menus sobre o fundo</Text>
        </Stack>
      </Surface>
      <Surface depth="flat">
        <Stack gap="xs">
          <Text weight="strong">flat</Text>
          <Text size="xs" tone="dim">Barras e faixas</Text>
        </Stack>
      </Surface>
      <Surface depth="recessed">
        <Stack gap="xs">
          <Text weight="strong">recessed</Text>
          <Text size="xs" tone="dim">Campos e poços de dados</Text>
        </Stack>
      </Surface>
      <Surface depth="raised" tone="aqua">
        <Stack gap="xs">
          <Text weight="strong">tone="aqua"</Text>
          <Text size="xs" tone="dim">Tinta funcional: progresso</Text>
        </Stack>
      </Surface>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Surface`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Material de vidro do Sonido como bloco simples. `raised` flutua, `flat` é vidro sem sombra e `recessed` afunda, para campos e áreas de leitura. Com transparência reduzida vira superfície opaca."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=`render(
  <Surface specular padding="lg">
    <Stack gap="xs">
      <Text weight="strong">Passe o ponteiro sobre o cartão</Text>
      <Text tone="dim">O reflexo acompanha a borda.</Text>
    </Stack>
  </Surface>,
);
`,d={render:()=>(0,o.jsx)(r,{code:u})},f=[`Exemplo`,`Reflexo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={specularCode} />
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Exemplo,d as Reflexo,f as __namedExportsOrder,c as default};