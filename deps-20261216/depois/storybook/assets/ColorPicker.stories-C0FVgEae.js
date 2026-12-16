import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,nc as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [color, setColor] = useState("#7c5cff");
  const presets = [
    { value: "#5b8cff", label: "Azul" },
    { value: "#13b3a0", label: "Verde-água" },
    { value: "#e8b000", label: "Âmbar" },
    { value: "#a651f0", label: "Roxo" },
    { value: "#e5484d", label: "Vermelho" },
  ];
  return (
    <Grid min="260px">
      <Stack gap="md">
        <ColorPicker
          label="Cor do agente"
          value={color}
          onValueChange={setColor}
          alpha
          presets={presets}
        />
        <Stack direction="row" gap="md" wrap={false}>
          <span
            aria-hidden
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: "1px solid var(--sn-color-border)",
              backgroundColor: color,
            }}
          />
          <Text numeric>{color.toUpperCase()}</Text>
        </Stack>
        <Text tone="dim">Clique no botão para abrir o cartão com opacidade.</Text>
      </Stack>
      <ColorPickerPanel value={color} onValueChange={setColor} presets={presets} />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Formulários/ColorPicker`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Botão com a amostra e o hexadecimal que abre um cartão de cor num `Popover`: área de saturação e brilho arrastável, trilhas de matiz e opacidade, campo hexadecimal que também lê `rgb()` e amostras rápidas em grupo de rádio. O `ColorPickerPanel` é o mesmo cartão solto, para montar num formulário ou numa página de configurações. Com poucas cores fixas, uma fileira de amostras basta."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};