import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{W as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [status, setStatus] = useState("paused");
  const [current, setCurrent] = useState(42);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [rate, setRate] = useState(1);
  const [caption, setCaption] = useState(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [pip, setPip] = useState(false);
  const [idle, setIdle] = useState(false);
  return (
    <div style={{ position: "relative", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: "var(--sn-radius-lg)", background: "var(--sn-color-surface-hover)" }}>
      <VideoControls
        status={status}
        time={{ current, duration: 1320 }}
        buffered={current + 240}
        marks={[
          { start: 0, end: 85, kind: "intro" },
          { start: 1210, end: 1320, kind: "credits" },
        ]}
        onSeek={setCurrent}
        onPlayPause={() => setStatus(status === "playing" ? "paused" : "playing")}
        volume={volume}
        onVolumeChange={setVolume}
        muted={muted}
        onMuteToggle={() => setMuted(!muted)}
        rate={rate}
        onRateChange={setRate}
        captionTracks={[
          { key: "pt", label: "Português" },
          { key: "en", label: "English" },
        ]}
        captionKey={caption}
        onCaptionsChange={setCaption}
        fullscreen={fullscreen}
        onFullscreenToggle={() => setFullscreen(!fullscreen)}
        pictureInPicture={pip}
        onPictureInPictureToggle={() => setPip(!pip)}
        idle={idle}
        actions={<Button size="sm" variant="ghost">Transmitir</Button>}
      />
    </div>
  );
}

render(<Demo />);
`,c={title:`Mídia/VideoControls`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Barra de controles sobre o palco de vídeo: play/pausa, busca com carregado e marcas de pular, tempo, volume, velocidade, legendas, picture-in-picture e tela cheia. Não toca no `<video>`: o app passa o estado e recebe os pedidos. Atalhos: Espaço ou K reproduz e pausa; ← e → andam 5 s; ↑ e ↓ mudam o volume; M muda o mudo; F tela cheia; P picture-in-picture. Com `idle`, a barra some e volta com o foco de teclado."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};