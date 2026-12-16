import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,li as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [progress, setProgress] = useState(null);
  const status = progress === null ? "idle" : progress >= 100 ? "done" : "busy";
  useEffect(() => {
    if (progress === null) return;
    const t = setTimeout(
      () => setProgress(progress >= 100 ? null : progress + 10),
      progress >= 100 ? 2000 : 250,
    );
    return () => clearTimeout(t);
  }, [progress]);
  return (
    <Stack direction="row">
      <ProgressButton status={status} progress={progress ?? 0} onClick={() => setProgress(0)}>
        Baixar relatório
      </ProgressButton>
      <ProgressButton status="error" errorLabel="Falhou, tentar de novo" />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/ProgressButton`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Botão que mostra o andamento dentro dele para baixar, exportar ou enviar, sem perder o foco.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};