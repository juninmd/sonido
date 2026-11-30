# Análise: repos frontend que podem alimentar novos componentes do Sonido

Data: 2026-11-30 · Escopo: `D:\Solutions\pessoal` · Baseline: Sonido **2.19.0**, `origin/main` com **113 componentes e 120 histórias**, `audit:ds` sem erros.

## 1. Método

1. Inventário dos diretórios do workspace, com stack e superfície de UI.
2. Contagem de `.tsx/.jsx`, `.ts/.js`, `.css` e `html` fora de `node_modules`, `dist`, `target`, `coverage` e `storybook-static`.
3. Leitura dos componentes candidatos (props, estados, teclado, dependências).
4. Comparação com o `src/index.ts` de **`origin/main` (2.19.0)**, não com branches antigas.
5. Busca por `@juninmd/sonido` nos consumidores para medir uso real.
6. Leitura dos comentários de origem nos componentes do Sonido para separar o que já foi portado.

Critério de candidato: comportamento apresentacional reutilizável com pelo menos uma prova:

- aparece em **2+ repos** com a mesma semântica;
- é **ausente** no Sonido 2.19.0 e o consumidor o reimplementou localmente;
- é um **estado/variante** que hoje exige override de CSS no consumidor.

## 2. Inventário

| Repo                                           | Stack de UI                     | Superfície                                                         | Usa Sonido         | Papel                                                                                                                        |
| ---------------------------------------------- | ------------------------------- | ------------------------------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `pobre-lingo`                                  | React 19 + Radix + Tailwind 4   | **320 `.tsx`** (fora testes), 25 primitivas em `src/components/ui` | não                | **Fonte primária**: aprendizagem, áudio, texto anotado                                                                       |
| `ytm-desktop`                                  | React + Tailwind 4 + Tauri      | 21 componentes + 7 em `components/ui`                              | não                | **Fonte primária**: player de música                                                                                         |
| `franca-segura`                                | React + Vite (PWA)              | 37 `.tsx` em `src/web`                                             | não                | **Fonte**: gráficos, drawer, combobox                                                                                        |
| `faxina`                                       | React + Tailwind + Tauri        | 30 componentes                                                     | não                | **Fonte já explorada**: Sunburst, Treemap, BlackHole, ScanProgress, Tray                                                     |
| `mika`                                         | React + Tauri (monorepo)        | 26 componentes em `packages/sdk-ui`                                | **sim**            | **Fonte + consumidor**: Bento, StatTile, PageHero, SaveIndicator, Thinking, SpeechBubble, RadialMenu, EmojiBurst, ToggleCard |
| `nerd-watch-cinematic`                         | React + Sonido                  | 125 `.tsx` em `src`                                                | **sim, intensivo** | **Maior consumidor**: player de vídeo, legendas, overlay                                                                     |
| `nerd-watch-ci/fixes/license/pr/ux`            | React + Sonido                  | variantes do cinematic                                             | **sim**            | Consumidores; mesmas lacunas                                                                                                 |
| `nerd-watch`                                   | TS + CSS puro                   | 25 folhas de estilo, helpers DOM                                   | não                | **Referência de comportamento**                                                                                              |
| `vibe-code`                                    | React + Sonido (`packages/web`) | 53 `.tsx`                                                          | **sim**            | **Consumidor com gap de densidade/acento** (`sonido-bridge.css`)                                                             |
| `shorts-generator`                             | React + Tailwind (`web/`)       | 4 componentes de dashboard                                         | não                | Consumidor potencial                                                                                                         |
| `ecos-de-baia-cinzenta`                        | VitePress + Capacitor           | site de docs                                                       | não                | Valida temas de leitura                                                                                                      |
| `github-assistance`                            | Dashboard estático              | `ts/static/js/charts/*`                                            | não                | Referência vanilla; baixo valor                                                                                              |
| `churras-facil`                                | —                               | só `android/*.keystore` e chave pública                            | não                | **Fora**: sem UI (não tocar)                                                                                                 |
| `shorts-research-repos`, `skills`, `wt-sonido` | —                               | clones/worktrees/ferramentas                                       | —                  | **Fora**                                                                                                                     |

## 3. O Sonido 2.19.0 já absorveu a maior parte

Entre 2.6.0 e 2.19.0 o design system cresceu de 81 para 113 componentes. **Dez dos candidatos da primeira análise já existem** e não devem ser repropostos:

| Candidato original | O que existe hoje em `origin/main`                                                    |
| ------------------ | ------------------------------------------------------------------------------------- |
| `BottomSheet`      | `Drawer` com `snapPoints`, arraste, `onSnapChange` e modo centralizado acima de 640px |
| `Popover`          | `Popover` ancorado, fecha com Esc/clique fora e devolve o foco                        |
| `Combobox`         | `Combobox` com filtro sem acento, limpar e teclado                                    |
| `CalendarHeatmap`  | `Calendar` (mês) + `Heatmap` (matriz) + `WeekStrip`                                   |
| `LazyList`         | `VirtualList`                                                                         |
| `SectionHeader`    | `Section` (título, descrição, uma ação, nível e ritmo)                                |
| `ChoiceCards`      | `RadioGroup` com `variant="cards"`                                                    |
| `TrendChart`       | `AreaChart` (`area`/`line`, tooltip, legenda, estados)                                |
| `BarList`          | `BarChart` com `orientation="bars"`                                                   |
| `GoalRing`         | `ProgressRing` (evolução de `caption`/`reached`, não componente novo)                 |

Também já existem `Container`, `Stack`, `Grid`, `Text`, `DataState`, `Form`, `FileUpload`, `TreeView`, `Sidebar`, `MediaShelf`, `PosterCard`, `Lightbox`, `SourceStack`, `DatePicker`, `NumberInput`, `MaskedField` e `WordWheel`.

Conclusão: **12 lacunas reais** restam, concentradas em mídia e aprendizagem.

## 4. Uso real do Sonido

Imports em `nerd-watch-cinematic` (o `vibe-code/packages/web` soma 8: `Button`, `EmptyState`, `Skeleton`, `Kbd`, `Tabs`, `Spinner`, `Badge`, `CommandPalette`):

| Componente      | Usos | Leitura                          |
| --------------- | ---: | -------------------------------- |
| `Button`        |   83 | base sólida                      |
| `EmptyState`    |   31 | estado vazio é onipresente       |
| `Skeleton`      |   27 | carregamento é onipresente       |
| `Select`        |   18 | nativo; busca fica no `Combobox` |
| `Card`          |   18 | —                                |
| `Artwork`       |   17 | —                                |
| `TextField`     |   15 | —                                |
| `Dialog`        |   14 | `Drawer` cobre o sheet           |
| `SearchField`   |   10 | —                                |
| `ConfirmButton` |    9 | —                                |

`vibe-code/packages/web/src/sonido-bridge.css` reduz `--sn-text-sm/md` (15px → 14px), encolhe `.sn-button` em barras específicas (`min-height: 30px` escopado em `.rw-pr-actions`, voltando a 44px no mobile) e reaponta `--sn-color-accent`/`--sn-gradient` no `body`. O `Button` já tem `size` de `xs` a `icon`; falta um contrato de densidade e de acento por app, não tamanhos.

## 5. Lacunas reais (12)

Esforço: **S** ≤ 1 dia, **M** 2–3 dias, **L** 4+ dias (inclui história, lint de UI, axe nos 8 temas e testes).

### Onda 1 — mídia (P1)

| #   | Componente        | Evidência                                                                                                                                                                                                        | Comportamento a portar                                                                     | Sobreposição | Esforço |
| --- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------ | ------- |
| 1   | `MediaControls`   | `ytm-desktop/src/components/PlayerBar.tsx`, `MiniPlayer.tsx`; `nerd-watch-cinematic/src/client/player/player-page-controls.tsx`; `pobre-lingo/src/components/listening-lab/MediaPlayerControls.tsx` (auxiliares) | transporte, seek com buffer, volume/mute, shuffle/repeat, slot de ações, variante compacta | nenhum       | L       |
| 2   | `Lyrics`          | `ytm-desktop/src/components/LyricsPanel.tsx`, `LyricsCinema.tsx`                                                                                                                                                 | linha ativa centralizada, clique busca o tempo, fallback sem sincronia, modo cinema        | nenhum       | M       |
| 3   | `Captions`        | `nerd-watch-cinematic/src/client/player/player-captions-view.tsx`; `pobre-lingo/src/components/listening-lab/MediaSubtitleTab.tsx`                                                                               | faixa ativa, offset ±ms, tamanho/cor/fundo, importar `.srt/.vtt`                           | nenhum       | M       |
| 4   | `Equalizer`       | `ytm-desktop/src/components/ui/Eq.tsx`                                                                                                                                                                           | 3 barras animadas, `paused`, reduced-motion                                                | nenhum       | S       |
| 5   | `AudioClipPlayer` | `pobre-lingo/src/components/listening-lab/SentenceAudioPlayer.tsx`                                                                                                                                               | trecho com velocidade 1×/0.75× e atribuição                                                | nenhum       | S       |

### Onda 2 — dados e interação (P2)

| #   | Componente         | Evidência                                                                 | Comportamento a portar                                       | Sobreposição                | Esforço |
| --- | ------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------- | ------- |
| 6   | `ActivityCalendar` | `franca-segura/src/web/components/charts/CalendarHeatmap.tsx`             | ano em 53×7, foco único com setas, quantis, scroll para hoje | `Calendar`, `Heatmap`       | M       |
| 7   | `SortableList`     | `ytm-desktop/src/components/QueuePanel.tsx` + `hooks/useDragReorder.ts`   | arrastar para reordenar, mover cima/baixo, remover           | `VirtualList` (sem reorder) | M       |
| 8   | `KeyValueList`     | `mika/packages/sdk-ui/src/components/InfoRow.tsx`                         | rótulo/valor, `mono`, empilhado no mobile                    | nenhum                      | S       |
| 9   | `AnnotatedText`    | `pobre-lingo/src/components/input/InteractiveText.tsx`, `WordPopover.tsx` | texto tokenizado com ação por palavra e um popover ancorado  | `Popover` (base)            | L       |

### Onda 3 — aprendizagem (P3)

| #   | Componente    | Evidência                                                            | Comportamento a portar                                           | Sobreposição        | Esforço |
| --- | ------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------- | ------- |
| 10  | `Flashcard`   | `pobre-lingo/src/pages/games/FlashcardsPage.tsx` + `hooks/useSrs.ts` | frente/verso, flip acessível, "Ainda não"/"Já sei!" com callback | `ToggleCard`        | M       |
| 11  | `StreakFlame` | `pobre-lingo/src/components/streaks/LearningStreakDisplay.tsx`       | default/compact, contador e marco aos 7 dias                     | `Stat`              | S       |
| 12  | `LevelBadge`  | `pobre-lingo/src/components/common/CefrBadge.tsx`                    | nível (A1–C2), descrição em tooltip, genérico para tier          | `Badge` + `Tooltip` | S       |

## 6. Sketches de API

```tsx
// MediaControls: estado vem de fora; o DS não carrega engine de mídia.
<MediaControls
  status="playing" // playing | paused | buffering
  title="Faixa"
  subtitle="Artista"
  artwork={{ src: "/capa.jpg", seed: "album-1" }}
  time={{ current: 42, duration: 210 }}
  onSeek={(seconds) => {}}
  onPlayPause={() => {}}
  onNext={() => {}}
  onPrevious={() => {}}
  volume={0.8}
  onVolumeChange={() => {}}
  onMuteToggle={() => {}}
  actions={<Button size="sm">Curtir</Button>}
  compact
/>;
```

```tsx
// Lyrics: sem `time`, é texto puro; nunca finge sincronia.
<Lyrics
  lines={[{ time: 12.4, text: "..." }]}
  activeIndex={4}
  onSeek={(seconds) => {}}
  source="LRCLIB"
  variant="cinema" // "panel" é o padrão
/>;
```

```tsx
// Captions: uma faixa ativa, offset em ms e estilo.
<Captions
  cues={[{ start: 0, end: 3.2, text: "..." }]}
  activeIndex={0}
  offsetMs={0}
  onOffsetChange={(ms) => {}}
  size="md"
  background={60}
  color="white"
/>;
```

```tsx
// SortableList: reorder por arraste e por botões (teclado).
<SortableList label="Fila" items={[{ id: "1", label: "Faixa" }]} onReorder={(from, to) => {}} onRemove={(id) => {}} />;
```

```tsx
// AnnotatedText: tokens + painel único ancorado.
<AnnotatedText
  tokens={[{ text: "A" }, { text: "casa", id: "casa" }, { text: "é azul." }]}
  onWordClick={(id) => {}}
  renderPanel={(id) => <p>casa: house</p>}
  label="Texto com palavras interativas"
/>;
```

```tsx
// ActivityCalendar: grade de datas, não matriz linha×coluna.
<ActivityCalendar
  start="2026-01-01"
  data={[{ date: "2026-11-30", value: 4, detail: "4 casos" }]}
  label="Ocorrências por dia em 2026"
  onSelect={(date) => {}}
/>;
```

## 7. Roadmap

1. **PR 1 — mídia:** `MediaControls`, `Lyrics`, `Captions`, `Equalizer`, `AudioClipPlayer`.
2. **PR 2 — dados:** `ActivityCalendar`, `SortableList`, `KeyValueList`, `AnnotatedText`.
3. **PR 3 — aprendizagem:** `Flashcard`, `StreakFlame`, `LevelBadge`.

Ordem interna: `MediaControls` antes de `Lyrics`/`Captions`/`AudioClipPlayer` (mesmo modelo de tempo); `Popover` existente serve de base para `AnnotatedText`.

Cada componente entra somente com:

- `src/components/<Nome>/` com `<Nome>.tsx`, `<Nome>.css`, `index.ts`; classes `sn-`; só tokens `--sn-*`.
- Textos internos via `useSonido().messages` (pt/en/es).
- Export alfabético em `src/index.ts`.
- História em `src/stories/<Nome>.stories.tsx` com `code` de `function Demo()` e `render(<Demo />)`, usando `Stack`/`Grid`/`Text` (o lint de UI roda nos exemplos).
- Alvo de 24px no mínimo (44px no toque), foco visível, `<button type="button">`.
- Movimento sob `prefers-reduced-motion`; canvas via `useCanvasLoop`.
- `npm run check` e `npm run build:docs` verdes; axe AA nos 8 temas.
- Commit `feat(<nome>): ...` (minor).

## 8. Como cada repo colabora

- **pobre-lingo** — maior acervo (320 `.tsx`); doa `Flashcard`, `AnnotatedText`, `StreakFlame`, `LevelBadge`, `AudioClipPlayer`.
- **ytm-desktop** — único player de música; doa `MediaControls`, `Lyrics`, `Equalizer`, `SortableList`.
- **franca-segura** — doa `ActivityCalendar`; já cedeu `Heatmap` e `RadialClock`.
- **mika** — restam `KeyValueList` e as variantes de status.
- **nerd-watch-cinematic** — doa `Captions` e valida `MediaControls` em uso real.
- **vibe-code** — prova que falta um modo compacto e acento por app documentados.
- **faxina** — já esgotado; serve de regressão para `Sunburst`/`Treemap`/`Tray`.
- **shorts-generator/web** — consumidor potencial (`Sparkline`, `DataTable`).
- **ecos-de-baia-cinzenta** — valida temas de leitura; não doa componente React.
- **github-assistance** — referência de gráfico vanilla.
- **churras-facil**, **shorts-research-repos**, **skills**, **wt-sonido** — fora do escopo.

## 9. Riscos

- **Radix/shadcn (pobre-lingo):** portar comportamento e acessibilidade, não a dependência.
- **framing de mídia:** `MediaControls` deve receber estado e callbacks; nada de engine dentro do DS.
- **i18n:** textos internos em `messages`, nunca pt-BR fixo no componente.
- **`churras-facil`:** contém `*.keystore`; não abrir, copiar nem versionar.
- **Duplicação:** antes de criar algo, rodar `rg` no `src/index.ts`; a análise já removeu 10 duplicatas.

## 10. Próximos passos

1. Revisar e mergear o PR de docs.
2. Mergear os PRs 1–3 na ordem, um componente por commit.
3. Reavaliar `ProgressRing` (`caption`/`reached`) e a densidade por app como evoluções separadas.
