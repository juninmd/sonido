import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kt as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
  const [emails, setEmails] = useState(["ana@empresa.com"]);
  const [tags, setTags] = useState(["RPG", "cooperativo"]);
  return (
    <Stack gap="xl">
      <TagInput
        label="Convites por e-mail"
        hint="Cole vários endereços de uma vez: vírgulas e quebras viram chips."
        value={emails}
        onChange={setEmails}
        placeholder="nome@empresa.com"
        splitOnSpace
        avatar
        max={5}
        normalize={(t) => t.trim().toLowerCase()}
        validate={(t) => (EMAIL.test(t) ? true : "Não parece um e-mail: " + t)}
      />
      <TagInput
        label="Tags da coleção"
        hint="Enter ou vírgula cria o chip; Backspace apaga o último."
        value={tags}
        onChange={setTags}
        placeholder="ex.: roguelike"
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/TagInput`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Vários valores em um campo só, como chips: Enter, vírgula, Tab e colagem de lista criam chips, e cada valor passa por `normalize` e `validate` antes, com o erro embaixo do campo. Backspace num campo vazio marca o último chip e apaga no segundo toque; as setas andam entre os chips, e cada adição ou remoção é anunciada. Use o `Combobox` quando os valores vêm de uma lista fixa."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};