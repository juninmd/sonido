import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ou as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [lang, setLang] = useState("en-US");
  const [density, setDensity] = useState("comfortable");
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  const [n, setN] = useState(1234.5);
  return (
    <Stack gap="lg">
      <Stack direction="row" gap="sm" align="center">
        {["pt-BR", "en-US", "es-AR", "ar-EG"].map((l) => (
          <Button key={l} size="sm" variant={l === lang ? "primary" : "secondary"} onClick={() => setLang(l)}>
            {l}
          </Button>
        ))}
        {["compact", "comfortable", "spacious"].map((d) => (
          <Button key={d} size="sm" variant={d === density ? "primary" : "ghost"} onClick={() => setDensity(d)}>
            {d}
          </Button>
        ))}
      </Stack>
      <SonidoProvider locale={lang} dir={lang.startsWith("ar") ? "rtl" : "ltr"} density={density}>
        <Stack direction="row" gap="xl" align="start">
          <Calendar value={dia} onChange={setDia} />
          <Card>
            <Stack gap="md">
              <NumberInput label="Valor" value={n} onChange={setN} step={0.5} />
              <Combobox label="Busca" options={[]} value={null} onChange={() => {}} clearable />
              <Button>Aplicar</Button>
            </Stack>
          </Card>
        </Stack>
      </SonidoProvider>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Temas/SonidoProvider`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Configura idioma (datas, números e textos internos), direção (`rtl`) e traduções de todos os componentes abaixo dele. Idiomas embutidos: pt, en e es."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};