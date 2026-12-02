/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Avatar,
  AvatarGroup,
  Carousel,
  CountdownRing,
  Duel,
  ForceGraph,
  LiveBadge,
  Odometer,
  Pagination,
  PresenceOrb,
  Rating,
  SaveIndicator,
  ScanProgress,
  SearchField,
  SonidoProvider,
  Stepper,
  Switch,
  ToggleCard,
  Tray,
  WeekStrip,
  WordWheel,
} from "..";
import { en, es, ptBR, useSonido } from "../components/SonidoProvider";

describe("textos internos", () => {
  it("pt, en e es têm as mesmas chaves", () => {
    const keys = Object.keys(ptBR).sort();
    expect(Object.keys(en).sort()).toEqual(keys);
    expect(Object.keys(es).sort()).toEqual(keys);
  });

  it("nenhum componente tem aria-label fixo em texto", () => {
    const root = join(import.meta.dirname, "../components");
    const offenders: string[] = [];
    for (const dir of readdirSync(root)) {
      for (const f of readdirSync(join(root, dir)).filter((n) => n.endsWith(".tsx"))) {
        const src = readFileSync(join(root, dir, f), "utf8");
        for (const m of src.matchAll(/aria-label="([^"]+)"/g)) offenders.push(`${dir}/${f}: ${m[1]}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("componentes antigos seguem o idioma do provider", () => {
    render(
      <SonidoProvider locale="en-US">
        <Pagination page={2} pages={5} onChange={() => {}} />
        <LiveBadge />
        <SearchField label="Search" value="abc" onChange={() => {}} />
        <Duel a={{ id: "a", name: "Ana", score: 3 }} b={{ id: "b", name: "Bia", score: 1 }} />
        <Stepper steps={[{ label: "One" }, { label: "Two" }]} current={1} />
        <ScanProgress count={10} elapsed={2} rate={5} state="done" onRestart={() => {}} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous page" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 3" })).toBeInTheDocument();
    expect(screen.getByText("Live")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear search" })).toBeInTheDocument();
    expect(screen.getByText("Ana leads by 2")).toBeInTheDocument();
    expect(screen.getByText("(done)", { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Scan again" })).toBeInTheDocument();
  });

  it("rótulos de navegação e avaliação seguem o idioma", () => {
    render(
      <SonidoProvider locale="en-US">
        <Carousel title="Watchlist">
          <div>Item</div>
        </Carousel>
        <Rating label="Score" value={4} max={5} />
        <Rating label="Your score" value={2} max={5} onChange={() => {}} />
        <CountdownRing start={0} end={10} now={4} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("group", { name: "Watchlist: Use the arrow keys to scroll" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Score: 4 of 5" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "3 of 5" })).toBeInTheDocument();
    expect(screen.getByRole("timer", { name: "6 minutes left" })).toBeInTheDocument();
  });

  it("status do Avatar e contador do AvatarGroup seguem o idioma", () => {
    render(
      <SonidoProvider locale="en-US">
        <Avatar name="Ana Lima" status="away" />
        <AvatarGroup max={1}>
          <Avatar name="Ana Lima" />
          <Avatar name="Bruno Reis" />
          <Avatar name="Caio Souza" />
        </AvatarGroup>
      </SonidoProvider>,
    );
    expect(screen.getByText("away")).toBeInTheDocument();
    expect(screen.getByText("2 more people")).toBeInTheDocument();
  });

  it("padrões de texto acompanham o idioma do provider", () => {
    render(
      <SonidoProvider locale="en-US">
        <ForceGraph label="Net" nodes={[]} edges={[]} />
        <ToggleCard title="Wi-Fi" checked onChange={() => {}} />
        <WordWheel items={[]} />
        <Tray items={[]} />
        <WeekStrip value={null} onChange={() => {}} label="Next 7 days" />
        <Odometer value={1234} />
      </SonidoProvider>,
    );
    expect(screen.getByText("Nothing to draw yet.")).toBeInTheDocument();
    expect(screen.getByText("On")).toBeInTheDocument();
    expect(screen.getByRole("listbox", { name: "Word wheel" })).toHaveTextContent("No items");
    expect(screen.getByText("Selected")).toBeInTheDocument();
    expect(screen.getByText("Nothing selected yet")).toBeInTheDocument();
    expect(screen.getByText("today")).toBeInTheDocument();
    expect(screen.getByLabelText("1,234")).toBeInTheDocument();
  });

  it("estado do orbe, do salvamento e da varredura seguem o idioma", () => {
    render(
      <SonidoProvider locale="en-US">
        <PresenceOrb state="listening" />
        <SaveIndicator state="saved" />
        <ScanProgress count={10} elapsed={2} rate={5} state="done" onRestart={() => {}} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("button", { name: "Listening" })).toBeInTheDocument();
    expect(screen.getByText("Saved")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "10 items");
  });

  it("prop explícita vence o texto do provider", () => {
    render(
      <SonidoProvider locale="es-AR">
        <LiveBadge label="AO VIVO AGORA" />
        <Pagination page={1} pages={2} onChange={() => {}} label="Resultados" />
      </SonidoProvider>,
    );
    expect(screen.getByText("AO VIVO AGORA")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Resultados" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Página siguiente" })).toBeInTheDocument();
  });

  it("sem provider continua em pt-BR", () => {
    render(<Switch label="Som" checked={false} onChange={() => {}} />);
    render(<Pagination page={1} pages={3} onChange={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
  });

  it.each(["compact", "comfortable", "spacious"] as const)("SonidoProvider aplica densidade %s", (density) => {
    let seen = "";
    function Probe() {
      seen = useSonido().density;
      return null;
    }
    const { container } = render(
      <SonidoProvider density={density}>
        <Probe />
      </SonidoProvider>,
    );
    expect(seen).toBe(density);
    expect(container.querySelector(`[data-density="${density}"]`)).not.toBeNull();
  });
});
