import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,un as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [current, setCurrent] = useState(1);
  return (
    <Stack>
      <Stepper
        current={current}
        steps={[
          { label: "Conta", description: "E-mail e senha" },
          { label: "Perfil", description: "Nome e avatar" },
          { label: "Biblioteca", description: "Importar da Steam" },
          { label: "Pronto" },
        ]}
      />
      <Stepper
        collapseLabels={false}
        current={current}
        steps={[{ label: "Conta" }, { label: "Perfil" }, { label: "Biblioteca" }, { label: "Pronto" }]}
      />
      <Stack direction="row">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setCurrent(Math.max(0, current - 1));
          }}
        >
          Voltar
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setCurrent(Math.min(3, current + 1));
          }}
        >
          Avançar
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/Stepper`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Indicador de etapas horizontal ou vertical: feita (check), atual (destaque) e pendente. Em até 520px de largura só o rótulo do passo atual aparece; `collapseLabels={false}` mantém todos (o segundo indicador do exemplo)."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};