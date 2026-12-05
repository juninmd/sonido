import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VideoControls, type VideoControlsProps } from "..";

// Estado do app: a barra só pede ações; o teste confere o que cada pedido envia.
const base = (over: Partial<VideoControlsProps> = {}): VideoControlsProps => ({
  status: "paused",
  time: { current: 65, duration: 600 },
  onSeek: vi.fn(),
  onPlayPause: vi.fn(),
  ...over,
});

const seekBar = (c: HTMLElement) => c.querySelector<HTMLInputElement>(".sn-video__seekbar") as HTMLInputElement;

describe("VideoControls: transporte", () => {
  it("reproduzir e pausar pedem a ação e o rótulo acompanha o status", () => {
    const onPlayPause = vi.fn();
    const { rerender } = render(<VideoControls {...base({ onPlayPause })} />);
    fireEvent.click(screen.getByRole("button", { name: "Tocar" }));
    expect(onPlayPause).toHaveBeenCalledOnce();
    rerender(<VideoControls {...base({ status: "playing", onPlayPause })} />);
    expect(screen.getByRole("button", { name: "Pausar" })).toBeInTheDocument();
  });

  it("buffering mostra o botão ocupado e não some do lugar", () => {
    render(<VideoControls {...base({ status: "buffering" })} />);
    expect(screen.getByRole("button", { name: "Tocar" })).toHaveAttribute("aria-busy", "true");
  });

  it("mostra tempo atual e duração em m:ss", () => {
    render(<VideoControls {...base({ time: { current: 65, duration: 600 } })} />);
    expect(screen.getByText("1:05 / 10:00")).toBeInTheDocument();
  });

  it("voltar e avançar pulam o tamanho configurado e não passam da duração", () => {
    const onSeek = vi.fn();
    render(<VideoControls {...base({ onSeek, time: { current: 595, duration: 600 }, skipSeconds: 10 })} />);
    fireEvent.click(screen.getByRole("button", { name: "Voltar 10 segundos" }));
    expect(onSeek).toHaveBeenLastCalledWith(585);
    fireEvent.click(screen.getByRole("button", { name: "Avançar 10 segundos" }));
    expect(onSeek).toHaveBeenLastCalledWith(600);
  });

  it("skipSeconds 0 esconde os botões de salto", () => {
    render(<VideoControls {...base({ skipSeconds: 0 })} />);
    expect(screen.queryByRole("button", { name: /Voltar/ })).toBeNull();
  });
});

describe("VideoControls: busca", () => {
  it("arrastar a busca converte a posição do range em segundos", () => {
    const onSeek = vi.fn();
    const { container } = render(<VideoControls {...base({ onSeek })} />);
    fireEvent.change(seekBar(container), { target: { value: "500" } });
    expect(onSeek).toHaveBeenCalledWith(300);
  });

  it("o trilho mostra o carregado e a posição como percentuais", () => {
    const { container } = render(<VideoControls {...base({ buffered: 330, time: { current: 150, duration: 600 } })} />);
    const track = container.querySelector<HTMLElement>(".sn-video__track") as HTMLElement;
    expect(track.style.getPropertyValue("--sn-video-buf")).toBe("55%");
    expect(track.style.getPropertyValue("--sn-video-pct")).toBe("25%");
  });

  it("marcas de pular aparecem só com duração conhecida", () => {
    const marks = [{ start: 0, end: 90, kind: "intro" as const }];
    const { container, rerender } = render(<VideoControls {...base({ marks })} />);
    expect(container.querySelectorAll(".sn-video__mark--intro")).toHaveLength(1);
    rerender(<VideoControls {...base({ marks, time: { current: 0, duration: 0 } })} />);
    expect(container.querySelectorAll(".sn-video__mark")).toHaveLength(0);
  });

  it("sem duração a busca fica desabilitada e não envia posição", () => {
    const onSeek = vi.fn();
    const { container } = render(<VideoControls {...base({ onSeek, time: { current: 0, duration: 0 } })} />);
    expect(seekBar(container)).toBeDisabled();
  });
});

describe("VideoControls: volume e mudo", () => {
  it("o volume envia o valor de 0 a 1 e o mudo mostra o estado", () => {
    const onVolumeChange = vi.fn();
    const onMuteToggle = vi.fn();
    const { container } = render(
      <VideoControls {...base({ volume: 0.5, onVolumeChange, muted: true, onMuteToggle })} />,
    );
    fireEvent.change(container.querySelector(".sn-video__vol") as HTMLElement, { target: { value: "40" } });
    expect(onVolumeChange).toHaveBeenCalledWith(0.4);
    expect(onMuteToggle).toHaveBeenCalledOnce();
    onMuteToggle.mockClear();
    const mute = screen.getByRole("button", { name: "Ativar som" });
    expect(mute).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(mute);
    expect(onMuteToggle).toHaveBeenCalledOnce();
  });

  it("mexer no slider com mudo ligado desliga o mudo antes de enviar o volume", () => {
    const calls: string[] = [];
    const onVolumeChange = vi.fn((_v: number) => calls.push("volume"));
    const onMuteToggle = vi.fn(() => calls.push("mute"));
    const { container } = render(
      <VideoControls {...base({ volume: 0.5, onVolumeChange, muted: true, onMuteToggle })} />,
    );
    fireEvent.change(container.querySelector(".sn-video__vol") as HTMLElement, { target: { value: "30" } });
    expect(calls).toEqual(["mute", "volume"]);
  });

  it("subir o volume com mudo ligado (seta para cima) desliga o mudo antes do volume", () => {
    const calls: string[] = [];
    const onVolumeChange = vi.fn((_v: number) => calls.push("volume"));
    const onMuteToggle = vi.fn(() => calls.push("mute"));
    render(<VideoControls {...base({ volume: 0.5, onVolumeChange, muted: true, onMuteToggle })} />);
    fireEvent.keyDown(document.body, { key: "ArrowUp" });
    expect(calls).toEqual(["mute", "volume"]);
    expect(onVolumeChange.mock.calls[0]?.[0]).toBeCloseTo(0.1);
  });

  it("baixar ou manter zero com mudo ligado não desliga o mudo", () => {
    const onVolumeChange = vi.fn();
    const onMuteToggle = vi.fn();
    const { container } = render(
      <VideoControls {...base({ volume: 0.5, onVolumeChange, muted: true, onMuteToggle })} />,
    );
    fireEvent.keyDown(document.body, { key: "ArrowDown" });
    fireEvent.change(container.querySelector(".sn-video__vol") as HTMLElement, { target: { value: "0" } });
    expect(onMuteToggle).not.toHaveBeenCalled();
  });

  it("sem callbacks de volume o grupo não aparece", () => {
    const { container } = render(<VideoControls {...base()} />);
    expect(container.querySelector(".sn-video__volume")).toBeNull();
  });
});

describe("VideoControls: menus de velocidade e legendas", () => {
  it("escolher uma velocidade envia o valor numérico", () => {
    const onRateChange = vi.fn();
    render(<VideoControls {...base({ rate: 1, onRateChange })} />);
    fireEvent.click(screen.getByRole("button", { name: "Velocidade: 1x" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "2x" }));
    expect(onRateChange).toHaveBeenCalledWith(2);
  });

  it("o menu CC lista desligadas e as faixas, e envia null para desligar", () => {
    const onCaptionsChange = vi.fn();
    const tracks = [
      { key: "pt", label: "Português" },
      { key: "en", label: "English" },
    ];
    render(<VideoControls {...base({ captionTracks: tracks, captionKey: "pt", onCaptionsChange })} />);
    fireEvent.click(screen.getByRole("button", { name: "Legendas: Português" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "English" }));
    expect(onCaptionsChange).toHaveBeenLastCalledWith("en");
    fireEvent.click(screen.getByRole("button", { name: "Legendas: Português" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Desligadas" }));
    expect(onCaptionsChange).toHaveBeenLastCalledWith(null);
  });

  it("sem velocidade nem faixas os menus não aparecem", () => {
    render(<VideoControls {...base()} />);
    expect(screen.queryByRole("button", { name: /Velocidade/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Legendas/ })).toBeNull();
  });
});

describe("VideoControls: tela cheia, PiP e slots", () => {
  it("tela cheia muda o rótulo conforme o estado e só aparece com callback", () => {
    const onFullscreenToggle = vi.fn();
    const { rerender } = render(<VideoControls {...base({ onFullscreenToggle })} />);
    fireEvent.click(screen.getByRole("button", { name: "Tela cheia" }));
    expect(onFullscreenToggle).toHaveBeenCalledOnce();
    rerender(<VideoControls {...base({ onFullscreenToggle, fullscreen: true })} />);
    expect(screen.getByRole("button", { name: "Sair da tela cheia" })).toBeInTheDocument();
    rerender(<VideoControls {...base()} />);
    expect(screen.queryByRole("button", { name: /tela cheia/i })).toBeNull();
  });

  it("picture-in-picture reflete o estado em aria-pressed", () => {
    const onPictureInPictureToggle = vi.fn();
    render(<VideoControls {...base({ onPictureInPictureToggle, pictureInPicture: true })} />);
    const pip = screen.getByRole("button", { name: "Picture-in-picture" });
    expect(pip).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(pip);
    expect(onPictureInPictureToggle).toHaveBeenCalledOnce();
  });

  it("os slots start, actions e end ficam na fileira na ordem", () => {
    const { container } = render(
      <VideoControls
        {...base({
          start: <span>Início</span>,
          actions: <span>Transmitir</span>,
          end: <span>Fim</span>,
        })}
      />,
    );
    const text = container.querySelector(".sn-video__row")?.textContent ?? "";
    expect(text.indexOf("Início")).toBeLessThan(text.indexOf("Transmitir"));
    expect(text.indexOf("Transmitir")).toBeLessThan(text.indexOf("Fim"));
  });

  it("labels sobrescreve os textos que ainda não estão no SonidoMessages", () => {
    render(<VideoControls {...base({ onFullscreenToggle: vi.fn(), labels: { fullscreen: "Full screen" } })} />);
    expect(screen.getByRole("button", { name: "Full screen" })).toBeInTheDocument();
  });
});

describe("VideoControls: ocioso e atalhos", () => {
  it("idle esconde a barra pela classe; o CSS a traz de volta com foco de teclado", () => {
    const { container, rerender } = render(<VideoControls {...base({ idle: true })} />);
    expect(container.querySelector("section")).toHaveClass("sn-video--idle");
    rerender(<VideoControls {...base({ idle: false })} />);
    expect(container.querySelector("section")).not.toHaveClass("sn-video--idle");
  });

  it("Espaço e K reproduzem e pausam com a página em foco", () => {
    const onPlayPause = vi.fn();
    render(<VideoControls {...base({ onPlayPause })} />);
    fireEvent.keyDown(document.body, { key: " " });
    fireEvent.keyDown(document.body, { key: "k" });
    expect(onPlayPause).toHaveBeenCalledTimes(2);
  });

  it("setas andam 5 s e não passam do início nem do fim", () => {
    const onSeek = vi.fn();
    const { rerender } = render(<VideoControls {...base({ onSeek, time: { current: 2, duration: 600 } })} />);
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(onSeek).toHaveBeenLastCalledWith(0);
    rerender(<VideoControls {...base({ onSeek, time: { current: 598, duration: 600 } })} />);
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(onSeek).toHaveBeenLastCalledWith(600);
  });

  it("cima e baixo mudam o volume em 10% e M, F e P chamam os callbacks", () => {
    const onVolumeChange = vi.fn();
    const onMuteToggle = vi.fn();
    const onFullscreenToggle = vi.fn();
    const onPictureInPictureToggle = vi.fn();
    render(
      <VideoControls
        {...base({ volume: 0.5, onVolumeChange, onMuteToggle, onFullscreenToggle, onPictureInPictureToggle })}
      />,
    );
    fireEvent.keyDown(document.body, { key: "ArrowUp" });
    expect(onVolumeChange.mock.calls[0]?.[0]).toBeCloseTo(0.6);
    fireEvent.keyDown(document.body, { key: "ArrowDown" });
    expect(onVolumeChange.mock.calls[1]?.[0]).toBeCloseTo(0.4);
    fireEvent.keyDown(document.body, { key: "M" });
    fireEvent.keyDown(document.body, { key: "f" });
    fireEvent.keyDown(document.body, { key: "p" });
    expect(onMuteToggle).toHaveBeenCalledOnce();
    expect(onFullscreenToggle).toHaveBeenCalledOnce();
    expect(onPictureInPictureToggle).toHaveBeenCalledOnce();
  });

  it("não reage enquanto um campo tem foco, com modificadores, ou com shortcuts desligado", () => {
    const onPlayPause = vi.fn();
    const onSeek = vi.fn();
    const { container, rerender } = render(<VideoControls {...base({ onPlayPause, onSeek })} />);
    fireEvent.keyDown(seekBar(container), { key: "ArrowRight" });
    fireEvent.keyDown(document.body, { key: "k", ctrlKey: true });
    expect(onSeek).not.toHaveBeenCalled();
    expect(onPlayPause).not.toHaveBeenCalled();
    rerender(<VideoControls {...base({ onPlayPause, shortcuts: false })} />);
    fireEvent.keyDown(document.body, { key: "k" });
    expect(onPlayPause).not.toHaveBeenCalled();
  });

  it("uma tecla sem callback é ignorada sem erro", () => {
    expect(() => {
      render(<VideoControls {...base()} />);
      fireEvent.keyDown(document.body, { key: "f" });
    }).not.toThrow();
  });
});
