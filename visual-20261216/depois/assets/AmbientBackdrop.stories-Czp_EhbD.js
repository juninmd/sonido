import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{dl as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [cValue, setCValue] = useState(0);
  const P = [null, ["#3fe3d3", "#7c5cff"], ["#ff8a4c", "#f5b73d"]];
  return (
    <div
      style={{
        position: "relative",
        height: 180,
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid var(--sn-color-border)",
      }}
    >
      <AmbientBackdrop position="absolute" colors={P[cValue] || undefined} />
      <Stack gap="md" style={{ position: "relative", padding: "var(--sn-space-5)" }}>
        <div
          style={{
            font: "800 var(--sn-text-xl) / 1 var(--sn-font-display)",
            letterSpacing: "-0.02em",
          }}
        >
          {cValue === 0 ? "Cores do tema" : "Cores da capa"}
        </div>
        <div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setCValue((cValue + 1) % 3);
            }}
          >
            Trocar cores
          </Button>
        </div>
      </Stack>
    </div>
  );
}

render(<Demo />);
`,c={title:`Superfícies/AmbientBackdrop`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Fundo decorativo com duas manchas desfocadas e vinheta. Sem `colors`, usa `--sn-amb-1/2` do tema (índigo e violeta no padrão; carmim e osso no Hueco Mundo). Passe cores da capa em foco para tingir a página."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};