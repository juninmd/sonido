import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ql as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <EmptyState
      id="vazio-biblioteca"
      icon={
        <svg viewBox="0 0 24 24" width={26} height={26}>
          <path
            d="M4 7h16M4 12h10M4 17h6"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      }
      title="Nada por aqui ainda"
      titleAs="h2"
      description="Adicione uma pasta de jogos ou conecte uma loja para começar."
      action={<Button press>Adicionar pasta</Button>}
    />
  );
}

render(<Demo />);
`,c={title:`Feedback/EmptyState`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Estado vazio ou de erro recuperável: ícone, título, descrição e uma ação. O título é um parágrafo; `titleAs` troca por um heading quando o estado ocupa a página ou a seção. `id`, `className` e `aria-*` vão para o elemento raiz."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};