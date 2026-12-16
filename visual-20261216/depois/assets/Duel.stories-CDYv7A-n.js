import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$o as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [aValue, setAValue] = useState(12);
  const [bValue, setBValue] = useState(9);
  return (
    <Stack>
      <Duel
        a={{
          id: "a",
          name: "Ana Lima",
          score: aValue,
          detail: "2 mentiras · 5 acertos",
        }}
        b={{
          id: "b",
          name: "Bruno Reis",
          score: bValue,
          detail: "4 mentiras · 3 acertos",
        }}
      />
      <Stack direction="row" justify="center">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setAValue(aValue + 3);
          }}
        >
          +3 Ana
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setBValue(bValue + 3);
          }}
        >
          +3 Bruno
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/Duel`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Placar de duelo (treta-aovivo/eleicoes-radar): VS, coroa que cai e balança sobre o líder, anel dourado que brilha e rótulo "vencendo" anunciado por aria-live.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};