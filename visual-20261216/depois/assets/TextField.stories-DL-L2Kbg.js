import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,na as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("juninmd@");
  return (
    <Grid min="240px">
      <TextField
        label="Nome da coleção"
        placeholder="Ex.: Zerar em 2027"
        hint="Aparece no topo da biblioteca."
        iconEnd={<Icon name="star" />}
      />
      <TextField
        label="E-mail"
        icon={<Icon name="mail" />}
        value={value}
        onChange={(x) => {
          setValue(x.target.value);
        }}
        error={
          /^\\S+@\\S+\\.\\S+$/.test(value)
            ? undefined
            : "Digite um e-mail válido, como nome@site.com."
        }
      />
      <TextField multiline label="Anotações" placeholder="O que você achou do final?" />
      <TextField compact hideLabel label="Nova tag" placeholder="+ tag (Enter)" style={{ width: 144 }} />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Formulários/TextField`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Campo de texto (ou `multiline`) com rótulo visível, dica e erro. O erro marca `aria-invalid` e substitui a dica; o texto do erro diz como corrigir. `compact` + `hideLabel` dão a versão em linha (32px), com o rótulo só para leitores de tela."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};