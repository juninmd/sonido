import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { MediaControls } from "../index";

const code = `function Demo() {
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
`;

const meta: Meta<typeof MediaControls> = {
  title: "Mídia/MediaControls",
  component: MediaControls,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Transporte de áudio ou vídeo: capa, tempo, busca, play/pause, faixa anterior e próxima, volume, aleatório e repetição. O estado e a engine ficam no app; o componente só desenha e devolve as ações.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof MediaControls> = { render: () => <LiveExample code={code} /> };
