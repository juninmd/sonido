import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{fi as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <ProfileMenu
      name="Lena Hartmann"
      email="lena.hartmann@empresa.com.br"
      items={[
        { id: "conta", label: "Minha conta", icon: <Icon name="user" size={17} /> },
        { id: "notificacoes", label: "Notificações", icon: <Icon name="star" size={17} />, badge: 3 },
        { id: "config", label: "Configurações", icon: <Icon name="gear" size={17} /> },
        { id: "sair", label: "Sair", icon: <Icon name="home" size={17} /> },
      ]}
      setup={{ done: 3, total: 5, next: "Adicionar uma foto de perfil", onContinue: () => {} }}
    />
  );
}

render(<Demo />);
`,c={title:`Navegação/ProfileMenu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"O cartão atrás do avatar no cabeçalho: quem entrou, o progresso de completar o perfil com o próximo passo e as ações da conta em papel de menu (setas movem, Home e End pulam). Para menus longos com submenus, use o `DropdownMenu`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};