import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ri as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const M = [
  ["sn-m-rise", "rise"],
  ["sn-m-pop", "pop"],
  ["sn-m-drop", "drop"],
  ["sn-m-slide", "slide"],
  ["sn-m-unfold", "unfold"],
  ["sn-m-roll", "roll"],
  ["sn-m-star", "star"],
  ["sn-m-bump", "bump"],
  ["sn-m-shake", "shake"],
  ["sn-m-flash", "flash"],
  ["sn-m-tick-up", "tick-up"],
  ["sn-m-tick-down", "tick-down"],
];
const L = [
  ["sn-m-ping", "ping"],
  ["sn-m-blink", "blink"],
  ["sn-m-glow", "glow"],
  ["sn-m-halo", "halo"],
  ["sn-m-float", "float"],
  ["sn-m-wiggle", "wiggle"],
  ["sn-m-spin", "spin"],
  ["sn-m-shimmer", "shimmer"],
];
const box = {
  padding: "var(--sn-space-2-5) var(--sn-space-3)",
  borderRadius: "var(--sn-radius-control)",
  border: "1px solid var(--sn-color-border)",
  background: "var(--sn-color-surface)",
  font: "600 var(--sn-text-xs) var(--sn-font-mono)",
  display: "inline-block",
};
function Demo() {
  const [kValue, setKValue] = useState(0);
  return (
    <Stack>
      <Stack direction="row">
        <Button
          size="sm"
          onClick={() => {
            setKValue(kValue + 1);
          }}
        >
          Tocar de novo
        </Button>
        <Text size="xs" tone="dim">Uma vez</Text>
      </Stack>
      <Stack direction="row" key={kValue}>
        {M.map((m, i) => (
          <span key={m[0]} className={m[0]} style={Object.assign({ "--i": i }, box)}>
            {m[1]}
          </span>
        ))}
      </Stack>
      <Text size="xs" tone="dim">Em loop</Text>
      <Stack direction="row">
        {L.map((m) => (
          <span
            key={m[0]}
            className={m[0]}
            style={Object.assign({}, box, {
              color: m[1] === "ping" ? "var(--sn-color-danger)" : undefined,
            })}
          >
            {m[1]}
          </span>
        ))}
      </Stack>
      <Stack direction="row">
        <span className="sn-m-strike" data-fresh key={"s" + kValue} style={box}>
          tarefa riscada
        </span>
        <span className="sn-m-raise" style={box}>
          raise (hover)
        </span>
        <span className="sn-m-tilt" style={box}>
          tilt (hover)
        </span>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/Motion`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"A camada `motion.css`: classes `sn-m-*` reunidas do canto-widget, pobre-lingo e games-gallery. Entradas (rise, pop, drop, slide, unfold, roll), feedback (star, bump, shake, flash, tick-up/down, strike), indicadores em loop (ping, blink, spin, shimmer), chamarizes que tocam uma ou duas vezes (glow, halo, float, wiggle), saídas (exit-swipe/archive/trash) e hovers (raise, lift, tilt). Escalone com `--i`. Tudo sob reduced-motion; `data-paused` no `<html>` pausa tudo."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};