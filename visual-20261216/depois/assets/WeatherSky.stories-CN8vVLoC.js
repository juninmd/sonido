import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const C = ["clear", "cloudy", "fog", "drizzle", "rain", "storm", "snow"];
const L = {
  clear: "Céu limpo",
  cloudy: "Nublado",
  fog: "Neblina",
  drizzle: "Garoa",
  rain: "Chuva",
  storm: "Tempestade",
  snow: "Neve",
};
function Demo() {
  const [condition, setCondition] = useState("storm");
  const [night, setNight] = useState(false);
  return (
    <Stack>
      <WeatherSky condition={condition} night={night} className="demo">
        <Stack direction="row" wrap={false} gap="lg" style={{ minHeight: 220 }}>
          <WeatherIcon condition={condition} night={night} size={84} />
          <div>
            <div style={{ font: "800 64px/1 var(--sn-font-display)" }}>
              {condition === "snow" ? "-2°" : condition === "clear" ? "29°" : "21°"}
            </div>
            <div style={{ font: "600 var(--sn-text-lg) / 1.3 var(--sn-font)" }}>
              {L[condition] + " · Franca, SP"}
            </div>
            <div style={{ fontSize: "var(--sn-text-xs)", opacity: 0.85 }}>
              Máx 27° · Mín 18° · Vento 14 km/h
            </div>
          </div>
        </Stack>
      </WeatherSky>
      <Stack direction="row">
        <FilterChips
          label="Condição"
          chips={C.map((x) => ({ key: x, label: L[x] }))}
          value={condition}
          onChange={(v) => {
            if (v) setCondition(v);
          }}
        />
        <Switch checked={night} onChange={setNight} label="Noite" />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/WeatherSky`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Cartão de clima do canto-widget com o céu vivo em canvas: sol com raios girando, estrelas que piscam e estrela cadente, nuvens, neblina, chuva com vento e respingos, neve e raios com clarão. DPR limitado, pausa quando a aba some e um quadro parado com reduced-motion.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};