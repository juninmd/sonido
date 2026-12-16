import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_a as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const mark = (d) => (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
      <path d={d} />
    </svg>
  );
  const logos = [
    { name: "Aurora", svg: mark("M12 3l9 18H3Z"), color: "#e5484d" },
    { name: "Bruma", svg: mark("M4 4h16v16H4z"), color: "#5b8cff", scale: 0.85 },
    { name: "Canto", svg: mark("M12 3a9 9 0 1 0 9 9h-9Z"), color: "#13b3a0" },
    { name: "Duna", svg: mark("M12 3c4 5 7 8.5 7 12a7 7 0 1 1-14 0c0-3.5 3-7 7-12Z"), color: "#e8b000" },
    { name: "Estrela", svg: mark("M12 2l2.8 6.6 7.2.7-5.4 4.9 1.6 7.1L12 17.7l-6.2 3.6 1.6-7.1L2 9.3l7.2-.7Z"), color: "#a651f0" },
    { name: "Faro", svg: mark("M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Z"), color: "#0190fe", href: "#faro" },
  ];
  return (
    <Stack gap="md">
      <Text tone="dim" style={{ textAlign: "center" }}>Usado por equipes em</Text>
      <LogoMarquee logos={logos} labels="beside" />
      <LogoMarquee logos={logos} labels="below" speed={30} direction="right" />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/LogoMarquee`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Faixa infinita de logos no estilo "confiado por": loop sem emenda, pausa no hover e sempre no foco de teclado, cada nome lido uma vez (as cópias do loop são inertes). Com movimento reduzido, vira uma fileira estática. Para três a cinco logos, uma fileira centrada lê melhor.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};