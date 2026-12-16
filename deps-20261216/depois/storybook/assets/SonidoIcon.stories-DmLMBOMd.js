import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ln as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [q, setQ] = useState("");
  const lista = sonidoIconNames.filter((n) => n.includes(q.trim().toLowerCase()));
  return (
    <Stack gap="md" style={{ maxWidth: 520 }}>
      <TextField label="Buscar ícone" value={q} onChange={(e) => setQ(e.target.value)} />
      <Grid min="88px" gap="sm">
        {lista.map((n) => (
          <Stack key={n} gap="sm" style={{ alignItems: "center" }}>
            <SonidoIcon name={n} size={24} />
            <Text tone="dim" size="xs">{n}</Text>
          </Stack>
        ))}
      </Grid>
      {lista.length === 0 && <Text tone="dim">Nenhum ícone com esse nome.</Text>}
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/SonidoIcon`,component:n,parameters:{sonido:{code:s},docs:{description:{component:'Ícones de traço 24×24 que herdam `currentColor`, então acompanham o tema e o contraste do texto. Decorativos por padrão (`aria-hidden`); passe `label` quando o ícone for a única informação de um controle. `size="1em"` acompanha o texto.'}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Galeria`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Galeria,u as __namedExportsOrder,c as default};