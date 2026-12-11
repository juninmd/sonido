# Evidências: componentes interativos e de formulário

Capturas feitas no Storybook construído (`npm run build:docs`), em Chromium, já com a interação em andamento. Cada componente tem a versão `-dark.png` e `-light.png`.

Visão geral: [folha 1](folha-1-escuro.png), [folha 2](folha-2-escuro.png) e [folha 3](folha-3-escuro.png).

## Componentes novos

| Componente                                | O que faz                                            | O que a captura mostra                 |
| ----------------------------------------- | ---------------------------------------------------- | -------------------------------------- |
| [TextReveal](TextReveal-dark.png)         | Texto que se revela ao entrar na tela                | Texto já revelado                      |
| [TextRotate](TextRotate-dark.png)         | Alterna palavras: deslizar, datilografar, embaralhar | Depois de uma troca                    |
| [HoldButton](HoldButton-dark.png)         | Confirma segurando                                   | Botão sendo segurado, a meio caminho   |
| [ProgressButton](ProgressButton-dark.png) | Andamento dentro do botão                            | Download em andamento e estado de erro |
| [LikeButton](LikeButton-dark.png)         | Curtir com faíscas e contador                        | Logo após o clique                     |
| [Spotlight](Spotlight-dark.png)           | Foco de luz que segue o ponteiro                     | Mouse sobre o primeiro cartão          |
| [BorderBeam](BorderBeam-dark.png)         | Feixe na borda do item em andamento                  | Feixe no meio da volta                 |
| [Magnetic](Magnetic-dark.png)             | Puxa o botão na direção do mouse                     | Mouse no canto do botão                |
| [Compare](Compare-dark.png)               | Antes e depois com divisor                           | Divisor em 62%                         |
| [Marquee](Marquee-dark.png)               | Faixa infinita horizontal e vertical, com pausa      | Em movimento                           |
| [PromptInput](PromptInput-dark.png)       | Compositor de mensagem para assistente               | Texto de duas linhas e um anexo        |
| [SignaturePad](SignaturePad-dark.png)     | Assinatura desenhada ou digitada                     | Traço desenhado                        |
| [PasswordField](PasswordField-dark.png)   | Mostrar senha e medidor de força                     | Senha "boa", falta um símbolo          |
| [DateInput](DateInput-dark.png)           | Data em três campos                                  | Data completa e valor `AAAA-MM-DD`     |
| [Fieldset](Fieldset-dark.png)             | Grupo de campos com legenda                          | Endereço                               |
| [Quote](Quote-dark.png)                   | Citação e destaque                                   | As duas variantes                      |
| [SiteFooter](SiteFooter-dark.png)         | Rodapé de site                                       | Colunas e nome grande                  |
| [ColumnToggle](ColumnToggle-dark.png)     | Escolhe as colunas da tabela                         | Menu aberto                            |

## Segunda leva: gráficos, mídia e fluxo

| Componente                                    | O que faz                                   | O que a captura mostra      |
| --------------------------------------------- | ------------------------------------------- | --------------------------- |
| [ShaderBackground](ShaderBackground-dark.png) | Fundo WebGL com as cores do tema            | Aurora em movimento         |
| [AsciiField](AsciiField-dark.png)             | Caracteres que seguem o ponteiro ou ondulam | Rastro do mouse e onda      |
| [Globe](Globe-dark.png)                       | Globo de pontos com marcadores e arcos      | Girado até Recife           |
| [RingCarousel](RingCarousel-dark.png)         | Carrossel em anel 3D                        | Depois de avançar um cartão |
| [ScrollStack](ScrollStack-dark.png)           | Cartões que empilham na rolagem             | Página rolada               |
| [ExpandGallery](ExpandGallery-dark.png)       | Painéis que se abrem                        | Segundo painel aberto       |
| [TiltCard](TiltCard-dark.png)                 | Inclinação 3D com reflexo                   | Mouse no canto              |
| [MarkdownEditor](MarkdownEditor-dark.png)     | Texto formatado com prévia segura           | Editor e resultado          |
| [Countdown](Countdown-dark.png)               | Contagem regressiva                         | Dois dias e três horas      |
| [Gauge](Gauge-dark.png)                       | Medidor com faixas de cor                   | Faixa de alerta             |
| [Tour](Tour-dark.png)                         | Passo a passo guiado                        | Primeiro passo destacado    |
| [Kanban](Kanban-dark.png)                     | Quadro com arrastar e "Mover para"          | Três colunas                |
| [ImageCropper](ImageCropper-dark.png)         | Recorte de foto de perfil                   | Zoom e recorte feito        |

## Terceira leva: dados, mídia e navegação

[Folha 4](folha-4-escuro.png).

| Componente                                    | O que faz                             | O que a captura mostra                              |
| --------------------------------------------- | ------------------------------------- | --------------------------------------------------- |
| [CandlestickChart](CandlestickChart-dark.png) | Abertura, máxima, mínima e fechamento | Período sob o mouse                                 |
| [SankeyChart](SankeyChart-dark.png)           | Fluxo entre etapas                    | Faixa destacada                                     |
| [GanttChart](GanttChart-dark.png)             | Cronograma em tabela                  | Andamento e marca de hoje                           |
| [QrCode](QrCode-dark.png)                     | QR em SVG sem dependência             | Código do link da documentação                      |
| [VideoPlayer](VideoPlayer-dark.png)           | Vídeo ligado aos controles            | Reprodução de um vídeo de teste gerado no navegador |
| [CursorTrail](CursorTrail-dark.png)           | Rastro do ponteiro                    | Cometa                                              |
| [UptimeBar](UptimeBar-dark.png)               | Disponibilidade por dia               | Dia fora do ar sob o mouse                          |
| [PinPad](PinPad-dark.png)                     | PIN na tela                           | Dois dígitos digitados                              |
| [TableOfContents](TableOfContents-dark.png)   | Índice com scrollspy                  | Seção atual marcada                                 |

## Quarta leva: carrossel, espera, dados e assistente

[Folha 5](folha-5-escuro.png).

| Componente                            | O que faz                    | O que a captura mostra          |
| ------------------------------------- | ---------------------------- | ------------------------------- |
| [Loader](Loader-dark.png)             | Quatro indicadores de espera | Pontos, barras, forma e órbitas |
| [CoverFlow](CoverFlow-dark.png)       | Carrossel em perspectiva     | Segundo item de frente          |
| [FlipCard](FlipCard-dark.png)         | Cartão de duas faces         | Verso virado                    |
| [FunnelChart](FunnelChart-dark.png)   | Funil de conversão           | Parte que sobrou por etapa      |
| [JsonViewer](JsonViewer-dark.png)     | Árvore de JSON               | Níveis abertos e fechados       |
| [ApprovalCard](ApprovalCard-dark.png) | Permissão para o assistente  | Pedido ainda sem resposta       |
| [ContextMeter](ContextMeter-dark.png) | Uso da janela de contexto    | Três partes                     |
| [Citation](Citation-dark.png)         | Fonte dentro da resposta     | Trecho aberto                   |
| [MessageQueue](MessageQueue-dark.png) | Fila de mensagens            | Duas na fila                    |

## Quinta leva: vidro líquido e peças de trabalho

Folhas: [glass](folha-6-glass.png), [light](folha-6-light.png).

| Componente         | O que faz                                                                             |
| ------------------ | ------------------------------------------------------------------------------------- |
| `LiquidGlass`      | Curva o fundo na borda (Chromium); fosco nos demais; opaco com transparência reduzida |
| `Surface specular` | Reflexo na borda que segue o ponteiro                                                 |
| `ProgressiveBlur`  | Desfoque que cresce até a borda                                                       |
| `ActionBar`        | Ações em lote flutuantes                                                              |
| `Conversation`     | Chat que acompanha a resposta                                                         |
| `TaskPlan`         | Plano de tarefas do assistente                                                        |

## Sexta leva: botões, menus e texto

Folhas: [glass](folha-7-glass.png), [light](folha-7-light.png).

| Componente    | O que faz                             |
| ------------- | ------------------------------------- |
| `SplitButton` | Ação principal e alternativas na seta |
| `ActionMenu`  | Botão de criar que abre as ações      |
| `ShimmerText` | Texto com reflexo para espera         |
| `SplitFlap`   | Placar de palhetas                    |
| `StreakCard`  | Sequência de dias com a semana        |

As listas por categoria mostram 60 itens; os nomes de todas as peças foram conferidos na leva seguinte.

## Sétima leva: o que o catálogo completo revelou

Folhas: [glass](folha-8-glass.png), [light](folha-8-light.png). Mapa por família em [cobertura.md](cobertura.md).

| Componente      | O que faz                                |
| --------------- | ---------------------------------------- |
| `Terminal`      | Saída de terminal com cópia dos comandos |
| `SlideButton`   | Confirma deslizando                      |
| `EmojiPicker`   | Grade de emojis com busca em pt-BR       |
| `EventCalendar` | Mês com compromissos                     |
| `BottomNav`     | Navegação de rodapé                      |

## Material de vidro

As peças novas usam o mesmo material dos cartões do Sonido (`--sn-card-*` e `--sn-glass-*`): desfoque nos temas `dark` e `glass`, superfície sólida nos claros e sem desfoque com `prefers-reduced-transparency`. As capturas emulam a preferência normal: com os efeitos de transparência desligados no sistema, o vidro sai opaco. Nenhum gradiente, brilho ou cor nova.

Folhas: [glass](vidro-glass.png), [dark](vidro-dark.png), [light](vidro-light.png).

## QR Code

Conferido com um leitor independente (OpenCV): 141 textos, de 1 a 412 bytes, cobrindo as versões 1 a 15, todos decodificados com o conteúdo original.

## Melhorias

- `GridBackground variant="dots"`.
- `DataTable hiddenColumns`, par do `ColumnToggle`.

## Tela pronta `overview` (`sonido add overview`)

- [Escuro, 1280px](bloco-visao-geral-dark.png)
- [Claro, 1280px](bloco-visao-geral-light.png)
- [Celular, 390px](bloco-visao-geral-celular.png)

## Verificações

- `npm run check` (lint, tipos, auditoria e testes), com os testes de comportamento em `src/test/interactive.test.tsx` `src/test/graphics.test.tsx`, `src/test/charts-extra.test.tsx` e `src/test/wave4.test.tsx`.
- Layout de 320 a 3440px sem rolagem lateral, texto abaixo de 13px ou alvo abaixo de 24px (`visual/layout.spec.ts`, todas as histórias).
- axe-core nos 8 temas: [relatório](../a11y.md).
- `npm run build` e `npm run size`, com os limites revistos em `scripts/size.mjs` (cada aumento tem o motivo no comentário).
