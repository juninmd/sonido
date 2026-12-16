import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{en as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const pessoas = [
  { nome: "Marina Lopes", msg: "Mandou a mixagem final" },
  { nome: "Caio Prado", msg: "Comentou em Vidro fosco" },
  { nome: "Rita Sá", msg: "Convite para a sessão de sábado" },
];

function Demo() {
  const [aviso, setAviso] = useState("");
  return (
    <Stack gap="sm" style={{ maxWidth: 440 }}>
      {pessoas.map((p) => (
        <SwipeRow
          key={p.nome}
          itemLabel={p.nome}
          actions={[
            { label: "Arquivar", onSelect: () => setAviso(\`Arquivado: \${p.nome}\`) },
            { label: "Excluir", tone: "danger", onSelect: () => setAviso(\`Excluído: \${p.nome}\`) },
          ]}
        >
          <Stack direction="row" gap="sm" align="center" wrap={false}>
            <Avatar name={p.nome} size={36} />
            <Stack gap="none">
              <Text weight="strong">{p.nome}</Text>
              <Text size="xs" tone="dim">{p.msg}</Text>
            </Stack>
          </Stack>
        </SwipeRow>
      ))}
      <Text size="xs" tone="dim" aria-live="polite">{aviso}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/SwipeRow`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Linha que revela ações ao ser arrastada para o lado, como em apps de celular. O botão ⋯ abre as mesmas ações, então arrastar nunca é o único caminho (WCAG 2.5.7).`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};