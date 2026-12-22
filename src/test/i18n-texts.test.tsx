import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  CommandPalette,
  EmojiPicker,
  ImageGallery,
  Label,
  LikeButton,
  PlayerCard,
  RadarChart,
  SonidoProvider,
  SourceStack,
  StackedColumns,
  VideoControls,
} from "..";
import { en, es, ptBR } from "../components/SonidoProvider";
import { formatCount } from "../utils/format";

describe("textos que ficavam em português em qualquer idioma", () => {
  it("seguem o SonidoProvider", () => {
    const { container } = render(
      <SonidoProvider locale="en-US">
        <CommandPalette open onClose={() => {}} commands={[]} />
        <Label required>Name</Label>
        <Label optional>Bio</Label>
        <LikeButton defaultLiked={false} count={1200} />
        <PlayerCard title="Song" artist="Band" duration={200} />
        <RadarChart label="Radar" data={[{ label: "A", value: 1 }]} />
        <StackedColumns label="Sales" series={[{ label: "X" }]} data={[{ label: "Jan", values: [1] }]} />
        <SourceStack source="A" count={3} links={[{ id: "1", source: "B", title: "t", url: "#" }]} />
        <ImageGallery label="Photos" images={[{ url: "a.png", alt: "Sea" }, { url: "b.png" }]} />
        <VideoControls
          status="paused"
          time={{ current: 0, duration: 60 }}
          onSeek={() => {}}
          onPlayPause={() => {}}
          onFullscreenToggle={() => {}}
        />
      </SonidoProvider>,
    );
    const names = [...container.querySelectorAll("[aria-label]")].map((e) => e.getAttribute("aria-label"));
    const text = `${container.textContent} ${names.join(" ")}`;
    for (const s of [
      "navigate",
      "run",
      "(required)",
      "optional",
      "1.2K",
      "at least three axes",
      "3 sources",
      "View image 1 of 2: Sea",
      "Video controls",
      "Full screen",
      "Back 10 seconds",
    ])
      expect(text).toContain(s);
    expect(screen.getAllByRole("slider", { name: "Seek" })).toHaveLength(2);
    expect(text).not.toMatch(/navegar|executar|obrigat|opcional|mil\b|Posição|eixos|Categoria|fontes|Ver imagem|vídeo/);
  });

  it("EmojiPicker busca pelo nome no idioma da tela", () => {
    render(
      <SonidoProvider locale="en-US">
        <EmojiPicker label="React" onSelect={() => {}} />
      </SonidoProvider>,
    );
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "rocket" } });
    expect(screen.getByRole("button", { name: "rocket" })).toHaveTextContent("🚀");
  });

  it("os três idiomas nomeiam os mesmos emojis", () => {
    expect([en.emojiNames.length, es.emojiNames.length]).toEqual([ptBR.emojiNames.length, ptBR.emojiNames.length]);
  });

  it("formatCount abrevia no idioma pedido", () => {
    expect(formatCount(1200)).toBe("1,2 mil");
    expect(formatCount(1200, "en-US")).toBe("1.2K");
  });
});
