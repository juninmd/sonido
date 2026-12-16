import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,rs as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [snap, setSnap] = useState(0);
  return (
    <Drawer snapPoints={[0.5, 0.92]} onSnapChange={setSnap}>
      <Drawer.Trigger asChild>
        <Button variant="secondary">Opções da faixa</Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Handle />
        <Drawer.Header>
          <Drawer.Title>Brasa lenta</Drawer.Title>
          <Drawer.Description>Coral & Violeta · parada {snap + 1} de 2</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          {["Adicionar à playlist", "Compartilhar", "Curtir", "Baixar", "Ver artista", "Timer de sono"].map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close asChild>
            <Button variant="ghost">Fechar</Button>
          </Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Drawer`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Gaveta que sobe da base, com alça e pontos de parada (`snapPoints`, em fração da tela). Arraste para cima para abrir mais e para baixo para fechar; gesto rápido também vale, e a alça alterna as paradas pelo teclado. Com `responsive`, acima de 640px vira um diálogo centralizado. Partes: Trigger, Content, Handle, Header, Title, Description, Body, Footer e Close (Trigger e Close aceitam `asChild`)."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};