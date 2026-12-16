import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{du as t,i as n,n as r}from"./iframe-1GLSowdk.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a=`function Demo() {
  const { pref, setPref, animate } = useMotionPref();
  const [n, setN] = useState(0);
  const contar = () => {
    const t0 = performance.now();
    const passo = (agora) => {
      const v = countValue(0, 48213, agora - t0, animate ? 1400 : 0);
      setN(v);
      if (v < 48213) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  return (
    <Stack gap="lg" style={{ maxWidth: 420 }}>
      <RadioGroup
        label="Movimento"
        value={pref}
        onChange={setPref}
        options={Object.entries(MOTION_PREF_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <div style={{ font: "800 var(--sn-text-display) / 1 var(--sn-font-display)", fontVariantNumeric: "tabular-nums" }}>
        {Math.round(n).toLocaleString("pt-BR")}
      </div>
      <Stack direction="row" wrap={false}>
        <Button size="sm" onClick={contar}>Contar com easeOutCubic</Button>
        <Text tone="dim" size="xs">{animate ? "Animando" : "Sem animação"}</Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,o={title:`Movimento/useMotionPref`,parameters:{sonido:{code:a},docs:{description:{component:`Preferência de movimento salva no navegador e compartilhada entre componentes: Sistema segue o reduced-motion, Sempre força animação, Nunca desliga. BlackHole e flyTo já obedecem. Inclui easeOutCubic e countValue para contagens.`}}}},s={render:()=>(0,i.jsx)(r,{code:a})},c=[`Exemplo`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...s.parameters?.docs?.source}}}})))()}l();export{s as Exemplo,c as __namedExportsOrder,o as default};