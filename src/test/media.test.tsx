import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AudioClipPlayer, Captions, Lyrics, MediaControls } from "..";

const time = { current: 42, duration: 210 };

describe("MediaControls", () => {
  it("mostra o tempo, busca e alterna play/pause", () => {
    const onSeek = vi.fn();
    const onPlayPause = vi.fn();
    render(
      <MediaControls
        status="paused"
        title="Nightcall"
        subtitle="Kavinsky"
        time={time}
        onSeek={onSeek}
        onPlayPause={onPlayPause}
        volume={0.5}
        onVolumeChange={() => {}}
      />,
    );
    expect(screen.getByText("0:42")).toBeInTheDocument();
    expect(screen.getByText("3:30")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Posição"), { target: { value: "90" } });
    expect(onSeek).toHaveBeenCalledWith(90);
    fireEvent.click(screen.getByRole("button", { name: "Tocar" }));
    expect(onPlayPause).toHaveBeenCalledOnce();
  });

  it("usa o rótulo de pausar quando está tocando e mostra a variante compacta", () => {
    const { container } = render(
      <MediaControls status="playing" title="Nightcall" time={time} onSeek={() => {}} onPlayPause={() => {}} compact />,
    );
    expect(screen.getByRole("button", { name: "Pausar" })).toBeInTheDocument();
    expect(container.querySelector(".sn-media--compact")).not.toBeNull();
  });

  it("desabilita o play e anuncia carregamento no buffer", () => {
    render(<MediaControls status="buffering" title="Nightcall" time={time} onSeek={() => {}} onPlayPause={() => {}} />);
    const button = screen.getByRole("button", { name: /Tocar/ });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("arrastar o volume com mudo ligado desliga o mudo antes de enviar o volume", () => {
    const calls: string[] = [];
    const onVolumeChange = vi.fn((_v: number) => calls.push("volume"));
    const onMuteToggle = vi.fn(() => calls.push("mute"));
    render(
      <MediaControls
        status="paused"
        title="Nightcall"
        time={time}
        onSeek={() => {}}
        onPlayPause={() => {}}
        volume={0.5}
        onVolumeChange={onVolumeChange}
        muted
        onMuteToggle={onMuteToggle}
      />,
    );
    fireEvent.change(screen.getByLabelText("Volume"), { target: { value: "30" } });
    expect(calls).toEqual(["mute", "volume"]);
    expect(onVolumeChange).toHaveBeenCalledWith(0.3);
  });

  it("arrastar o volume até zero com mudo ligado não desliga o mudo", () => {
    const onMuteToggle = vi.fn();
    render(
      <MediaControls
        status="paused"
        title="Nightcall"
        time={time}
        onSeek={() => {}}
        onPlayPause={() => {}}
        volume={0.5}
        onVolumeChange={() => {}}
        muted
        onMuteToggle={onMuteToggle}
      />,
    );
    fireEvent.change(screen.getByLabelText("Volume"), { target: { value: "0" } });
    expect(onMuteToggle).not.toHaveBeenCalled();
  });
});

describe("Lyrics", () => {
  it("busca o tempo da linha clicada e marca a ativa", () => {
    const onSeek = vi.fn();
    render(
      <Lyrics
        lines={[
          { time: 12, text: "primeira" },
          { time: 16, text: "segunda" },
        ]}
        activeIndex={1}
        onSeek={onSeek}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "primeira" }));
    expect(onSeek).toHaveBeenCalledWith(12);
    expect(screen.getByRole("button", { name: "segunda" }).closest("li")).toHaveAttribute("aria-current", "true");
  });

  it("sem onSeek, a letra é texto puro", () => {
    render(<Lyrics lines={[{ text: "sem tempo" }]} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("sem tempo")).toBeInTheDocument();
  });
});

describe("Captions", () => {
  const cues = [
    { start: 0, end: 3, text: "primeira fala" },
    { start: 3, end: 6, text: "segunda fala" },
  ];

  it("mostra a fala ativa e ajusta o offset em passos de 100 ms", () => {
    const onOffsetChange = vi.fn();
    render(<Captions cues={cues} activeIndex={1} offsetMs={100} onOffsetChange={onOffsetChange} />);
    expect(screen.getByText("segunda fala")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Antes" }));
    expect(onOffsetChange).toHaveBeenCalledWith(0);
    fireEvent.click(screen.getByRole("button", { name: "Depois" }));
    expect(onOffsetChange).toHaveBeenCalledWith(200);
    fireEvent.click(screen.getByRole("button", { name: "Zerar" }));
    expect(onOffsetChange).toHaveBeenLastCalledWith(0);
  });
});

describe("AudioClipPlayer", () => {
  it("alterna a velocidade e avisa a cada troca", () => {
    const onRateChange = vi.fn();
    render(<AudioClipPlayer src="/frase.mp3" label="Frase" onRateChange={onRateChange} />);
    const button = screen.getByRole("button", { name: /Velocidade: 1×/ });
    fireEvent.click(button);
    expect(onRateChange).toHaveBeenCalledWith(0.75);
    expect(screen.getByRole("button", { name: /Velocidade: 0.75×/ })).toBeInTheDocument();
  });
  it("aplica a velocidade inicial ao <audio>, não só depois de um clique", () => {
    const { container } = render(<AudioClipPlayer src="/frase.mp3" label="Frase" rates={[0.75, 1]} />);
    expect(screen.getByRole("button", { name: /Velocidade: 0.75×/ })).toBeInTheDocument();
    expect((container.querySelector("audio") as HTMLAudioElement).playbackRate).toBe(0.75);
  });
});

describe("MediaControls repeat", () => {
  it("anuncia um rótulo distinto para cada modo de repetição", () => {
    const common = {
      status: "paused" as const,
      title: "Nightcall",
      time,
      onSeek: () => {},
      onPlayPause: () => {},
      onRepeatCycle: () => {},
    };
    const { rerender } = render(<MediaControls {...common} repeat="off" />);
    expect(screen.getByRole("button", { name: "Repetir" })).toHaveAttribute("aria-pressed", "false");

    rerender(<MediaControls {...common} repeat="all" />);
    expect(screen.getByRole("button", { name: "Repetir tudo" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("button", { name: "Repetir" })).toBeNull();

    rerender(<MediaControls {...common} repeat="one" />);
    expect(screen.getByRole("button", { name: "Repetir faixa" })).toHaveAttribute("aria-pressed", "true");
  });
});
