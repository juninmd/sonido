import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Artwork,
  accentStyle,
  Badge,
  Button,
  Card,
  Carousel,
  ChangeSummary,
  Checkbox,
  CodeBlock,
  ColorPicker,
  CommentThread,
  ConfirmButton,
  CopyField,
  DataTable,
  DecisionInbox,
  Dialog,
  Drawer,
  EmailDraft,
  FileUpload,
  FilterChips,
  FilterMenu,
  ForceGraph,
  GridBackground,
  hueFrom,
  ImageGallery,
  initials,
  LogoMarquee,
  MediaShelf,
  MessageActions,
  NavRail,
  PageHeader,
  PosterCard,
  ProfileMenu,
  ProgressTracker,
  RadioGroup,
  ReactionBar,
  ResultPanel,
  ScrollProgress,
  SearchField,
  Select,
  SettingRow,
  Skeleton,
  SmartRecommendation,
  SourceStack,
  SubTabs,
  Switch,
  Tabs,
  TagInput,
  TestimonialWall,
  TextArea,
  ThinkingLoader,
  TimePicker,
  TipsPanel,
  ToastProvider,
  ToolCallCard,
  ToolCallGroup,
  useToast,
  WordWheel,
} from "..";

describe("Button", () => {
  it("dispara onClick e anuncia carregamento", () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Salvar</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onClick).toHaveBeenCalledOnce();
    rerender(
      <Button loading onClick={onClick}>
        Salvar
      </Button>,
    );
    const btn = screen.getByRole("button", { name: /Salvar/ });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toBeDisabled();
  });

  it("o contorno compacto mantém a variante e o tamanho", () => {
    render(
      <Button appearance="outline" size="xs" variant="primary">
        Abrir terminal
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Abrir terminal" });
    expect(btn).toHaveClass("sn-button--outline", "sn-button--xs", "sn-button--primary");
    expect(btn).not.toHaveAttribute("appearance");
  });
});

describe("Tabs", () => {
  function Demo() {
    const [v, setV] = useState<"a" | "b" | "c">("a");
    return (
      <Tabs
        label="Seções"
        value={v}
        onChange={setV}
        items={[
          { key: "a", label: "Início" },
          { key: "b", label: "Biblioteca" },
          { key: "c", label: "Ajustes" },
        ]}
      />
    );
  }
  it("segue o padrão WAI-ARIA com setas, Home e End", () => {
    render(<Demo />);
    const first = screen.getByRole("tab", { name: "Início" });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(first).not.toHaveAttribute("aria-controls");
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Biblioteca" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(first, { key: "End" });
    expect(screen.getByRole("tab", { name: "Ajustes" })).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Início" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("Switch e Checkbox", () => {
  it("Switch expõe role switch e aria-checked", () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="Alertas" />);
    const sw = screen.getByRole("switch", { name: "Alertas" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true);
  });
  it("Checkbox aceita estado indeterminado", () => {
    render(<Checkbox checked={false} indeterminate onChange={() => {}} label="Todos" />);
    expect((screen.getByRole("checkbox", { name: "Todos" }) as HTMLInputElement).indeterminate).toBe(true);
  });
});

describe("Campos de formulário", () => {
  it("Checkbox liga descrição e erro ao input por aria-describedby", () => {
    render(
      <Checkbox
        checked={false}
        onChange={() => {}}
        label="Aceitar termos"
        description="Você pode mudar depois."
        error="É obrigatório aceitar."
      />,
    );
    const box = screen.getByRole("checkbox", { name: "Aceitar termos" });
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(box).toHaveAccessibleDescription("Você pode mudar depois. É obrigatório aceitar.");
  });

  it("Switch mantém a descrição no nome acessível fora do label", () => {
    render(<Switch checked onChange={() => {}} label="Modo TV" description="Abre em tela cheia." />);
    const sw = screen.getByRole("switch", { name: "Modo TV" });
    expect(sw).toHaveAccessibleDescription("Abre em tela cheia.");
    expect(sw).not.toHaveAttribute("aria-invalid");
  });

  it("Select marca o erro e descreve o campo", () => {
    render(
      <Select
        label="Estado"
        value="sp"
        onChange={() => {}}
        options={[{ value: "sp", label: "São Paulo" }]}
        error="Escolha um estado atendido."
      />,
    );
    const select = screen.getByRole("combobox", { name: "Estado" });
    expect(select).toHaveAttribute("aria-invalid", "true");
    expect(select).toHaveAccessibleDescription("Escolha um estado atendido.");
  });

  it("RadioGroup nomeia cada opção e descreve com a dica e o erro", () => {
    render(
      <RadioGroup
        label="Plano"
        value="pro"
        onChange={() => {}}
        error="Escolha um plano."
        options={[
          { value: "free", label: "Grátis", description: "1 perfil" },
          { value: "pro", label: "Pro", description: "Perfis ilimitados" },
        ]}
      />,
    );
    const free = screen.getByRole("radio", { name: "Grátis" });
    expect(free).toHaveAttribute("aria-invalid", "true");
    expect(free).toHaveAccessibleDescription("1 perfil Escolha um plano.");
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAccessibleDescription(
      "Perfis ilimitados Escolha um plano.",
    );
  });

  it("FileUpload descreve o input com a dica e o erro externo", () => {
    render(
      <FileUpload
        label="Comprovantes"
        files={[]}
        onChange={() => {}}
        hint="PDF ou imagem, até 5 MB."
        error="Envie o comprovante do mês."
      />,
    );
    const input = screen.getByLabelText("Comprovantes");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("PDF ou imagem, até 5 MB. Envie o comprovante do mês.");
  });

  it("SearchField respeita o id do consumidor para o rótulo", () => {
    render(<SearchField id="busca-jogos" label="Buscar jogos" value="" onChange={() => {}} />);
    expect(screen.getByLabelText("Buscar jogos")).toHaveAttribute("id", "busca-jogos");
  });
});

describe("ConfirmButton", () => {
  it("pede confirmação antes de agir e cancela com Esc", () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmButton ask="Remover?" confirmLabel="Remover" onConfirm={onConfirm}>
        Remover jogo
      </ConfirmButton>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Remover jogo" }));
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("group"), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Remover jogo" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remover jogo" }));
    fireEvent.click(screen.getByRole("button", { name: "Remover" }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("a variante inline mantém o gatilho do consumidor e as duas ações de texto", () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmButton
        appearance="inline"
        ask="parar a sincronização?"
        confirmLabel="sim, parar"
        cancelLabel="cancelar"
        onConfirm={onConfirm}
        className="meu-gatilho"
      >
        parar
      </ConfirmButton>,
    );
    const trigger = screen.getByRole("button", { name: "parar" });
    expect(trigger).toHaveClass("sn-confirm__trigger", "meu-gatilho");
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: "sim, parar" }));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "parar" })).toHaveFocus();
  });

  it("a variante inline fecha a pergunta quando o gatilho desabilita", () => {
    const { rerender } = render(
      <ConfirmButton appearance="inline" ask="parar?" confirmLabel="sim, parar" onConfirm={() => {}}>
        parar
      </ConfirmButton>,
    );
    fireEvent.click(screen.getByRole("button", { name: "parar" }));
    expect(screen.getByRole("group")).toBeInTheDocument();
    rerender(
      <ConfirmButton appearance="inline" ask="parar?" confirmLabel="sim, parar" onConfirm={() => {}} disabled>
        parar
      </ConfirmButton>,
    );
    expect(screen.queryByRole("group")).toBeNull();
    expect(screen.getByRole("button", { name: "parar" })).toBeDisabled();
  });
});

describe("SubTabs", () => {
  function Demo({ iconsOnly = false }: { iconsOnly?: boolean }) {
    const [value, setValue] = useState<"loja" | "desejos" | "jogos">("desejos");
    return (
      <SubTabs
        label="Seções da Steam"
        iconsOnly={iconsOnly}
        value={value}
        onChange={setValue}
        items={[
          { key: "loja", label: "Loja", icon: <span aria-hidden>L</span> },
          { key: "desejos", label: "Desejos", icon: <span aria-hidden>D</span>, badge: 12 },
          { key: "jogos", label: "Jogos", icon: <span aria-hidden>J</span> },
        ]}
      />
    );
  }

  it("segue o WAI-ARIA com setas, Home e End", () => {
    render(<Demo />);
    const selected = screen.getByRole("tab", { name: "Desejos" });
    expect(selected).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Loja" })).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(selected, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Jogos" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Jogos" }), { key: "Home" });
    expect(screen.getByRole("tab", { name: "Loja" })).toHaveAttribute("aria-selected", "true");
  });

  it("o contador fica fora do nome acessível", () => {
    render(<Demo />);
    expect(screen.getByRole("tab", { name: "Desejos" })).toBeInTheDocument();
  });

  it("iconsOnly esconde o rótulo só até a seleção", () => {
    render(<Demo iconsOnly />);
    const loja = screen.getByRole("tab", { name: "Loja" });
    expect(loja.querySelector(".sn-visually-hidden")).not.toBeNull();
    expect(screen.getByRole("tab", { name: "Desejos" }).querySelector(".sn-visually-hidden")).toBeNull();
  });
});

describe("Toast", () => {
  it("anuncia o toast numa região aria-live", () => {
    function Trigger() {
      const toast = useToast();
      return <Button onClick={() => toast({ title: "Salvo", tone: "success" })}>Disparar</Button>;
    }
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Disparar" }));
    });
    expect(screen.getByText("Salvo")).toBeInTheDocument();
  });
  it("useToast fora do provider explica o erro", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    function Lost() {
      useToast();
      return null;
    }
    expect(() => render(<Lost />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});

describe("utilitários", () => {
  it("hueFrom é estável e fica entre 0 e 359", () => {
    expect(hueFrom("Hades")).toBe(hueFrom("Hades"));
    for (const t of ["", "a", "Hollow Knight", "Outer Wilds"]) {
      expect(hueFrom(t)).toBeGreaterThanOrEqual(0);
      expect(hueFrom(t)).toBeLessThan(360);
    }
  });
  it("initials pega até duas palavras", () => {
    expect(initials("Antonio Junior Silva")).toBe("AJ");
    expect(initials("  ana ")).toBe("A");
  });
  it("accentStyle recolore accent, gradiente e anel", () => {
    const s = accentStyle(190) as Record<string, string>;
    expect(s["--sn-color-accent"]).toBe("hsl(190 85% 62%)");
    expect(s["--sn-color-accent-2"]).toContain("hsl(230");
    expect(s["--sn-gradient"]).toMatch(/^linear-gradient/);
  });
  it("Badge live mostra o ponto pulsante", () => {
    const { container } = render(
      <Badge tone="accent" live>
        Ao vivo
      </Badge>,
    );
    expect(screen.getByText("Ao vivo")).toBeInTheDocument();
    expect(container.querySelector(".sn-badge__dot")).toHaveAttribute("data-live", "true");
  });

  it("Badge count usa o contador compacto", () => {
    render(<Badge appearance="count">12</Badge>);
    expect(screen.getByText("12")).toHaveClass("sn-badge--count");
  });
});

describe("PageHeader", () => {
  it("a variante accent adiciona a lavada e mantém o rótulo da seção", () => {
    const { container } = render(<PageHeader accent title="Visão geral" description="Resumo" />);
    expect(screen.getByRole("region", { name: "Visão geral" })).toHaveClass("sn-pagehead", "sn-pagehead--accent");
    expect(container.querySelector(".sn-pagehead__title")).toHaveTextContent("Visão geral");
  });

  it("sem accent fica na superfície padrão", () => {
    const { container } = render(<PageHeader title="Simples" />);
    expect(container.querySelector(".sn-pagehead")).not.toHaveClass("sn-pagehead--accent");
  });
});

describe("Toast com mídia", () => {
  it("renderiza a mídia à esquerda do texto", () => {
    function Trigger() {
      const toast = useToast();
      return <Button onClick={() => toast({ title: "Clipe", media: <img alt="" src="data:," /> })}>Disparar</Button>;
    }
    const { container } = render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    act(() => fireEvent.click(screen.getByRole("button", { name: "Disparar" })));
    expect(container.querySelector(".sn-toast__media img")).not.toBeNull();
  });
});

describe("DataTable extras", () => {
  type Row = { id: string; name: string };
  const columns = [{ key: "name", label: "Nome", render: (r: Row) => r.name }];

  it("aplica rowProps por linha", () => {
    render(
      <DataTable
        label="Itens"
        rows={[{ id: "1", name: "A" }]}
        rowKey={(r) => r.id}
        columns={columns}
        rowProps={(r) => ({ "aria-selected": true, className: `row-${r.id}` })}
      />,
    );
    const row = screen.getByRole("row", { name: "A" });
    expect(row).toHaveAttribute("aria-selected", "true");
    expect(row).toHaveClass("row-1");
  });

  it("mostra o slot vazio quando não há linhas", () => {
    render(<DataTable label="Vazia" rows={[] as Row[]} rowKey={(r) => r.id} columns={columns} empty="Nada aqui" />);
    expect(screen.getByText("Nada aqui")).toBeInTheDocument();
  });

  it("linha clicável responde a Enter e Espaço pelo teclado", () => {
    const onRowClick = vi.fn();
    render(
      <DataTable
        label="Itens"
        rows={[{ id: "1", name: "A" }]}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={onRowClick}
      />,
    );
    const row = screen.getByRole("row", { name: "A" });
    expect(row).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(row, { key: "Enter" });
    fireEvent.keyDown(row, { key: " " });
    expect(onRowClick).toHaveBeenCalledTimes(2);
  });

  it("tecla dentro de um controle da linha não ativa a linha", () => {
    const onRowClick = vi.fn();
    render(
      <DataTable
        label="Itens"
        rows={[{ id: "1", name: "A" }]}
        rowKey={(r) => r.id}
        columns={columns}
        onRowClick={onRowClick}
        selected={new Set<string>()}
        onSelectedChange={() => {}}
      />,
    );
    fireEvent.keyDown(screen.getByRole("checkbox", { name: "Selecionar 1" }), { key: " " });
    expect(onRowClick).not.toHaveBeenCalled();
  });
});

describe("FilterChips", () => {
  it("modo simples alterna o chip", () => {
    function Demo() {
      const [v, setV] = useState<"a" | "b" | null>("a");
      return (
        <FilterChips
          label="Filtro"
          value={v}
          onChange={setV}
          chips={[
            { key: "a", label: "A" },
            { key: "b", label: "B" },
          ]}
        />
      );
    }
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByRole("button", { name: "B" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByRole("button", { name: "B" })).toHaveAttribute("aria-pressed", "false");
  });

  it("modo múltiplo acumula e 'todos' limpa", () => {
    function Demo() {
      const [v, setV] = useState<("a" | "b")[]>(["a"]);
      return (
        <FilterChips
          multiple
          label="Filtro"
          values={v}
          onChangeValues={setV}
          allLabel="Todos"
          chips={[
            { key: "a", label: "A" },
            { key: "b", label: "B" },
          ]}
        />
      );
    }
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByRole("button", { name: "A" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "B" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Todos" }));
    expect(screen.getByRole("button", { name: "A" })).toHaveAttribute("aria-pressed", "false");
  });
});

describe("Artwork fallback", () => {
  it("troca para a próxima imagem quando a atual falha", () => {
    const { container } = render(
      <Artwork title="Capa" src="https://a.invalid/1.png" fallbackSrc="https://a.invalid/2.png" />,
    );
    const img = container.querySelector("img");
    expect(img?.getAttribute("src")).toBe("https://a.invalid/1.png");
    if (img) fireEvent.error(img);
    expect(container.querySelector("img")?.getAttribute("src")).toBe("https://a.invalid/2.png");
  });
});

describe("Card como", () => {
  it("troca a tag da superfície", () => {
    const { container } = render(<Card as="section">Conteúdo</Card>);
    expect(container.querySelector("section.sn-card")).not.toBeNull();
  });
});

describe("Dialog trigger e portal", () => {
  it("o gatilho abre e anuncia o estado", () => {
    render(<Dialog trigger={(p) => <Button {...p}>Abrir</Button>} title="Oi" />);
    const btn = screen.getByRole("button", { name: "Abrir" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
  });

  it("portal monta o dialog no body", () => {
    const { container } = render(<Dialog defaultOpen portal title="Portal" />);
    expect(container.querySelector("dialog")).toBeNull();
    expect(document.body.querySelector("dialog")).not.toBeNull();
  });

  it("liga a descrição por aria-describedby", () => {
    const { container } = render(<Dialog defaultOpen title="Excluir título" description="Some da sua lista." />);
    const dialog = container.querySelector("dialog");
    const desc = container.querySelector(".sn-dialog__desc");
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc?.id);
  });
});

describe("Drawer descrição", () => {
  it("liga Drawer.Description ao dialog por aria-describedby", () => {
    const { container } = render(
      <Drawer defaultOpen>
        <Drawer.Content>
          <Drawer.Title>Filtros</Drawer.Title>
          <Drawer.Description>Ajuste o período.</Drawer.Description>
        </Drawer.Content>
      </Drawer>,
    );
    const dialog = container.querySelector("dialog");
    const desc = container.querySelector(".sn-drawer__desc");
    expect(dialog?.getAttribute("aria-describedby")).toBe(desc?.id);
  });
});

describe("NavRail grupos", () => {
  it("grupo recolhível esconde e mostra os itens", () => {
    render(
      <NavRail
        label="Menu"
        value="a"
        onChange={() => {}}
        groups={[
          {
            title: "Grupo",
            collapsible: true,
            items: [{ key: "a", label: "A", icon: <span aria-hidden>•</span> }],
          },
        ]}
      />,
    );
    const toggle = screen.getByRole("button", { name: "Grupo" });
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "A" })).toBeNull();
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "A" })).toBeInTheDocument();
  });
});

describe("PosterCard", () => {
  it("vira link e anuncia título, estado e progresso", () => {
    render(
      <PosterCard
        title="Horizonte Vermelho"
        meta="2026 · Filme"
        href="/titulo/1"
        score={8.4}
        progress={0.42}
        progressLabel="42% assistido"
        watched
        watchedLabel="Assistido"
      />,
    );
    const link = screen.getByRole("link", { name: /Horizonte Vermelho.*· Assistido/ });
    expect(link).toHaveAttribute("href", "/titulo/1");
    const bar = screen.getByRole("progressbar", { name: "42% assistido" });
    expect(bar).toHaveAttribute("aria-valuenow", "42");
    expect(screen.getByText("2026 · Filme")).toBeInTheDocument();
  });

  it("sem href é um botão que abre", () => {
    const onOpen = vi.fn();
    render(<PosterCard title="Duas Luas" onOpen={onOpen} badge="Novo" />);
    fireEvent.click(screen.getByRole("button", { name: /Duas Luas/ }));
    expect(onOpen).toHaveBeenCalledOnce();
    expect(screen.getByText("Novo")).toBeInTheDocument();
  });
});

describe("MediaShelf", () => {
  it("carrega com esqueletos e sem os cartões", () => {
    const { container } = render(
      <MediaShelf title="Continuar assistindo" loading skeletonCount={3} itemWidth={150}>
        <PosterCard title="Horizonte Vermelho" onOpen={() => {}} />
      </MediaShelf>,
    );
    expect(screen.queryByText("Horizonte Vermelho")).toBeNull();
    expect(container.querySelectorAll(".sn-media-shelf__ghost")).toHaveLength(3);
    expect(screen.getByRole("region", { name: "Continuar assistindo" })).toBeInTheDocument();
  });

  it("mostra o erro com tentar de novo e o vazio com ação", () => {
    const onRetry = vi.fn();
    const { rerender } = render(
      <MediaShelf title="Próximos episódios" error="Servidor fora do ar" onRetry={onRetry} />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Tentar de novo/i }));
    expect(onRetry).toHaveBeenCalledOnce();
    rerender(
      <MediaShelf
        title="Próximos episódios"
        empty
        emptyTitle="Nada em andamento"
        emptyDescription="Marque um título como assistindo."
      />,
    );
    expect(screen.getByText("Nada em andamento")).toBeInTheDocument();
    expect(screen.getByText("Marque um título como assistindo.")).toBeInTheDocument();
  });

  it("no estado pronto entrega os cartões", () => {
    render(
      <MediaShelf title="Dos seus addons">
        <PosterCard title="Horizonte Vermelho" onOpen={() => {}} />
      </MediaShelf>,
    );
    expect(screen.getByRole("button", { name: "Horizonte Vermelho" })).toBeInTheDocument();
  });
});

describe("Carousel fill", () => {
  it("sem trilho nem setas, mantém a ação e o conteúdo", () => {
    const { container } = render(
      <Carousel title="Vazio" action={<a href="#tudo">Ver tudo</a>} fill>
        <p>Nada por aqui</p>
      </Carousel>,
    );
    expect(screen.getByText("Nada por aqui")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver tudo" })).toBeInTheDocument();
    expect(container.querySelector(".sn-carousel__rail")).toBeNull();
    expect(screen.queryByRole("button", { name: /próximo|next/i })).toBeNull();
    expect(container.querySelector(".sn-carousel--fill")).not.toBeNull();
  });
});

describe("Skeleton shape", () => {
  it("poster reserva a área 2:3 sem linhas de texto", () => {
    const { container } = render(<Skeleton label="Carregando capas" shape="poster" />);
    expect(container.querySelector(".sn-skeleton__media--poster")).not.toBeNull();
    expect(container.querySelector(".sn-skeleton__rows")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("Carregando capas");
  });
});

describe("MediaShelf anuncia a carga", () => {
  it("estado de carregamento tem um status para o leitor de tela", () => {
    render(<MediaShelf title="Continuar assistindo" loading skeletonCount={2} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});

describe("WordWheel", () => {
  const items = [
    { id: "a", label: "alfa", score: 9 },
    { id: "b", label: "beta", score: 5 },
    { id: "c", label: "gama", score: 7 },
  ];
  const still = () =>
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  afterEach(() => vi.unstubAllGlobals());
  it("ordena por peso e ativa a palavra sob o ponteiro com Enter", () => {
    still();
    const onActivate = vi.fn();
    render(<WordWheel items={items} onActivate={onActivate} />);
    const box = screen.getByRole("listbox");
    expect(screen.getAllByRole("option")).toHaveLength(3);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onActivate.mock.calls[0]?.[0].item.id).toBe("a");
  });
  it("seta para a direita traz a próxima palavra ao ponteiro (sem animação)", () => {
    still();
    const onFocusChange = vi.fn();
    render(<WordWheel items={items} onFocusChange={onFocusChange} />);
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "ArrowRight" });
    expect(onFocusChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ item: expect.objectContaining({ id: "c" }) }),
      1,
    );
  });
  it("vazio mostra o rótulo e não quebra", () => {
    render(<WordWheel items={[]} emptyLabel="Nada" />);
    expect(screen.getByRole("listbox")).toHaveTextContent("Nada");
  });
});

describe("ForceGraph", () => {
  it("vazio mostra o texto; com nós oferece lista acessível por teclado", () => {
    const { rerender } = render(<ForceGraph label="g" nodes={[]} edges={[]} emptyLabel="Sem nós" />);
    expect(screen.getByText("Sem nós")).toBeInTheDocument();
    const onNodeClick = vi.fn();
    rerender(
      <ForceGraph label="g" nodes={[{ id: "1", label: "Um", group: "x" }]} edges={[]} onNodeClick={onNodeClick} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Um" }));
    expect(onNodeClick).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }));
  });
});

describe("ImageGallery e Lightbox", () => {
  const images = [{ url: "a.png", alt: "A" }, { url: "b.png", alt: "B" }, { url: "c.png" }];
  it("some com menos de duas imagens", () => {
    const { container } = render(<ImageGallery images={images.slice(0, 1)} label="g" />);
    expect(container).toBeEmptyDOMElement();
  });
  it("abre na imagem clicada, navega com setas e Esc fecha só o visualizador", () => {
    const outer = vi.fn();
    window.addEventListener("keydown", outer);
    render(<ImageGallery images={images} label="Galeria" />);
    fireEvent.click(screen.getByRole("button", { name: /Ver imagem 2 de 3/ }));
    const dialog = screen.getByRole("dialog", { name: "Galeria" });
    expect(dialog).toHaveTextContent("2 / 3");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(dialog).toHaveTextContent("3 / 3");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(dialog).toHaveTextContent("1 / 3");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(outer).not.toHaveBeenCalled();
    window.removeEventListener("keydown", outer);
  });
});

describe("ScrollProgress", () => {
  it("aparece depois de 5% de rolagem com o valor em aria-valuenow", () => {
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 2000 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    render(<ScrollProgress label="Leitura" />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    Object.defineProperty(window, "scrollY", { configurable: true, value: 500 });
    act(() => {
      fireEvent.scroll(window);
    });
    expect(screen.getByRole("progressbar", { name: "Leitura" })).toHaveAttribute("aria-valuenow", "50");
  });
});

describe("SourceStack", () => {
  const links = [
    { id: "1", source: "Folha", title: "T1", url: "https://a.test" },
    { id: "2", source: "Valor", title: "T2", url: "https://b.test" },
  ];
  it("some com menos de duas fontes", () => {
    const { container } = render(<SourceStack source="G1" count={1} links={links} />);
    expect(container).toBeEmptyDOMElement();
  });
  it("expande a lista com links seguros e mostra +N", () => {
    render(<SourceStack source="G1" count={5} links={links} />);
    const btn = screen.getByRole("button", { name: "5 fontes" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("+2")).toBeInTheDocument();
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    const a = screen.getByRole("link", { name: /T1/ });
    expect(a).toHaveAttribute("rel", "noopener noreferrer");
    expect(a).toHaveAttribute("target", "_blank");
  });
});

describe("configuração: CopyField, SettingRow, ResultPanel e FilterChips check", () => {
  const writeText = vi.fn(() => Promise.resolve());
  afterEach(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  });

  it("CopyField copia o valor e anuncia o resultado", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const onCopy = vi.fn();
    render(<CopyField label="Link" value="https://x.dev/a" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: /Copiar/ }));
    expect(await screen.findByRole("status")).toHaveTextContent("Copiado");
    expect(writeText).toHaveBeenCalledWith("https://x.dev/a");
    expect(onCopy).toHaveBeenCalledOnce();
  });

  it("CopyField avisa quando a cópia falha", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
    const onCopy = vi.fn();
    render(<CopyField label="Link" value="x" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: /Copiar/ }));
    expect(await screen.findByText("Não foi possível copiar")).toBeInTheDocument();
    expect(onCopy).not.toHaveBeenCalled();
  });

  it("SettingRow rotula o grupo e mostra o resumo", () => {
    render(
      <SettingRow title="Qualidade" description="Escolha." meta="2 selecionadas">
        <button type="button">ok</button>
      </SettingRow>,
    );
    const group = screen.getByRole("group", { name: "Qualidade" });
    expect(group).toHaveAccessibleDescription("Escolha.");
    expect(screen.getByRole("status")).toHaveTextContent("2 selecionadas");
  });

  it("ResultPanel mostra o selo padrão e o resultado", () => {
    render(
      <ResultPanel title="Pronto" actions={<button type="button">Instalar</button>}>
        <p>link</p>
      </ResultPanel>,
    );
    expect(screen.getByRole("region", { name: "Pronto" })).toBeInTheDocument();
    expect(screen.getByText("Atualizado agora")).toBeInTheDocument();
    expect(screen.getByText("link")).toBeInTheDocument();
  });

  it("FilterChips check marca só os chips ligados", () => {
    const { container } = render(
      <FilterChips
        multiple
        check
        label="Q"
        chips={[
          { key: "a", label: "A" },
          { key: "b", label: "B" },
        ]}
        values={["a"]}
        onChangeValues={() => {}}
      />,
    );
    expect(container.querySelectorAll(".sn-chip__check")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "A" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("CodeBlock", () => {
  const writeText = vi.fn(() => Promise.resolve());
  afterEach(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  });

  it("mostra o arquivo, numera as linhas e marca a linha pedida", () => {
    const { container } = render(
      <CodeBlock
        code={"const a = 1;\nconst b = 2;\n"}
        language="ts"
        filename="app.ts"
        showLineNumbers
        highlightLines={[2]}
      />,
    );
    expect(screen.getByText("app.ts")).toBeInTheDocument();
    expect(container.querySelectorAll(".sn-codeblock__line")).toHaveLength(2);
    expect(container.querySelector(".sn-codeblock__line--hl")).toHaveTextContent("const b = 2;");
    expect(container.textContent).toContain("const a = 1;");
  });

  it("copia o código sem a quebra final e chama onCopy", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const onCopy = vi.fn();
    render(<CodeBlock code={"linha um\nlinha dois\n"} language="bash" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar código" }));
    expect(await screen.findByRole("button", { name: "Copiado" })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith("linha um\nlinha dois");
    expect(onCopy).toHaveBeenCalledWith("linha um\nlinha dois");
  });
});

describe("TextArea", () => {
  it("mostra o contador e envia com Ctrl+Enter", () => {
    const onSubmitShortcut = vi.fn();
    render(
      <TextArea
        label="Resumo"
        value="abc"
        onChange={() => {}}
        maxLength={10}
        counter
        onSubmitShortcut={onSubmitShortcut}
      />,
    );
    expect(screen.getByText("3/10")).toBeInTheDocument();
    const field = screen.getByLabelText("Resumo");
    fireEvent.keyDown(field, { key: "Enter", ctrlKey: true });
    expect(onSubmitShortcut).toHaveBeenCalledWith("abc");
  });

  it("expandir alterna o estado e o rótulo", () => {
    render(<TextArea label="Notas" expandable defaultValue="" />);
    const btn = screen.getByRole("button", { name: "Mais espaço" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: "Menos espaço" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("TagInput", () => {
  function Demo() {
    const [emails, setEmails] = useState<string[]>(["ana@empresa.com"]);
    const [tags, setTags] = useState<string[]>(["um"]);
    return (
      <>
        <TagInput
          label="E-mails"
          value={emails}
          onChange={setEmails}
          splitOnSpace
          max={5}
          validate={(t) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t) ? true : "E-mail inválido")}
        />
        <TagInput label="Tags" value={tags} onChange={setTags} defaultValue={[]} />
      </>
    );
  }

  it("avatar do chip usa luz fixa em oklch (contraste com branco em qualquer matiz)", () => {
    const { container } = render(<TagInput label="Pessoas" defaultValue={["Yara", "Ana"]} avatar />);
    const avatars = container.querySelectorAll<HTMLElement>(".sn-taginput__avatar");
    expect(avatars).toHaveLength(2);
    for (const a of avatars) expect(a.style.backgroundColor).toMatch(/^oklch\((48%|0\.48) 0\.12 \d+\)$/);
  });

  it("Enter cria o chip e mostra o contador", () => {
    render(<Demo />);
    const input = screen.getByLabelText("E-mails");
    fireEvent.change(input, { target: { value: "bia@empresa.com" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByRole("button", { name: "Remover bia@empresa.com" })).toBeInTheDocument();
    expect(screen.getByText("2/5")).toBeInTheDocument();
  });

  it("valor inválido fica no campo e mostra o erro", () => {
    render(<Demo />);
    const input = screen.getByLabelText("E-mails");
    fireEvent.change(input, { target: { value: "sem-arroba" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
    expect((input as HTMLInputElement).value).toBe("sem-arroba");
    expect(screen.queryByRole("button", { name: "Remover sem-arroba" })).not.toBeInTheDocument();
  });

  it("Backspace marca o último chip e apaga no segundo toque", () => {
    render(<Demo />);
    const input = screen.getByLabelText("Tags");
    fireEvent.keyDown(input, { key: "Backspace" });
    expect(screen.getByRole("button", { name: "Remover um" })).toBeInTheDocument();
    fireEvent.keyDown(input, { key: "Backspace" });
    expect(screen.queryByRole("button", { name: "Remover um" })).not.toBeInTheDocument();
  });

  it("colar uma lista cria vários chips", () => {
    render(<Demo />);
    const input = screen.getByLabelText("Tags");
    fireEvent.paste(input, { clipboardData: { getData: () => "dois, três\nquatro" } });
    expect(screen.getByRole("button", { name: "Remover dois" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remover três" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remover quatro" })).toBeInTheDocument();
  });
});

describe("ColorPicker", () => {
  it("abre o cartão, aplica a amostra e lê o hexadecimal", () => {
    const onValueChange = vi.fn();
    render(
      <ColorPicker
        label="Cor do agente"
        value="#7c5cff"
        onValueChange={onValueChange}
        presets={[{ value: "#e8b000", label: "Âmbar" }]}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Cor do agente: #7C5CFF" });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Cor do agente" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Âmbar" }));
    expect(onValueChange).toHaveBeenLastCalledWith("#e8b000");
    fireEvent.change(screen.getByLabelText("Cor em hexadecimal"), { target: { value: "#00ff00" } });
    expect(onValueChange).toHaveBeenLastCalledWith("#00ff00");
  });
});

describe("ToolCallCard e ToolCallGroup", () => {
  it("abre para argumentos e resultado com cópia própria", () => {
    const { container } = render(
      <ToolCallCard
        name="search_web"
        summary="Preço no npm"
        status="success"
        duration={842}
        args={{ query: "sonido" }}
        result={{ version: "2.47.0" }}
      />,
    );
    expect(screen.queryByText("Argumentos")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /search_web/ }));
    expect(screen.getByText("Argumentos")).toBeInTheDocument();
    expect(container.textContent).toContain('"version": "2.47.0"');
    expect(screen.getByRole("button", { name: "Copiar argumentos" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copiar resultado" })).toBeInTheDocument();
  });

  it("erro mostra a mensagem e tentar de novo", () => {
    const onRetry = vi.fn();
    render(<ToolCallCard name="deploy" status="error" error="Sem permissão." onRetry={onRetry} defaultOpen />);
    expect(screen.getByText("Sem permissão.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("o grupo resume quantas chamadas houve", () => {
    render(
      <ToolCallGroup>
        <ToolCallCard name="a" status="success" duration={100} />
        <ToolCallCard name="b" status="success" duration={200} />
      </ToolCallGroup>,
    );
    expect(screen.getByRole("button", { name: /Usou 2 ferramentas/ })).toBeInTheDocument();
  });
});

describe("MessageActions", () => {
  const writeText2 = vi.fn(() => Promise.resolve());
  afterEach(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  });

  it("copia o texto e troca de versão", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: writeText2 } });
    const onCopy = vi.fn();
    const onVersionChange = vi.fn();
    render(
      <MessageActions
        text="Resposta pronta"
        versions={3}
        version={1}
        onVersionChange={onVersionChange}
        onCopy={onCopy}
      />,
    );
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Próxima versão" }));
    expect(onVersionChange).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    expect(await screen.findByRole("button", { name: "Copiado" })).toBeInTheDocument();
    expect(onCopy).toHaveBeenCalledWith("Resposta pronta");
  });

  it("polegar para baixo abre os motivos e envia o escolhido", () => {
    const onFeedback = vi.fn();
    render(<MessageActions text="Resposta" onFeedback={onFeedback} />);
    fireEvent.click(screen.getByRole("button", { name: "Resposta ruim" }));
    fireEvent.click(screen.getByRole("button", { name: "Muito longo" }));
    fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(onFeedback).toHaveBeenLastCalledWith("down", "Muito longo");
  });
});

describe("ChangeSummary", () => {
  it("monta as linhas com o período e a seta decorativa", () => {
    render(
      <ChangeSummary
        period="Esta semana"
        changes={[
          { label: "Usuários ativos", change: "Subiu 6,1%", tone: "good", direction: "up" },
          { label: "Churn", change: "2,1%", tone: "neutral" },
        ]}
      />,
    );
    expect(screen.getByText("O que mudou")).toBeInTheDocument();
    expect(screen.getByText("Esta semana")).toBeInTheDocument();
    expect(screen.getByText("Subiu 6,1%")).toBeInTheDocument();
    expect(screen.getByText("Churn")).toBeInTheDocument();
  });

  it("sem mudanças, não renderiza nada", () => {
    const { container } = render(<ChangeSummary changes={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("CommentThread", () => {
  it("destaca menções, dobra detalhes e responde", async () => {
    const me = { name: "Lena" };
    const atlas = { name: "Atlas" };
    render(
      <CommentThread
        messages={[
          { id: "1", author: me, text: "@Atlas confere o token?", createdAt: "agora" },
          {
            id: "2",
            author: atlas,
            text: "Confirmei.",
            status: { label: "Buscou em 4 arquivos", details: "src/auth/token.ts" },
          },
        ]}
        currentUser={me}
        assistant={atlas}
        onReply={async () => ({ id: "3", author: atlas, text: "Pronto, verificado." })}
      />,
    );
    expect(screen.getByText("@Atlas")).toBeInTheDocument();
    const toggle = screen.getByRole("button", { name: /Buscou em 4 arquivos/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(screen.getByText("src/auth/token.ts")).toBeInTheDocument();
    const input = screen.getByPlaceholderText("Responder…");
    fireEvent.change(input, { target: { value: "e o refresh?" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(await screen.findByText("Pronto, verificado.")).toBeInTheDocument();
    expect(screen.getByText("e o refresh?")).toBeInTheDocument();
  });
});

describe("DecisionInbox", () => {
  it("responder confirma, dobra e atualiza a contagem", () => {
    const onDecide = vi.fn();
    render(
      <DecisionInbox
        onDecide={onDecide}
        decisions={[
          { id: "a", title: "Renovar o Figma?", primary: "Renovar", secondary: "Depois" },
          { id: "b", title: "Arquivar o legado?", primary: "Arquivar", secondary: "Adiar", collapsed: true },
        ]}
      />,
    );
    expect(screen.getByText("2 decisões")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Renovar" }));
    expect(onDecide).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }), "primary");
    expect(screen.getByText("1 decisão")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Arquivar o legado/ }));
    expect(screen.getByRole("button", { name: "Arquivar" })).toBeInTheDocument();
  });
});

describe("EmailDraft", () => {
  function Demo() {
    return (
      <EmailDraft
        reference="ASSIN-1"
        contacts={[{ name: "Jonas Weber", email: "jonas@aurora.com" }]}
        tones={[
          { id: "longo", label: "Completo", body: () => "Texto completo de apresentação." },
          { id: "curto", label: "Curto", body: () => "Texto curto." },
        ]}
        attachment="cotacao.pdf"
        onSend={() => {}}
        onDiscard={() => {}}
      />
    );
  }

  it("trocar o tom regenera o corpo", () => {
    render(<Demo />);
    expect(screen.getByText("Texto completo de apresentação.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Curto" }));
    expect(screen.getByText("Texto curto.")).toBeInTheDocument();
  });

  it("descartar mostra o estado resolvido e desfazer volta", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Descartar" }));
    expect(screen.getByText("Rascunho descartado")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(screen.queryByText("Rascunho descartado")).not.toBeInTheDocument();
    expect(screen.getByText("Texto completo de apresentação.")).toBeInTheDocument();
  });

  it("remover o anexo e anexar de novo", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Remover cotacao.pdf" }));
    fireEvent.click(screen.getByRole("button", { name: "Anexar de novo" }));
    expect(screen.getByText("cotacao.pdf")).toBeInTheDocument();
  });
});

describe("FilterMenu", () => {
  const groups = [
    {
      id: "etapa",
      label: "Etapa",
      options: [
        { id: "novo", label: "Lead novo" },
        { id: "ganho", label: "Ganho" },
      ],
    },
  ];

  it("selecionar cria chip removível e seta move o foco", () => {
    const onChange = vi.fn();
    render(<FilterMenu groups={groups} defaultValue={{}} onChange={onChange} />);
    const option = screen.getByRole("checkbox", { name: "Lead novo" });
    fireEvent.focus(option);
    fireEvent.keyDown(option, { key: " " });
    expect(onChange).toHaveBeenCalledWith({ etapa: ["novo"] });
    expect(screen.getByRole("button", { name: "Remover filtro Lead novo" })).toBeInTheDocument();
    fireEvent.keyDown(option, { key: "ArrowDown" });
    expect(document.activeElement).toBe(screen.getByRole("checkbox", { name: "Ganho" }));
  });

  it("limpar tudo zera as escolhas", () => {
    render(<FilterMenu groups={groups} defaultValue={{ etapa: ["novo"] }} />);
    fireEvent.click(screen.getByRole("button", { name: "Limpar tudo" }));
    expect(screen.queryByRole("button", { name: "Remover filtro Lead novo" })).not.toBeInTheDocument();
  });
});

describe("ProfileMenu", () => {
  it("mostra a conta, o progresso e dispara as ações", () => {
    const onSelect = vi.fn();
    render(
      <ProfileMenu
        name="Lena Hartmann"
        email="lena@empresa.com"
        items={[{ id: "config", label: "Configurações", onSelect }]}
        setup={{ done: 3, total: 5, next: "Adicionar uma foto", onContinue: () => {} }}
      />,
    );
    expect(screen.getByRole("progressbar", { name: "Progresso do perfil" })).toHaveAttribute("aria-valuenow", "60");
    fireEvent.click(screen.getByRole("menuitem", { name: "Configurações" }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});

describe("ProgressTracker", () => {
  it("marcar um passo atualiza a barra e avisa", () => {
    const onChange = vi.fn();
    render(
      <ProgressTracker
        onChange={onChange}
        steps={[
          { id: "a", label: "Primeiro passo" },
          { id: "b", label: "Segundo passo", done: true },
        ]}
      />,
    );
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
    fireEvent.click(screen.getByRole("checkbox", { name: /Primeiro passo/ }));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
    expect(onChange).toHaveBeenCalledWith([
      { id: "a", label: "Primeiro passo", done: true },
      { id: "b", label: "Segundo passo", done: true },
    ]);
  });
});

describe("ReactionBar", () => {
  it("curtir alterna a contagem e o estado", () => {
    const onReact = vi.fn();
    render(<ReactionBar reactions={{ like: { count: 42 } }} onReact={onReact} />);
    const like = screen.getByRole("button", { name: "Curtir · 42" });
    fireEvent.click(like);
    expect(onReact).toHaveBeenCalledWith("like", { count: 43, active: true });
    expect(screen.getByRole("button", { name: "Curtir · 43" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("SmartRecommendation", () => {
  const options = [
    { id: "a", label: "Incremental", reason: "Só o novo.", signal: 3 },
    { id: "b", label: "Completa", reason: "Tudo de novo.", signal: 1 },
  ];

  it("troca a alternativa, aceita e desfaz", () => {
    const onAccept = vi.fn();
    render(<SmartRecommendation options={options} onAccept={onAccept} />);
    fireEvent.click(screen.getByRole("button", { name: "Outras opções" }));
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Completa/ }));
    expect(screen.getByText("Completa")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Aceitar" }));
    expect(onAccept).toHaveBeenCalledWith(expect.objectContaining({ id: "b" }));
    expect(screen.getByText("Aceito: Completa")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Desfazer" }));
    expect(screen.getByText("Tudo de novo.")).toBeInTheDocument();
  });
});

describe("ThinkingLoader", () => {
  it("avança as fases e conclui com o tempo", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<ThinkingLoader phases={["Pensando", "Buscando"]} interval={1000} />);
      expect(screen.getByText("Pensando")).toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.getByText("Buscando")).toBeInTheDocument();
      rerender(<ThinkingLoader phases={["Pensando", "Buscando"]} interval={1000} done />);
      expect(screen.getByText("Pensou por 1s")).toBeInTheDocument();
      rerender(
        <ThinkingLoader phases={["Pensando", "Buscando"]} interval={1000} done doneLabel={(s) => `Levou ${s}s`} />,
      );
      expect(screen.getByText("Levou 1s")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("TimePicker", () => {
  it("digitar 930 e sair do campo vira 09:30", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Executa às" defaultValue={null} onChange={onChange} />);
    const field = screen.getByRole("combobox", { name: "Executa às" });
    fireEvent.change(field, { target: { value: "930" } });
    fireEvent.blur(field);
    expect(onChange).toHaveBeenCalledWith("09:30");
    expect((field as HTMLInputElement).value).toContain("9:30");
  });

  it("seta abre a lista e Enter escolhe", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Executa às" defaultValue="09:30" step={60} onChange={onChange} />);
    const field = screen.getByRole("combobox", { name: "Executa às" });
    fireEvent.keyDown(field, { key: "ArrowDown" });
    expect(screen.getByRole("listbox", { name: "Executa às" })).toBeInTheDocument();
    fireEvent.keyDown(field, { key: "ArrowDown" });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("10:00");
  });

  it("texto inválido volta ao último valor bom", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Executa às" defaultValue="09:30" onChange={onChange} />);
    const field = screen.getByRole("combobox", { name: "Executa às" });
    fireEvent.change(field, { target: { value: "abc" } });
    fireEvent.blur(field);
    expect(onChange).toHaveBeenCalledWith("09:30");
  });
});

describe("TipsPanel", () => {
  it("agir marca a dica como feita e fechar avisa", () => {
    const onClose = vi.fn();
    render(
      <TipsPanel
        onClose={onClose}
        tips={[{ id: "a", title: "Busca rápida", description: "Ctrl+K abre.", action: "Experimentar" }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Experimentar" }));
    expect(screen.getByRole("button", { name: "Feito" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe("LogoMarquee e TestimonialWall", () => {
  it("o marquee lê cada logo uma vez", () => {
    render(<LogoMarquee logos={[{ name: "Aurora", color: "#e5484d" }, { name: "Bruma" }]} />);
    expect(screen.getAllByRole("img", { name: "Aurora" })).toHaveLength(1);
    expect(screen.getByRole("region", { name: "Logos de empresas que usam o produto" })).toBeInTheDocument();
  });

  it("a parede mostra os depoimentos e o vazio", () => {
    const { rerender } = render(
      <TestimonialWall items={[{ quote: "Mudou nosso painel.", name: "Lena Hartmann", rating: 5, verified: true }]} />,
    );
    expect(screen.getAllByText("Mudou nosso painel.").length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText(/Avaliado com 5 de 5/).length).toBeGreaterThan(0);
    rerender(<TestimonialWall items={[]} />);
    expect(screen.getByText("Nenhum depoimento ainda.")).toBeInTheDocument();
  });
});

describe("GridBackground", () => {
  it("renderiza o fundo decorativo", () => {
    const { container } = render(<GridBackground cellSize={32} />);
    const el = container.querySelector(".sn-gridbg");
    expect(el).toBeInTheDocument();
    expect(el).toHaveAttribute("aria-hidden");
  });
});
