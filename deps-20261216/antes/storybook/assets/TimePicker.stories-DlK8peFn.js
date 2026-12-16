import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,vt as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const [runAt, setRunAt] = useState("09:30");
  const [digest, setDigest] = useState("21:00");
  return (
    <Grid min="180px">
      <TimePicker
        label="Executa às"
        value={runAt}
        onChange={setRunAt}
        step={15}
        hint="Todo dia útil, no seu fuso horário."
      />
      <TimePicker
        label="Resumo do dia às"
        value={digest}
        onChange={setDigest}
        step={30}
        min="06:00"
        hint="Entre 6h e 23h. Digite 930 ou 9:30 pm."
      />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Formulários/TimePicker`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Hora do dia para digitar ou escolher: o mesmo visual do `TextField`, com lista a cada `step` minutos entre `min` e `max`, no ciclo de 12 ou 24 horas do locale. Digitar "930", "21.30" ou "9:30 pm" funciona; o que não é hora válida (ou sai do intervalo) volta ao último valor bom ao sair do campo. As setas abrem e movem, PageUp/PageDown andam de hora em hora.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};