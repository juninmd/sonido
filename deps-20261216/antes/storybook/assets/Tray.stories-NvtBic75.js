import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Q as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const GB = 1024 ** 3;
const itens = [
  { id: "npm", label: "npm-cache", value: 7.8 * GB, color: "var(--sn-color-accent)" },
  { id: "rust", label: "target (rust)", value: 8.6 * GB, color: "var(--sn-color-accent-2)" },
  { id: "tmp", label: "Temp do Windows", value: 5.5 * GB, color: "var(--sn-color-aqua)" },
  { id: "iso", label: "ubuntu-24.04.iso", value: 6.1 * GB, color: "var(--sn-color-gold)" },
];

function Demo() {
  const [marcados, setMarcados] = useState(["rust"]);
  const alternar = (id, el, cor) => {
    if (marcados.includes(id)) setMarcados(marcados.filter((m) => m !== id));
    else {
      flyTo(el, "[data-sn-fly-target]", { color: cor });
      setMarcados([...marcados, id]);
    }
  };
  return (
    <Stack direction="row" gap="lg" align="start">
      <Stack gap="sm" style={{ flex: "1 1 260px" }}>
        {itens.map((it) => (
          <Button
            key={it.id}
            variant={marcados.includes(it.id) ? "primary" : "secondary"}
            size="sm"
            onClick={(e) => alternar(it.id, e.currentTarget, it.color)}
          >
            {marcados.includes(it.id) ? "Marcado" : "Marcar"} {it.label} · {formatBytes(it.value)}
          </Button>
        ))}
      </Stack>
      <div style={{ flex: "1 1 220px" }}>
        <Tray
          title="Vai sair do disco"
          items={itens.filter((it) => marcados.includes(it.id))}
          onRemove={(id) => setMarcados(marcados.filter((m) => m !== id))}
          onConfirm={() => setMarcados([])}
        />
      </div>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/Tray`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Bandeja que junta itens marcados em qualquer lugar da tela, mostra o total e confirma tudo com um botão. Combine com flyTo() para um cometa voar do clique até ela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};