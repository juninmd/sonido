import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ys as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("nada ainda");
  const cmd = (id, label, group, i, hint) => ({
    id: id,
    label: label,
    group: group,
    icon: <Icon name={i} />,
    hint: hint,
    run: () => {
      setLast(label);
    },
  });
  const C = [
    cmd("home", "Ir para Início", "Navegar", "home", "1"),
    cmd("lib", "Abrir Biblioteca", "Navegar", "grid", "2"),
    cmd("stats", "Ver Estatísticas", "Navegar", "chart", "3"),
    cmd("add", "Adicionar jogo", "Ações", "plus"),
    { ...cmd("theme", "Alternar tema", "Ações", "moon"), shortcut: ["Ctrl", "T"] },
    cmd("prefs", "Preferências", "Conta", "gear"),
  ];
  const games = ["Hollow Knight", "Hades", "Celeste", "Outer Wilds", "Elden Ring", "Hi-Fi Rush"];
  // Itens dinâmicos: a função recebe a busca e devolve a lista já filtrada (aqui, até 3 jogos).
  const commands = (q) => {
    const fixed = C.filter((c) => !q.trim() || fuzzyMatch(q, c.label + " " + c.group));
    if (!q.trim()) return fixed;
    const found = games
      .filter((g) => foldText(g).includes(foldText(q.trim())))
      .slice(0, 3)
      .map((g) => cmd(\`game:\${g}\`, g, "Jogos", "game"));
    return [...fixed, ...found];
  };
  return (
    <Stack direction="row">
      <Button
        onClick={() => {
          setOpen(true);
        }}
        iconStart={<Icon name="search" />}
      >
        Abrir paleta
      </Button>
      <Text tone="dim" size="xs">
        {"ou "}
        <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>
        {" · último: "}
        <b style={{ color: "var(--sn-color-text)" }}>{last}</b>
      </Text>
      <CommandPalette
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        onOpen={() => {
          setOpen(true);
        }}
        commands={commands}
        limit={8}
        emptyText={(q) => \`Nada encontrado para “\${q}”.\`}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/CommandPalette`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Paleta de comandos (Ctrl/⌘+K) sobre `<dialog>`: busca que ignora acentos, grupos, ↑↓ e Enter, combobox + listbox com `aria-activedescendant`. Para itens dinâmicos passe `commands` como função da busca; `filter` troca o filtro padrão e `limit` corta os resultados. Com lista fixa, a busca é difusa por padrão (“tdd” acha “Tabela de dados”), ordenada pela qualidade e com as letras destacadas; `fuzzy={false}` volta ao filtro por trecho. `shortcut` mostra o atalho em teclas e `fuzzyMatch` está exportado para listas dinâmicas."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};