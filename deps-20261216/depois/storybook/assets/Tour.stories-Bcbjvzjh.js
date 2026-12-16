import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,tt as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="md">
      <Stack direction="row">
        <Button id="tour-novo">Novo pedido</Button>
        <Button id="tour-exportar" variant="secondary">
          Exportar
        </Button>
      </Stack>
      <Stack direction="row">
        <Button variant="ghost" onClick={() => setOpen(true)}>
          Fazer o tour
        </Button>
      </Stack>
      <Tour
        open={open}
        onClose={() => setOpen(false)}
        steps={[
          { target: "#tour-novo", title: "Comece aqui", body: "Registre a primeira venda." },
          { target: "#tour-exportar", title: "Leve seus dados", body: "Baixe tudo em planilha." },
          { title: "Pronto", body: "Você já sabe o essencial." },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/Tour`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Passo a passo guiado que destaca partes da tela, com foco preso e Esc para sair.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};