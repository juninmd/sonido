import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Qi as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [status, setStatus] = useState("paused");
  const [current, setCurrent] = useState(42);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState("off");
  return (
    <MediaControls
      status={status}
      title="Nightcall"
      subtitle="Kavinsky"
      time={{ current, duration: 258 }}
      onSeek={setCurrent}
      onPlayPause={() => setStatus(status === "playing" ? "paused" : "playing")}
      onNext={() => setCurrent(0)}
      onPrevious={() => setCurrent(0)}
      volume={volume}
      onVolumeChange={setVolume}
      muted={muted}
      onMuteToggle={() => setMuted(!muted)}
      shuffle={shuffle}
      onShuffleToggle={() => setShuffle(!shuffle)}
      repeat={repeat}
      onRepeatCycle={() =>
        setRepeat(repeat === "off" ? "all" : repeat === "all" ? "one" : "off")
      }
      actions={<Button size="sm" variant="ghost">Curtir</Button>}
    />
  );
}

render(<Demo />);
`,c={title:`Mídia/MediaControls`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Transporte de áudio ou vídeo: capa, tempo, busca, play/pause, faixa anterior e próxima, volume, aleatório e repetição. O estado e a engine ficam no app; o componente só desenha e devolve as ações.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};