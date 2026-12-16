import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ja as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`const C = [
  ["clear", "Céu limpo"],
  ["cloudy", "Nublado"],
  ["fog", "Neblina"],
  ["drizzle", "Garoa"],
  ["rain", "Chuva"],
  ["storm", "Tempestade"],
  ["snow", "Neve"],
];
function Demo() {
  return (
    <Stack gap="xl">
      {[false, true].map((night) => (
        <Grid key={String(night)} min="88px" gap="md">
          {C.map(([c, nome]) => (
            <Stack key={c} gap="xs" align="center">
              <WeatherIcon condition={c} night={night} size={44} label={nome} />
              <Text size="xs" tone="dim">{nome}</Text>
            </Stack>
          ))}
        </Grid>
      ))}
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/WeatherIcon`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Ícones SVG animados do canto-widget: raios do sol girando, nuvem que flutua, gotas e flocos caindo, raio piscando, lua com estrelas. Parados com reduced-motion.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};