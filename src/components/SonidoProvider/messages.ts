/** Textos internos dos componentes. Passe um objeto parcial ao `SonidoProvider` para traduzir. */
export interface SonidoMessages {
  close: string;
  resizePanels: string;
  rangeStart: string;
  rangeEnd: string;
  clear: string;
  increment: string;
  decrement: string;
  previousMonth: string;
  nextMonth: string;
  chooseDate: string;
  chooseRange: string;
  lastDays: (n: number) => string;
  noResults: string;
  dropFiles: string;
  browseFiles: string;
  removeFile: (name: string) => string;
  fileTooLarge: (name: string, max: string) => string;
  fileTypeNotAllowed: (name: string) => string;
  copy: string;
  copied: string;
  copyFailed: string;
  /** Selo do painel de resultado (ResultPanel) depois de cada mudança. */
  updatedNow: string;
  invalid: (what: string) => string;
  pagination: string;
  previousPage: string;
  nextPage: string;
  previous: string;
  next: string;
  thinking: string;
  agenda: string;
  clash: string;
  statusWarn: string;
  statusCrit: string;
  stepError: string;
  breadcrumb: string;
  quickActions: string;
  released: string;
  live: string;
  stopped: string;
  mainNavigation: string;
  /** Texto padrão do SkipLink quando nenhum filho é passado. */
  skipToContent: string;
  legend: string;
  menu: string;
  hourlyForecast: string;
  route: string;
  traffic: string;
  trafficFree: string;
  trafficSlow: string;
  trafficJam: string;
  trafficStop: string;
  loading: string;
  /** Título padrão do estado vazio (DataState e componentes de dados). */
  emptyTitle: string;
  /** Título padrão do estado de erro. */
  errorTitle: string;
  /** Botão de tentar de novo no estado de erro. */
  retry: string;
  notifications: string;
  duel: string;
  commandPalette: string;
  path: string;
  cast: string;
  stop: string;
  play: string;
  pause: string;
  resume: string;
  mute: string;
  unmute: string;
  volume: string;
  seek: string;
  shuffle: string;
  repeat: string;
  /** Rótulo do botão de repetir quando repete a lista inteira (modo "all"). */
  repeatAll: string;
  /** Rótulo do botão de repetir quando repete só a faixa atual (modo "one"). */
  repeatOne: string;
  captions: string;
  lyrics: string;
  earlier: string;
  later: string;
  reset: string;
  flip: string;
  known: string;
  learning: string;
  dayStreak: (n: number) => string;
  level: string;
  speed: string;
  timer: string;
  call: string;
  joinedCall: string;
  confirm: string;
  cancel: string;
  activeFilters: string;
  suggestions: string;
  clearSearch: string;
  openVideo: (name: string) => string;
  declineCall: (name: string) => string;
  answerCall: (name: string) => string;
  removeFilter: (name: string) => string;
  leading: (margin: number) => string;
  tie: string;
  stepDone: string;
  stepCurrent: string;
  scanRunning: string;
  scanStopping: string;
  scanDone: string;
  scanCancelled: string;
  scanItems: string;
  scanRate: string;
  scanElapsed: string;
  scanAgain: string;
  wins: (name: string, margin: number) => string;
  page: (n: number) => string;
  themeBrand: string;
  themeBase: string;
  themeDark: string;
  themeLight: string;
  themeYours: string;
  themeCaption: string;
  themeAction: string;
  themeSecondary: string;
  contrast: string;
  themeCss: string;
  pairText: string;
  pairTextDim: string;
  pairOnAccent: string;
  pairAccent: string;
  pairFocus: string;
  fail: string;
  pixTitle: string;
  pixTo: string;
  pixKey: string;
  moveUp: string;
  movedTo: (label: string, position: number, total: number) => string;
  moveDown: string;
  removeItem: string;
  toggleSidebar: string;
  sidebar: string;
  drawerHandle: string;
  selectAll: string;
  selectRow: (name: string) => string;
  statusOnline: string;
  statusAway: string;
  statusBusy: string;
  statusOffline: string;
  moreAvatars: (n: number) => string;
  dismiss: string;
  columns: string;
  rowsPerPage: string;
  rowsSelected: (n: number) => string;
  showingRange: (from: number, to: number, total: number) => string;
  filter: string;
  all: string;
  clearSelection: string;
  presenceIdle: string;
  presenceListening: string;
  presenceThinking: string;
  presenceSpeaking: string;
  presenceConfirming: string;
  presenceError: string;
  presenceOffline: string;
  presenceMuted: string;
  saveDirty: string;
  saveSaving: string;
  saveSaved: string;
  saveError: string;
  itemsCount: (count: string) => string;
  themeColors: string;
  commandPlaceholder: string;
  commandEmpty: string;
  commandNavigate: string;
  commandRun: string;
  required: string;
  category: string;
  radarMinAxes: string;
  sourcesCount: (n: number) => string;
  viewImage: (position: number, total: number, alt?: string) => string;
  video: {
    region: string;
    fullscreen: string;
    exitFullscreen: string;
    pictureInPicture: string;
    captionsOff: string;
    skipBack: (seconds: number) => string;
    skipForward: (seconds: number) => string;
  };
  /** Nomes dos emojis padrão do EmojiPicker, na mesma ordem. */
  emojiNames: string[];
  graphEmpty: string;
  previousImage: string;
  nextImage: string;
  toggleOn: string;
  toggleOff: string;
  today: string;
  wordWheelLabel: string;
  wordWheelEmpty: string;
  wordWheelPosition: (position: number, total: number) => string;
  selectedItems: string;
  emptyTray: string;
  confirmItems: (n: number) => string;
  themeRadius: string;
  themeHeadingFont: string;
  themeApply: string;
  themeReset: string;
  themePreview: string;
  colorAccent: string;
  colorFocus: string;
  colorProgress: string;
  colorHighlight: string;
  colorBg: string;
  colorSurface: string;
  colorText: string;
  colorOnAccent: string;
  minutesLeft: (n: number) => string;
  ratingValue: (value: number, max: number) => string;
  backTo: (name: string) => string;
  back: string;
  openItem: string;
  carouselHint: string;
  mainNav: string;
  lensLabel: string;
  lensZoom: (zoom: number) => string;
  moreActionsFor: (name: string) => string;
  cardSave: string;
  cardSkip: string;
  undo: string;
  cardSaved: (name: string) => string;
  cardSkipped: (name: string) => string;
  cardRestored: (name: string) => string;
  cardsDone: string;
  cardsHint: string;
  /** ErrorBoundary: título padrão quando uma região falha ao renderizar. */
  renderError: string;
  windowMinimize: string;
  windowMaximize: string;
  windowRestore: string;
  windowClose: string;
  /** DropOverlay: texto padrão do alvo de soltar. */
  dropHere: string;
  facetSearch: (title: string) => string;
  /** Rótulo do botão expandir/recolher do TextArea. */
  moreRoom: string;
  lessRoom: string;
  /** Marca de opcional ao lado do rótulo (TextArea, TagInput). */
  optional: string;
  /** Remove um valor do TagInput. */
  removeTagValue: (tag: string) => string;
  tagAdded: (tag: string) => string;
  tagRemoved: (tag: string) => string;
  tagDuplicate: (tag: string) => string;
  tagMaxReached: (max: number) => string;
  addTag: string;
  addMore: string;
  tagsLabel: string;
  /** CodeBlock: nome acessível do botão de copiar. */
  copyCode: string;
  /** ColorPicker: nome padrão e leituras dos controles. */
  color: string;
  saturationBrightness: (saturation: number, brightness: number) => string;
  hueValue: (hue: number) => string;
  hueLabel: string;
  opacityLabel: string;
  opacityValue: (opacity: number) => string;
  hexLabel: string;
  /** ToolCallCard. */
  argumentsLabel: string;
  resultLabel: string;
  toolRunning: (name: string) => string;
  toolFinished: (name: string) => string;
  toolFailed: (name: string) => string;
  failedShort: string;
  toolWaiting: string;
  usingTools: string;
  usedTools: (count: number) => string;
  copyArguments: string;
  copyResult: string;
  showAll: string;
  showLess: string;
  /** MessageActions. */
  messageActions: string;
  regenerate: string;
  readAloud: string;
  stopReading: string;
  readingAloud: string;
  previousVersion: string;
  nextVersion: string;
  versionOf: (current: number, total: number) => string;
  feedbackGood: string;
  feedbackBad: string;
  feedbackReasons: string[];
  feedbackOther: string;
  feedbackPlaceholder: string;
  send: string;
  feedbackThanks: string;
  /** ChangeSummary: título padrão. */
  whatsChanged: string;
  /** CommentThread. */
  commentTitle: string;
  replyPlaceholder: string;
  /** DecisionInbox. */
  decisionsTitle: (count: number) => string;
  decisionsEmpty: string;
  decisionAnswered: (title: string) => string;
  /** EmailDraft. */
  edit: string;
  /** InlineEdit. */
  editField: (label: string) => string;
  requiredField: (label: string) => string;
  editFailed: string;
  save: string;
  discard: string;
  sentTo: (email: string) => string;
  discardedDraft: string;
  writtenBy: (agent: string) => string;
  removeAttachment: (name: string) => string;
  attachAgain: string;
  toLabel: string;
  /** FilterMenu. */
  filtersTitle: string;
  clearAll: string;
  filtersApplied: (count: number) => string;
  filterHints: string;
  /** ProfileMenu. */
  profileProgress: string;
  continueSetup: string;
  /** ProgressTracker. */
  trackerTitle: string;
  progressOf: (done: number, total: number) => string;
  /** ReactionBar. */
  like: string;
  commentsLabel: string;
  repost: string;
  shareAction: string;
  /** SmartRecommendation. */
  smartTitle: string;
  recommended: string;
  otherOptions: string;
  accept: string;
  acceptedOption: (label: string) => string;
  signalWord: (signal: number) => string;
  /** ThinkingLoader. */
  thoughtFor: (seconds: string) => string;
  thinkingPhases: string[];
  /** TipsPanel. */
  tipsTitle: string;
  done: string;
  tipsCount: (done: number, total: number) => string;
  /** LogoMarquee e TestimonialWall. */
  logosLabel: string;
  testimonialsLabel: string;
  ratedOutOf: (rating: number) => string;
  verifiedCustomer: string;
  noTestimonials: string;
  holdHint: string;
  holdAgain: string;
  pauseMotion: string;
  compareSlider: string;
  attachFile: string;
  sendMessage: string;
  stopResponse: string;
  signatureEmpty: string;
  signatureFilled: string;
  signatureTyped: string;
  showPassword: string;
  passwordStrength: (level: number) => string;
  ruleLength: string;
  ruleCase: string;
  ruleNumber: string;
  ruleSymbol: string;
  ruleMet: string;
  ruleMissing: string;
  dateParts: { day: string; month: string; year: string };
  globeHint: string;
  timeUnits: { days: string; hours: string; minutes: string; seconds: string };
  formats: { bold: string; italic: string; heading: string; list: string; link: string; code: string };
  preview: string;
  moveTo: string;
  cropHint: string;
  cropAction: string;
  zoom: string;
  ohlc: { period: string; open: string; high: string; low: string; close: string; up: string; down: string };
  flow: { from: string; to: string; value: string };
  schedule: { task: string; dates: string };
  uptime: { ok: string; degraded: string; down: string; nodata: string };
  erase: string;
  onThisPage: string;
  flipCard: string;
  ofPrevious: (percent: string) => string;
  approval: { allow: string; always: string; deny: string; result: Record<"allow" | "always" | "deny", string> };
  artifact: { tabs: string; download: string; version: string; noCode: string };
  diff: {
    label: string;
    additions: (n: number) => string;
    deletions: (n: number) => string;
    files: (n: number) => string;
    empty: string;
    binary: string;
  };
  errorSummary: { title: (count: number) => string };
  tokensUsed: (used: string, limit: string, percent: string) => string;
  sourceNumber: (n: number) => string;
  queued: (n: number) => string;
  selectedCount: (n: number) => string;
  scrollToLatest: string;
  planStatus: Record<"pending" | "running" | "done" | "error", string>;
  moreOptions: string;
  pending: string;
  streakDays: (n: number) => string;
  search: string;
  eventCount: (n: number) => string;
}

export const ptBR: SonidoMessages = {
  close: "Fechar",
  resizePanels: "Redimensionar painéis",
  rangeStart: "Início",
  rangeEnd: "Fim",
  clear: "Limpar",
  increment: "Aumentar",
  decrement: "Diminuir",
  previousMonth: "Mês anterior",
  nextMonth: "Próximo mês",
  chooseDate: "Escolher data",
  chooseRange: "Escolher período",
  lastDays: (n) => `Últimos ${n} dias`,
  noResults: "Nada encontrado",
  dropFiles: "Arraste arquivos aqui",
  browseFiles: "ou clique para escolher",
  removeFile: (n) => `Remover ${n}`,
  fileTooLarge: (n, m) => `${n} passa de ${m}`,
  fileTypeNotAllowed: (n) => `${n}: tipo de arquivo não aceito`,
  copy: "Copiar",
  copied: "Copiado",
  copyFailed: "Não foi possível copiar",
  updatedNow: "Atualizado agora",
  invalid: (w) => `${w} inválido`,
  pagination: "Paginação",
  previousPage: "Página anterior",
  nextPage: "Próxima página",
  previous: "Anterior",
  next: "Próximo",
  thinking: "Pensando",
  agenda: "Agenda de hoje",
  clash: "Conflito de horário",
  statusWarn: "Atenção",
  statusCrit: "Crítico",
  stepError: "Erro",
  breadcrumb: "Você está em",
  quickActions: "Ações rápidas",
  released: "Liberado",
  live: "Ao vivo",
  stopped: "Parado",
  mainNavigation: "Navegação principal",
  skipToContent: "Pular para o conteúdo",
  legend: "Legenda",
  menu: "Menu",
  hourlyForecast: "Previsão por hora",
  route: "Trajeto",
  traffic: "Trânsito",
  trafficFree: "Livre",
  trafficSlow: "Lento",
  trafficJam: "Congestionado",
  trafficStop: "Parado",
  loading: "Carregando…",
  emptyTitle: "Nada por aqui ainda",
  errorTitle: "Não foi possível carregar",
  retry: "Tentar de novo",
  notifications: "Notificações",
  duel: "Duelo",
  commandPalette: "Paleta de comandos",
  path: "Caminho",
  cast: "Transmitir",
  stop: "Parar",
  play: "Tocar",
  pause: "Pausar",
  resume: "Continuar",
  mute: "Silenciar",
  unmute: "Ativar som",
  volume: "Volume",
  seek: "Posição",
  shuffle: "Aleatório",
  repeat: "Repetir",
  repeatAll: "Repetir tudo",
  repeatOne: "Repetir faixa",
  captions: "Legendas",
  lyrics: "Letra",
  earlier: "Antes",
  later: "Depois",
  reset: "Zerar",
  flip: "Virar",
  known: "Aprendi",
  learning: "Ainda não",
  dayStreak: (n) => `${n} dia${n === 1 ? "" : "s"}`,
  level: "Nível",
  speed: "Velocidade",
  timer: "Timer",
  call: "Chamada",
  joinedCall: "Entrou na chamada",
  confirm: "Confirmar",
  cancel: "Cancelar",
  activeFilters: "Filtros ativos",
  suggestions: "Sugestões",
  clearSearch: "Limpar busca",
  openVideo: (n) => `Abrir vídeo de ${n}`,
  declineCall: (n) => `Recusar chamada de ${n}`,
  answerCall: (n) => `Atender ${n}`,
  removeFilter: (n) => `Remover filtro ${n}`,
  leading: (m) => `vencendo · +${m}`,
  tie: "Empate",
  stepDone: " (concluído)",
  stepCurrent: " (atual)",
  scanRunning: "Analisando…",
  scanStopping: "Parando…",
  scanDone: "Concluído",
  scanCancelled: "Cancelado",
  scanItems: "Itens",
  scanRate: "Por seg.",
  scanElapsed: "Tempo",
  scanAgain: "Analisar de novo",
  wins: (n, m) => `${n} vence por ${m}`,
  page: (n) => `Página ${n}`,
  themeBrand: "Cor da marca",
  themeBase: "Base",
  themeDark: "Escuro",
  themeLight: "Claro",
  themeYours: "Seu tema",
  themeCaption: "Texto fraco sobre a superfície, para legendas.",
  themeAction: "Ação",
  themeSecondary: "Secundário",
  contrast: "Contraste",
  themeCss: "CSS do tema",
  pairText: "Texto",
  pairTextDim: "Texto fraco",
  pairOnAccent: "Sobre a ação",
  pairAccent: "Ação no fundo",
  pairFocus: "Foco",
  fail: "falha",
  pixTitle: "Pague com Pix",
  pixTo: "Para",
  pixKey: "Chave",
  moveUp: "Mover para cima",
  movedTo: (label, position, total) => `${label}: posição ${position} de ${total}`,
  moveDown: "Mover para baixo",
  removeItem: "Remover",
  toggleSidebar: "Mostrar ou recolher a barra lateral",
  sidebar: "Barra lateral",
  drawerHandle: "Arraste para mudar o tamanho",
  selectAll: "Selecionar todas as linhas da página",
  selectRow: (name) => `Selecionar ${name}`,
  statusOnline: "disponível",
  statusAway: "ausente",
  statusBusy: "ocupado",
  statusOffline: "offline",
  moreAvatars: (n) => (n === 1 ? "1 pessoa a mais" : `${n} pessoas a mais`),
  dismiss: "Fechar",
  columns: "Colunas",
  rowsPerPage: "Por página",
  rowsSelected: (n) => (n === 1 ? "1 selecionada" : `${n} selecionadas`),
  showingRange: (from, to, total) => (total ? `${from}–${to} de ${total}` : "Nenhum resultado"),
  filter: "Filtrar…",
  all: "Todos",
  clearSelection: "Limpar seleção",
  presenceIdle: "Pronta",
  presenceListening: "Ouvindo",
  presenceThinking: "Pensando",
  presenceSpeaking: "Falando",
  presenceConfirming: "Confirmando",
  presenceError: "Erro",
  presenceOffline: "Offline",
  presenceMuted: "Microfone desligado",
  saveDirty: "Não salvo",
  saveSaving: "Salvando.",
  saveSaved: "Salvo",
  saveError: "Erro ao salvar",
  itemsCount: (count) => `${count} itens`,
  themeColors: "Cores",
  commandPlaceholder: "O que você quer fazer?",
  commandEmpty: "Nenhum comando encontrado.",
  commandNavigate: "navegar",
  commandRun: "executar",
  required: "obrigatório",
  category: "Categoria",
  radarMinAxes: "O radar precisa de pelo menos três eixos.",
  sourcesCount: (n) => `${n} fontes`,
  viewImage: (position, total, alt) => `Ver imagem ${position} de ${total}${alt ? `: ${alt}` : ""}`,
  video: {
    region: "Controles do vídeo",
    fullscreen: "Tela cheia",
    exitFullscreen: "Sair da tela cheia",
    pictureInPicture: "Picture-in-picture",
    captionsOff: "Desligadas",
    skipBack: (s) => `Voltar ${s} segundos`,
    skipForward: (s) => `Avançar ${s} segundos`,
  },
  emojiNames: [
    "sorriso",
    "rindo",
    "feliz",
    "apaixonado",
    "pensando",
    "triste",
    "surpreso",
    "óculos escuros",
    "joinha",
    "negativo",
    "palmas",
    "obrigado",
    "força",
    "coração",
    "fogo",
    "festa",
    "feito",
    "erro",
    "atenção",
    "estrela",
    "foguete",
    "ideia",
    "fixado",
    "relógio",
    "dinheiro",
    "pacote",
    "carrinho",
    "café",
    "pizza",
    "bolo",
  ],
  graphEmpty: "Nada para desenhar ainda.",
  previousImage: "Imagem anterior",
  nextImage: "Próxima imagem",
  toggleOn: "Ativo",
  toggleOff: "Inativo",
  today: "hoje",
  wordWheelLabel: "Roda de palavras",
  wordWheelEmpty: "Sem itens",
  wordWheelPosition: (p, n) => `#${p} de ${n}`,
  selectedItems: "Selecionados",
  emptyTray: "Nada marcado ainda",
  confirmItems: (n) => `Confirmar ${n} ${n === 1 ? "item" : "itens"}`,
  themeRadius: "Raio",
  themeHeadingFont: "Fonte de títulos",
  themeApply: "Aplicar na página",
  themeReset: "Restaurar",
  themePreview: "Prévia ao vivo",
  colorAccent: "Ação",
  colorFocus: "Foco",
  colorProgress: "Progresso",
  colorHighlight: "Destaque",
  colorBg: "Fundo",
  colorSurface: "Superfície",
  colorText: "Texto",
  colorOnAccent: "Texto sobre ação",
  minutesLeft: (n) => `${n} minutos restantes`,
  ratingValue: (value, max) => `${value} de ${max}`,
  backTo: (name) => `voltar para ${name}`,
  back: "Voltar",
  openItem: "abrir",
  carouselHint: "Use as setas para navegar",
  mainNav: "Principal",
  lensLabel: "Lupa. Arraste ou use as setas para mover; + e − mudam o zoom.",
  lensZoom: (zoom) => `Zoom ${zoom}x`,
  moreActionsFor: (name) => `Mais ações para ${name}`,
  cardSave: "Salvar",
  cardSkip: "Pular",
  undo: "Desfazer",
  cardSaved: (name) => `Salvo: ${name}`,
  cardSkipped: (name) => `Pulado: ${name}`,
  cardRestored: (name) => `Voltou: ${name}`,
  cardsDone: "Você viu todos os cartões.",
  cardsHint: "Use os botões ou as setas esquerda e direita com o cartão em foco.",
  renderError: "Esta parte não carregou.",
  windowMinimize: "Minimizar",
  windowMaximize: "Maximizar",
  windowRestore: "Restaurar",
  windowClose: "Fechar janela",
  dropHere: "Solte os arquivos aqui",
  facetSearch: (title) => `Buscar em ${title.toLowerCase()}`,
  moreRoom: "Mais espaço",
  lessRoom: "Menos espaço",
  optional: "Opcional",
  removeTagValue: (tag) => `Remover ${tag}`,
  tagAdded: (tag) => `${tag} adicionado`,
  tagRemoved: (tag) => `${tag} removido`,
  tagDuplicate: (tag) => `${tag} já está na lista`,
  tagMaxReached: (max) => `No máximo ${max} ${max === 1 ? "valor" : "valores"}`,
  addTag: "Adicionar…",
  addMore: "Adicionar mais…",
  tagsLabel: "Valores",
  copyCode: "Copiar código",
  color: "Cor",
  saturationBrightness: (s, b) => `Saturação ${s}%, brilho ${b}%`,
  hueValue: (h) => `${h} graus`,
  hueLabel: "Matiz",
  opacityLabel: "Opacidade",
  opacityValue: (n) => `Opacidade ${n}%`,
  hexLabel: "Cor em hexadecimal",
  argumentsLabel: "Argumentos",
  resultLabel: "Resultado",
  toolRunning: (name) => `${name} em execução`,
  toolFinished: (name) => `${name} concluído`,
  toolFailed: (name) => `${name} falhou`,
  failedShort: "Falhou",
  toolWaiting: "Esperando o resultado…",
  usingTools: "Usando ferramentas…",
  usedTools: (n) => (n === 1 ? "Usou 1 ferramenta" : `Usou ${n} ferramentas`),
  copyArguments: "Copiar argumentos",
  copyResult: "Copiar resultado",
  showAll: "Mostrar tudo",
  showLess: "Mostrar menos",
  messageActions: "Ações da mensagem",
  regenerate: "Gerar de novo",
  readAloud: "Ler em voz alta",
  stopReading: "Parar leitura",
  readingAloud: "Lendo em voz alta…",
  previousVersion: "Versão anterior",
  nextVersion: "Próxima versão",
  versionOf: (current, total) => `Versão ${current} de ${total}`,
  feedbackGood: "Boa resposta",
  feedbackBad: "Resposta ruim",
  feedbackReasons: ["Não foi preciso", "Muito longo", "Não seguiu o pedido", "Outro"],
  feedbackOther: "Outro",
  feedbackPlaceholder: "Conte o que pegou mal",
  send: "Enviar",
  feedbackThanks: "Obrigado pelo retorno",
  whatsChanged: "O que mudou",
  commentTitle: "Comentário",
  replyPlaceholder: "Responder…",
  decisionsTitle: (n) => (n === 1 ? "1 decisão" : `${n} decisões`),
  decisionsEmpty: "Nada para decidir",
  decisionAnswered: (title) => `Decidido: ${title}`,
  edit: "Editar",
  editField: (label) => `Editar ${label}`,
  requiredField: (label) => `Informe um valor para ${label}.`,
  editFailed: "Não foi possível salvar. Tente de novo.",
  save: "Salvar",
  discard: "Descartar",
  sentTo: (email) => `Enviado para ${email}`,
  discardedDraft: "Rascunho descartado",
  writtenBy: (agent) => `Escrito por ${agent}`,
  removeAttachment: (name) => `Remover ${name}`,
  attachAgain: "Anexar de novo",
  toLabel: "Para",
  filtersTitle: "Filtros",
  clearAll: "Limpar tudo",
  filtersApplied: (n) => (n === 1 ? "1 filtro aplicado" : `${n} filtros aplicados`),
  filterHints: "Setas navegam · Enter seleciona",
  profileProgress: "Progresso do perfil",
  continueSetup: "Continuar",
  trackerTitle: "Primeiros passos",
  progressOf: (done, total) => `${done} de ${total}`,
  like: "Curtir",
  commentsLabel: "Comentários",
  repost: "Repostar",
  shareAction: "Compartilhar",
  smartTitle: "Recomendação inteligente",
  recommended: "Recomendado",
  otherOptions: "Outras opções",
  accept: "Aceitar",
  acceptedOption: (label) => `Aceito: ${label}`,
  signalWord: (n) =>
    ["Sem sinal", "Sinal fraco", "Sinal moderado", "Sinal forte"][Math.min(3, Math.max(0, n))] ?? "Sem sinal",
  thoughtFor: (s) => `Pensou por ${s}s`,
  thinkingPhases: ["Pensando", "Buscando na web", "Lendo as fontes", "Escrevendo a resposta"],
  tipsTitle: "Dicas",
  done: "Feito",
  tipsCount: (done, total) => `${done} de ${total} dicas feitas`,
  logosLabel: "Logos de empresas que usam o produto",
  testimonialsLabel: "O que dizem os clientes",
  ratedOutOf: (n) => `Avaliado com ${n} de 5`,
  verifiedCustomer: "Cliente verificado",
  noTestimonials: "Nenhum depoimento ainda.",
  holdHint: "Segure para confirmar",
  holdAgain: "Clique de novo para confirmar",
  pauseMotion: "Pausar movimento",
  compareSlider: "Posição do divisor entre antes e depois",
  attachFile: "Anexar arquivo",
  sendMessage: "Enviar mensagem",
  stopResponse: "Parar resposta",
  signatureEmpty: "vazia",
  signatureFilled: "preenchida",
  signatureTyped: "Ou digite seu nome",
  showPassword: "Mostrar senha",
  passwordStrength: (level) =>
    ["Digite uma senha", "Senha fraca", "Senha razoável", "Senha boa", "Senha forte"][level] ?? "",
  ruleLength: "8 caracteres ou mais",
  ruleCase: "Letras maiúsculas e minúsculas",
  ruleNumber: "Um número",
  ruleSymbol: "Um símbolo",
  ruleMet: "atendido",
  ruleMissing: "falta",
  dateParts: { day: "Dia", month: "Mês", year: "Ano" },
  globeHint: "Arraste ou use as setas para girar",
  timeUnits: { days: "dias", hours: "horas", minutes: "min", seconds: "seg" },
  formats: { bold: "Negrito", italic: "Itálico", heading: "Título", list: "Lista", link: "Link", code: "Código" },
  preview: "Prévia",
  moveTo: "Mover para",
  cropHint: "Área de recorte: arraste ou use as setas para mover a imagem",
  cropAction: "Recortar",
  zoom: "Zoom",
  ohlc: {
    period: "Período",
    open: "Abertura",
    high: "Máxima",
    low: "Mínima",
    close: "Fechamento",
    up: "Alta",
    down: "Baixa",
  },
  flow: { from: "De", to: "Para", value: "Valor" },
  schedule: { task: "Tarefa", dates: "Período" },
  uptime: { ok: "Operando", degraded: "Instável", down: "Fora do ar", nodata: "Sem dados" },
  erase: "Apagar",
  onThisPage: "Nesta página",
  flipCard: "Virar cartão",
  ofPrevious: (p) => `${p} da etapa anterior`,
  approval: {
    allow: "Permitir",
    always: "Sempre permitir",
    deny: "Negar",
    result: { allow: "Permitido", always: "Sempre permitido", deny: "Negado" },
  },
  artifact: { tabs: "Abas do artefato", download: "Baixar", version: "Versão", noCode: "Sem código para mostrar" },
  diff: {
    label: "Diferenças",
    additions: (n) => (n === 1 ? "1 adição" : `${n} adições`),
    deletions: (n) => (n === 1 ? "1 remoção" : `${n} remoções`),
    files: (n) => (n === 1 ? "1 arquivo alterado" : `${n} arquivos alterados`),
    empty: "Sem diferenças para mostrar",
    binary: "Arquivo binário alterado",
  },
  errorSummary: { title: (n) => (n === 1 ? "Há 1 campo com erro" : `Há ${n} campos com erro`) },
  tokensUsed: (u, l, p) => `${u} de ${l} tokens (${p})`,
  sourceNumber: (n) => `Fonte ${n}`,
  queued: (n) => `Na fila: ${n}`,
  selectedCount: (n) => (n === 1 ? "1 selecionado" : `${n} selecionados`),
  scrollToLatest: "Ir para o fim",
  planStatus: { pending: "pendente", running: "em andamento", done: "concluída", error: "falhou" },
  moreOptions: "Mais opções",
  pending: "pendente",
  streakDays: (n) => (n === 1 ? "1 dia seguido" : `${n} dias seguidos`),
  search: "Buscar",
  eventCount: (n) => (n === 0 ? "Nada marcado" : n === 1 ? "1 compromisso" : `${n} compromissos`),
};

export const en: SonidoMessages = {
  close: "Close",
  resizePanels: "Resize panels",
  rangeStart: "Start",
  rangeEnd: "End",
  clear: "Clear",
  increment: "Increase",
  decrement: "Decrease",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  chooseDate: "Choose date",
  chooseRange: "Choose date range",
  lastDays: (n) => `Last ${n} days`,
  noResults: "No results",
  dropFiles: "Drop files here",
  browseFiles: "or click to browse",
  removeFile: (n) => `Remove ${n}`,
  fileTooLarge: (n, m) => `${n} is larger than ${m}`,
  fileTypeNotAllowed: (n) => `${n}: file type not accepted`,
  copy: "Copy",
  copied: "Copied",
  copyFailed: "Couldn't copy",
  updatedNow: "Updated just now",
  invalid: (w) => `Invalid ${w}`,
  pagination: "Pagination",
  previousPage: "Previous page",
  nextPage: "Next page",
  previous: "Previous",
  next: "Next",
  thinking: "Thinking",
  agenda: "Today's agenda",
  clash: "Time conflict",
  statusWarn: "Warning",
  statusCrit: "Critical",
  stepError: "Error",
  breadcrumb: "You are here",
  quickActions: "Quick actions",
  released: "Freed",
  live: "Live",
  stopped: "Stopped",
  mainNavigation: "Main navigation",
  skipToContent: "Skip to content",
  legend: "Legend",
  menu: "Menu",
  hourlyForecast: "Hourly forecast",
  route: "Route",
  traffic: "Traffic",
  trafficFree: "Free",
  trafficSlow: "Slow",
  trafficJam: "Congested",
  trafficStop: "Stopped",
  loading: "Loading…",
  emptyTitle: "Nothing here yet",
  errorTitle: "Couldn't load",
  retry: "Try again",
  notifications: "Notifications",
  duel: "Matchup",
  commandPalette: "Command palette",
  path: "Path",
  cast: "Cast",
  stop: "Stop",
  play: "Play",
  pause: "Pause",
  resume: "Resume",
  mute: "Mute",
  unmute: "Unmute",
  volume: "Volume",
  seek: "Seek",
  shuffle: "Shuffle",
  repeat: "Repeat",
  repeatAll: "Repeat all",
  repeatOne: "Repeat one",
  captions: "Captions",
  lyrics: "Lyrics",
  earlier: "Earlier",
  later: "Later",
  reset: "Reset",
  flip: "Flip",
  known: "Got it",
  learning: "Still learning",
  dayStreak: (n) => `${n} day${n === 1 ? "" : "s"}`,
  level: "Level",
  speed: "Speed",
  timer: "Timer",
  call: "Call",
  joinedCall: "Joined the call",
  confirm: "Confirm",
  cancel: "Cancel",
  activeFilters: "Active filters",
  suggestions: "Suggestions",
  clearSearch: "Clear search",
  openVideo: (n) => `Open video with ${n}`,
  declineCall: (n) => `Decline call from ${n}`,
  answerCall: (n) => `Answer ${n}`,
  removeFilter: (n) => `Remove filter ${n}`,
  leading: (m) => `leading · +${m}`,
  tie: "Tie",
  stepDone: " (done)",
  stepCurrent: " (current)",
  scanRunning: "Scanning…",
  scanStopping: "Stopping…",
  scanDone: "Done",
  scanCancelled: "Cancelled",
  scanItems: "Items",
  scanRate: "Per sec.",
  scanElapsed: "Time",
  scanAgain: "Scan again",
  wins: (n, m) => `${n} leads by ${m}`,
  page: (n) => `Page ${n}`,
  themeBrand: "Brand color",
  themeBase: "Base",
  themeDark: "Dark",
  themeLight: "Light",
  themeYours: "Your theme",
  themeCaption: "Dim text on the surface, for captions.",
  themeAction: "Action",
  themeSecondary: "Secondary",
  contrast: "Contrast",
  themeCss: "Theme CSS",
  pairText: "Text",
  pairTextDim: "Dim text",
  pairOnAccent: "On action",
  pairAccent: "Action on surface",
  pairFocus: "Focus",
  fail: "fail",
  pixTitle: "Pay with Pix",
  pixTo: "To",
  pixKey: "Key",
  moveUp: "Move up",
  movedTo: (label, position, total) => `${label}: position ${position} of ${total}`,
  moveDown: "Move down",
  removeItem: "Remove",
  toggleSidebar: "Show or collapse the sidebar",
  sidebar: "Sidebar",
  drawerHandle: "Drag to resize",
  selectAll: "Select all rows on this page",
  selectRow: (name) => `Select ${name}`,
  statusOnline: "online",
  statusAway: "away",
  statusBusy: "busy",
  statusOffline: "offline",
  moreAvatars: (n) => (n === 1 ? "1 more person" : `${n} more people`),
  dismiss: "Dismiss",
  columns: "Columns",
  rowsPerPage: "Per page",
  rowsSelected: (n) => (n === 1 ? "1 selected" : `${n} selected`),
  showingRange: (from, to, total) => (total ? `${from}–${to} of ${total}` : "No results"),
  filter: "Filter…",
  all: "All",
  clearSelection: "Clear selection",
  presenceIdle: "Ready",
  presenceListening: "Listening",
  presenceThinking: "Thinking",
  presenceSpeaking: "Speaking",
  presenceConfirming: "Confirming",
  presenceError: "Error",
  presenceOffline: "Offline",
  presenceMuted: "Microphone off",
  saveDirty: "Unsaved",
  saveSaving: "Saving.",
  saveSaved: "Saved",
  saveError: "Couldn't save",
  itemsCount: (count) => `${count} items`,
  themeColors: "Colors",
  commandPlaceholder: "What do you want to do?",
  commandEmpty: "No command found.",
  commandNavigate: "navigate",
  commandRun: "run",
  required: "required",
  category: "Category",
  radarMinAxes: "The radar needs at least three axes.",
  sourcesCount: (n) => `${n} sources`,
  viewImage: (position, total, alt) => `View image ${position} of ${total}${alt ? `: ${alt}` : ""}`,
  video: {
    region: "Video controls",
    fullscreen: "Full screen",
    exitFullscreen: "Exit full screen",
    pictureInPicture: "Picture-in-picture",
    captionsOff: "Off",
    skipBack: (s) => `Back ${s} seconds`,
    skipForward: (s) => `Forward ${s} seconds`,
  },
  emojiNames: [
    "smile",
    "laughing",
    "happy",
    "in love",
    "thinking",
    "sad",
    "surprised",
    "sunglasses",
    "thumbs up",
    "thumbs down",
    "clapping",
    "thank you",
    "strength",
    "heart",
    "fire",
    "party",
    "done",
    "error",
    "warning",
    "star",
    "rocket",
    "idea",
    "pinned",
    "clock",
    "money",
    "package",
    "cart",
    "coffee",
    "pizza",
    "cake",
  ],
  graphEmpty: "Nothing to draw yet.",
  previousImage: "Previous image",
  nextImage: "Next image",
  toggleOn: "On",
  toggleOff: "Off",
  today: "today",
  wordWheelLabel: "Word wheel",
  wordWheelEmpty: "No items",
  wordWheelPosition: (p, n) => `#${p} of ${n}`,
  selectedItems: "Selected",
  emptyTray: "Nothing selected yet",
  confirmItems: (n) => `Confirm ${n} ${n === 1 ? "item" : "items"}`,
  themeRadius: "Radius",
  themeHeadingFont: "Heading font",
  themeApply: "Apply to page",
  themeReset: "Reset",
  themePreview: "Live preview",
  colorAccent: "Action",
  colorFocus: "Focus",
  colorProgress: "Progress",
  colorHighlight: "Highlight",
  colorBg: "Background",
  colorSurface: "Surface",
  colorText: "Text",
  colorOnAccent: "Text on action",
  minutesLeft: (n) => (n === 1 ? "1 minute left" : `${n} minutes left`),
  ratingValue: (value, max) => `${value} of ${max}`,
  backTo: (name) => `back to ${name}`,
  back: "Back",
  openItem: "open",
  carouselHint: "Use the arrow keys to scroll",
  mainNav: "Main",
  lensLabel: "Magnifier. Drag or use the arrow keys to move; + and − change the zoom.",
  lensZoom: (zoom) => `Zoom ${zoom}x`,
  moreActionsFor: (name) => `More actions for ${name}`,
  cardSave: "Save",
  cardSkip: "Skip",
  undo: "Undo",
  cardSaved: (name) => `Saved: ${name}`,
  cardSkipped: (name) => `Skipped: ${name}`,
  cardRestored: (name) => `Restored: ${name}`,
  cardsDone: "You have seen every card.",
  cardsHint: "Use the buttons, or the left and right arrow keys while the card has focus.",
  renderError: "This part failed to load.",
  windowMinimize: "Minimize",
  windowMaximize: "Maximize",
  windowRestore: "Restore",
  windowClose: "Close window",
  dropHere: "Drop files here",
  facetSearch: (title) => `Search ${title.toLowerCase()}`,
  moreRoom: "More room",
  lessRoom: "Less room",
  optional: "Optional",
  removeTagValue: (tag) => `Remove ${tag}`,
  tagAdded: (tag) => `${tag} added`,
  tagRemoved: (tag) => `${tag} removed`,
  tagDuplicate: (tag) => `${tag} is already on the list`,
  tagMaxReached: (max) => `At most ${max} ${max === 1 ? "value" : "values"}`,
  addTag: "Add…",
  addMore: "Add more…",
  tagsLabel: "Values",
  copyCode: "Copy code",
  color: "Color",
  saturationBrightness: (s, b) => `Saturation ${s}%, brightness ${b}%`,
  hueValue: (h) => `${h} degrees`,
  hueLabel: "Hue",
  opacityLabel: "Opacity",
  opacityValue: (n) => `Opacity ${n}%`,
  hexLabel: "Color as hexadecimal",
  argumentsLabel: "Arguments",
  resultLabel: "Result",
  toolRunning: (name) => `${name} running`,
  toolFinished: (name) => `${name} finished`,
  toolFailed: (name) => `${name} failed`,
  failedShort: "Failed",
  toolWaiting: "Waiting for the result…",
  usingTools: "Using tools…",
  usedTools: (n) => (n === 1 ? "Used 1 tool" : `Used ${n} tools`),
  copyArguments: "Copy arguments",
  copyResult: "Copy result",
  showAll: "Show all",
  showLess: "Show less",
  messageActions: "Message actions",
  regenerate: "Regenerate",
  readAloud: "Read aloud",
  stopReading: "Stop reading",
  readingAloud: "Reading aloud…",
  previousVersion: "Previous version",
  nextVersion: "Next version",
  versionOf: (current, total) => `Version ${current} of ${total}`,
  feedbackGood: "Good answer",
  feedbackBad: "Bad answer",
  feedbackReasons: ["Not accurate", "Too long", "Didn't follow the request", "Other"],
  feedbackOther: "Other",
  feedbackPlaceholder: "Tell us what went wrong",
  send: "Send",
  feedbackThanks: "Thanks for your feedback",
  whatsChanged: "What's changed",
  commentTitle: "Comment",
  replyPlaceholder: "Reply…",
  decisionsTitle: (n) => (n === 1 ? "1 decision" : `${n} decisions`),
  decisionsEmpty: "Nothing to decide",
  decisionAnswered: (title) => `Decided: ${title}`,
  edit: "Edit",
  editField: (label) => `Edit ${label}`,
  requiredField: (label) => `Enter a value for ${label}.`,
  editFailed: "Couldn't save. Try again.",
  save: "Save",
  discard: "Discard",
  sentTo: (email) => `Sent to ${email}`,
  discardedDraft: "Draft discarded",
  writtenBy: (agent) => `Written by ${agent}`,
  removeAttachment: (name) => `Remove ${name}`,
  attachAgain: "Attach again",
  toLabel: "To",
  filtersTitle: "Filters",
  clearAll: "Clear all",
  filtersApplied: (n) => (n === 1 ? "1 filter applied" : `${n} filters applied`),
  filterHints: "Arrow keys move · Enter selects",
  profileProgress: "Profile progress",
  continueSetup: "Continue",
  trackerTitle: "Getting started",
  progressOf: (done, total) => `${done} of ${total}`,
  like: "Like",
  commentsLabel: "Comments",
  repost: "Repost",
  shareAction: "Share",
  smartTitle: "Smart recommendation",
  recommended: "Recommended",
  otherOptions: "Other options",
  accept: "Accept",
  acceptedOption: (label) => `Accepted: ${label}`,
  signalWord: (n) =>
    ["No signal", "Weak signal", "Moderate signal", "Strong signal"][Math.min(3, Math.max(0, n))] ?? "No signal",
  thoughtFor: (s) => `Thought for ${s}s`,
  thinkingPhases: ["Thinking", "Searching the web", "Reading sources", "Writing response"],
  tipsTitle: "Tips",
  done: "Done",
  tipsCount: (done, total) => `${done} of ${total} tips done`,
  logosLabel: "Logos of companies using the product",
  testimonialsLabel: "What customers say",
  ratedOutOf: (n) => `Rated ${n} out of 5`,
  verifiedCustomer: "Verified customer",
  noTestimonials: "No testimonials yet.",
  holdHint: "Hold to confirm",
  holdAgain: "Click again to confirm",
  pauseMotion: "Pause motion",
  compareSlider: "Divider position between before and after",
  attachFile: "Attach file",
  sendMessage: "Send message",
  stopResponse: "Stop response",
  signatureEmpty: "empty",
  signatureFilled: "signed",
  signatureTyped: "Or type your name",
  showPassword: "Show password",
  passwordStrength: (level) =>
    ["Type a password", "Weak password", "Fair password", "Good password", "Strong password"][level] ?? "",
  ruleLength: "8 characters or more",
  ruleCase: "Upper and lower case letters",
  ruleNumber: "One number",
  ruleSymbol: "One symbol",
  ruleMet: "met",
  ruleMissing: "missing",
  dateParts: { day: "Day", month: "Month", year: "Year" },
  globeHint: "Drag or use the arrow keys to rotate",
  timeUnits: { days: "days", hours: "hours", minutes: "min", seconds: "sec" },
  formats: { bold: "Bold", italic: "Italic", heading: "Heading", list: "List", link: "Link", code: "Code" },
  preview: "Preview",
  moveTo: "Move to",
  cropHint: "Crop area: drag or use the arrow keys to move the image",
  cropAction: "Crop",
  zoom: "Zoom",
  ohlc: { period: "Period", open: "Open", high: "High", low: "Low", close: "Close", up: "Up", down: "Down" },
  flow: { from: "From", to: "To", value: "Value" },
  schedule: { task: "Task", dates: "Dates" },
  uptime: { ok: "Operational", degraded: "Degraded", down: "Down", nodata: "No data" },
  erase: "Delete",
  onThisPage: "On this page",
  flipCard: "Flip card",
  ofPrevious: (p) => `${p} of previous step`,
  approval: {
    allow: "Allow",
    always: "Always allow",
    deny: "Deny",
    result: { allow: "Allowed", always: "Always allowed", deny: "Denied" },
  },
  artifact: { tabs: "Artifact tabs", download: "Download", version: "Version", noCode: "No code to show" },
  diff: {
    label: "Differences",
    additions: (n) => (n === 1 ? "1 addition" : `${n} additions`),
    deletions: (n) => (n === 1 ? "1 deletion" : `${n} deletions`),
    files: (n) => (n === 1 ? "1 changed file" : `${n} changed files`),
    empty: "No differences to show",
    binary: "Binary file changed",
  },
  errorSummary: { title: (n) => (n === 1 ? "There is 1 field with an error" : `There are ${n} fields with an error`) },
  tokensUsed: (u, l, p) => `${u} of ${l} tokens (${p})`,
  sourceNumber: (n) => `Source ${n}`,
  queued: (n) => `Queued: ${n}`,
  selectedCount: (n) => `${n} selected`,
  scrollToLatest: "Jump to latest",
  planStatus: { pending: "pending", running: "in progress", done: "done", error: "failed" },
  moreOptions: "More options",
  pending: "pending",
  streakDays: (n) => (n === 1 ? "1 day streak" : `${n} day streak`),
  search: "Search",
  eventCount: (n) => (n === 0 ? "Nothing scheduled" : n === 1 ? "1 event" : `${n} events`),
};

export const es: SonidoMessages = {
  close: "Cerrar",
  resizePanels: "Redimensionar paneles",
  rangeStart: "Inicio",
  rangeEnd: "Fin",
  clear: "Borrar",
  increment: "Aumentar",
  decrement: "Disminuir",
  previousMonth: "Mes anterior",
  nextMonth: "Mes siguiente",
  chooseDate: "Elegir fecha",
  chooseRange: "Elegir período",
  lastDays: (n) => `Últimos ${n} días`,
  noResults: "Sin resultados",
  dropFiles: "Arrastra archivos aquí",
  browseFiles: "o haz clic para elegir",
  removeFile: (n) => `Quitar ${n}`,
  fileTooLarge: (n, m) => `${n} supera ${m}`,
  fileTypeNotAllowed: (n) => `${n}: tipo de archivo no aceptado`,
  copy: "Copiar",
  copied: "Copiado",
  copyFailed: "No se pudo copiar",
  updatedNow: "Actualizado ahora",
  invalid: (w) => `${w} no válido`,
  pagination: "Paginación",
  previousPage: "Página anterior",
  nextPage: "Página siguiente",
  previous: "Anterior",
  next: "Siguiente",
  thinking: "Pensando",
  agenda: "Agenda de hoy",
  clash: "Conflicto de horario",
  statusWarn: "Atención",
  statusCrit: "Crítico",
  stepError: "Error",
  breadcrumb: "Estás en",
  quickActions: "Acciones rápidas",
  released: "Liberado",
  live: "En vivo",
  stopped: "Detenido",
  mainNavigation: "Navegación principal",
  skipToContent: "Saltar al contenido",
  legend: "Leyenda",
  menu: "Menú",
  hourlyForecast: "Pronóstico por hora",
  route: "Trayecto",
  traffic: "Tráfico",
  trafficFree: "Fluido",
  trafficSlow: "Lento",
  trafficJam: "Congestionado",
  trafficStop: "Detenido",
  loading: "Cargando…",
  emptyTitle: "Nada por aquí todavía",
  errorTitle: "No se pudo cargar",
  retry: "Reintentar",
  notifications: "Notificaciones",
  duel: "Duelo",
  commandPalette: "Paleta de comandos",
  path: "Ruta",
  cast: "Transmitir",
  stop: "Detener",
  play: "Reproducir",
  pause: "Pausar",
  resume: "Continuar",
  mute: "Silenciar",
  unmute: "Activar sonido",
  volume: "Volumen",
  seek: "Posición",
  shuffle: "Aleatorio",
  repeat: "Repetir",
  repeatAll: "Repetir todo",
  repeatOne: "Repetir una",
  captions: "Subtítulos",
  lyrics: "Letra",
  earlier: "Antes",
  later: "Después",
  reset: "Restablecer",
  flip: "Girar",
  known: "Lo sé",
  learning: "Aún no",
  dayStreak: (n) => `${n} día${n === 1 ? "" : "s"}`,
  level: "Nivel",
  speed: "Velocidad",
  timer: "Temporizador",
  call: "Llamada",
  joinedCall: "Se unió a la llamada",
  confirm: "Confirmar",
  cancel: "Cancelar",
  activeFilters: "Filtros activos",
  suggestions: "Sugerencias",
  clearSearch: "Borrar búsqueda",
  openVideo: (n) => `Abrir video de ${n}`,
  declineCall: (n) => `Rechazar llamada de ${n}`,
  answerCall: (n) => `Contestar a ${n}`,
  removeFilter: (n) => `Quitar filtro ${n}`,
  leading: (m) => `ganando · +${m}`,
  tie: "Empate",
  stepDone: " (completado)",
  stepCurrent: " (actual)",
  scanRunning: "Analizando…",
  scanStopping: "Deteniendo…",
  scanDone: "Completado",
  scanCancelled: "Cancelado",
  scanItems: "Elementos",
  scanRate: "Por seg.",
  scanElapsed: "Tiempo",
  scanAgain: "Analizar de nuevo",
  wins: (n, m) => `${n} gana por ${m}`,
  page: (n) => `Página ${n}`,
  themeBrand: "Color de marca",
  themeBase: "Base",
  themeDark: "Oscuro",
  themeLight: "Claro",
  themeYours: "Tu tema",
  themeCaption: "Texto tenue sobre la superficie, para leyendas.",
  themeAction: "Acción",
  themeSecondary: "Secundario",
  contrast: "Contraste",
  themeCss: "CSS del tema",
  pairText: "Texto",
  pairTextDim: "Texto tenue",
  pairOnAccent: "Sobre la acción",
  pairAccent: "Acción sobre el fondo",
  pairFocus: "Foco",
  fail: "falla",
  pixTitle: "Paga con Pix",
  pixTo: "Para",
  pixKey: "Clave",
  moveUp: "Mover arriba",
  movedTo: (label, position, total) => `${label}: posición ${position} de ${total}`,
  moveDown: "Mover abajo",
  removeItem: "Quitar",
  toggleSidebar: "Mostrar u ocultar la barra lateral",
  sidebar: "Barra lateral",
  drawerHandle: "Arrastra para cambiar el tamaño",
  selectAll: "Seleccionar todas las filas de la página",
  selectRow: (name) => `Seleccionar ${name}`,
  statusOnline: "en línea",
  statusAway: "ausente",
  statusBusy: "ocupado",
  statusOffline: "desconectado",
  moreAvatars: (n) => (n === 1 ? "1 persona más" : `${n} personas más`),
  dismiss: "Cerrar",
  columns: "Columnas",
  rowsPerPage: "Por página",
  rowsSelected: (n) => (n === 1 ? "1 seleccionada" : `${n} seleccionadas`),
  showingRange: (from, to, total) => (total ? `${from}–${to} de ${total}` : "Sin resultados"),
  filter: "Filtrar…",
  all: "Todos",
  clearSelection: "Limpiar selección",
  presenceIdle: "Lista",
  presenceListening: "Escuchando",
  presenceThinking: "Pensando",
  presenceSpeaking: "Hablando",
  presenceConfirming: "Confirmando",
  presenceError: "Error",
  presenceOffline: "Sin conexión",
  presenceMuted: "Micrófono apagado",
  saveDirty: "Sin guardar",
  saveSaving: "Guardando.",
  saveSaved: "Guardado",
  saveError: "Error al guardar",
  itemsCount: (count) => `${count} elementos`,
  themeColors: "Colores",
  commandPlaceholder: "¿Qué quieres hacer?",
  commandEmpty: "No se encontró ningún comando.",
  commandNavigate: "navegar",
  commandRun: "ejecutar",
  required: "obligatorio",
  category: "Categoría",
  radarMinAxes: "El radar necesita al menos tres ejes.",
  sourcesCount: (n) => `${n} fuentes`,
  viewImage: (position, total, alt) => `Ver imagen ${position} de ${total}${alt ? `: ${alt}` : ""}`,
  video: {
    region: "Controles del vídeo",
    fullscreen: "Pantalla completa",
    exitFullscreen: "Salir de pantalla completa",
    pictureInPicture: "Picture-in-picture",
    captionsOff: "Desactivados",
    skipBack: (s) => `Retroceder ${s} segundos`,
    skipForward: (s) => `Avanzar ${s} segundos`,
  },
  emojiNames: [
    "sonrisa",
    "riendo",
    "feliz",
    "enamorado",
    "pensando",
    "triste",
    "sorprendido",
    "gafas de sol",
    "me gusta",
    "no me gusta",
    "aplausos",
    "gracias",
    "fuerza",
    "corazón",
    "fuego",
    "fiesta",
    "hecho",
    "error",
    "atención",
    "estrella",
    "cohete",
    "idea",
    "fijado",
    "reloj",
    "dinero",
    "paquete",
    "carrito",
    "café",
    "pizza",
    "pastel",
  ],
  graphEmpty: "Aún no hay nada que dibujar.",
  previousImage: "Imagen anterior",
  nextImage: "Imagen siguiente",
  toggleOn: "Activo",
  toggleOff: "Inactivo",
  today: "hoy",
  wordWheelLabel: "Rueda de palabras",
  wordWheelEmpty: "Sin elementos",
  wordWheelPosition: (p, n) => `#${p} de ${n}`,
  selectedItems: "Seleccionados",
  emptyTray: "Aún no hay nada marcado",
  confirmItems: (n) => `Confirmar ${n} ${n === 1 ? "elemento" : "elementos"}`,
  themeRadius: "Radio",
  themeHeadingFont: "Fuente de títulos",
  themeApply: "Aplicar a la página",
  themeReset: "Restablecer",
  themePreview: "Vista previa",
  colorAccent: "Acción",
  colorFocus: "Foco",
  colorProgress: "Progreso",
  colorHighlight: "Destacado",
  colorBg: "Fondo",
  colorSurface: "Superficie",
  colorText: "Texto",
  colorOnAccent: "Texto sobre acción",
  minutesLeft: (n) => (n === 1 ? "queda 1 minuto" : `quedan ${n} minutos`),
  ratingValue: (value, max) => `${value} de ${max}`,
  backTo: (name) => `volver a ${name}`,
  back: "Volver",
  openItem: "abrir",
  carouselHint: "Usa las flechas para navegar",
  mainNav: "Principal",
  lensLabel: "Lupa. Arrastra o usa las flechas para moverla; + y − cambian el zoom.",
  lensZoom: (zoom) => `Zoom ${zoom}x`,
  moreActionsFor: (name) => `Más acciones para ${name}`,
  cardSave: "Guardar",
  cardSkip: "Omitir",
  undo: "Deshacer",
  cardSaved: (name) => `Guardado: ${name}`,
  cardSkipped: (name) => `Omitido: ${name}`,
  cardRestored: (name) => `Recuperado: ${name}`,
  cardsDone: "Ya viste todas las tarjetas.",
  cardsHint: "Usa los botones, o las flechas izquierda y derecha con la tarjeta enfocada.",
  renderError: "Esta parte no cargó.",
  windowMinimize: "Minimizar",
  windowMaximize: "Maximizar",
  windowRestore: "Restaurar",
  windowClose: "Cerrar ventana",
  dropHere: "Suelta los archivos aquí",
  facetSearch: (title) => `Buscar en ${title.toLowerCase()}`,
  moreRoom: "Más espacio",
  lessRoom: "Menos espacio",
  optional: "Opcional",
  removeTagValue: (tag) => `Quitar ${tag}`,
  tagAdded: (tag) => `${tag} agregado`,
  tagRemoved: (tag) => `${tag} quitado`,
  tagDuplicate: (tag) => `${tag} ya está en la lista`,
  tagMaxReached: (max) => `Como máximo ${max} ${max === 1 ? "valor" : "valores"}`,
  addTag: "Agregar…",
  addMore: "Agregar más…",
  tagsLabel: "Valores",
  copyCode: "Copiar código",
  color: "Color",
  saturationBrightness: (s, b) => `Saturación ${s}%, brillo ${b}%`,
  hueValue: (h) => `${h} grados`,
  hueLabel: "Matiz",
  opacityLabel: "Opacidad",
  opacityValue: (n) => `Opacidad ${n}%`,
  hexLabel: "Color en hexadecimal",
  argumentsLabel: "Argumentos",
  resultLabel: "Resultado",
  toolRunning: (name) => `${name} en ejecución`,
  toolFinished: (name) => `${name} terminado`,
  toolFailed: (name) => `${name} falló`,
  failedShort: "Falló",
  toolWaiting: "Esperando el resultado…",
  usingTools: "Usando herramientas…",
  usedTools: (n) => (n === 1 ? "Usó 1 herramienta" : `Usó ${n} herramientas`),
  copyArguments: "Copiar argumentos",
  copyResult: "Copiar resultado",
  showAll: "Mostrar todo",
  showLess: "Mostrar menos",
  messageActions: "Acciones del mensaje",
  regenerate: "Generar de nuevo",
  readAloud: "Leer en voz alta",
  stopReading: "Detener lectura",
  readingAloud: "Leyendo en voz alta…",
  previousVersion: "Versión anterior",
  nextVersion: "Versión siguiente",
  versionOf: (current, total) => `Versión ${current} de ${total}`,
  feedbackGood: "Buena respuesta",
  feedbackBad: "Mala respuesta",
  feedbackReasons: ["No fue preciso", "Muy largo", "No siguió lo pedido", "Otro"],
  feedbackOther: "Otro",
  feedbackPlaceholder: "Cuéntanos qué salió mal",
  send: "Enviar",
  feedbackThanks: "Gracias por tu comentario",
  whatsChanged: "Qué cambió",
  commentTitle: "Comentario",
  replyPlaceholder: "Responder…",
  decisionsTitle: (n) => (n === 1 ? "1 decisión" : `${n} decisiones`),
  decisionsEmpty: "Nada que decidir",
  decisionAnswered: (title) => `Decidido: ${title}`,
  edit: "Editar",
  editField: (label) => `Editar ${label}`,
  requiredField: (label) => `Ingresa un valor para ${label}.`,
  editFailed: "No se pudo guardar. Inténtalo de nuevo.",
  save: "Guardar",
  discard: "Descartar",
  sentTo: (email) => `Enviado a ${email}`,
  discardedDraft: "Borrador descartado",
  writtenBy: (agent) => `Escrito por ${agent}`,
  removeAttachment: (name) => `Quitar ${name}`,
  attachAgain: "Adjuntar de nuevo",
  toLabel: "Para",
  filtersTitle: "Filtros",
  clearAll: "Borrar todo",
  filtersApplied: (n) => (n === 1 ? "1 filtro aplicado" : `${n} filtros aplicados`),
  filterHints: "Las flechas navegan · Enter selecciona",
  profileProgress: "Progreso del perfil",
  continueSetup: "Continuar",
  trackerTitle: "Primeros pasos",
  progressOf: (done, total) => `${done} de ${total}`,
  like: "Me gusta",
  commentsLabel: "Comentarios",
  repost: "Repostear",
  shareAction: "Compartir",
  smartTitle: "Recomendación inteligente",
  recommended: "Recomendado",
  otherOptions: "Otras opciones",
  accept: "Aceptar",
  acceptedOption: (label) => `Aceptado: ${label}`,
  signalWord: (n) =>
    ["Sin señal", "Señal débil", "Señal moderada", "Señal fuerte"][Math.min(3, Math.max(0, n))] ?? "Sin señal",
  thoughtFor: (s) => `Pensó durante ${s}s`,
  thinkingPhases: ["Pensando", "Buscando en la web", "Leyendo las fuentes", "Escribiendo la respuesta"],
  tipsTitle: "Consejos",
  done: "Hecho",
  tipsCount: (done, total) => `${done} de ${total} consejos hechos`,
  logosLabel: "Logos de empresas que usan el producto",
  testimonialsLabel: "Lo que dicen los clientes",
  ratedOutOf: (n) => `Valorado con ${n} de 5`,
  verifiedCustomer: "Cliente verificado",
  noTestimonials: "Aún no hay testimonios.",
  holdHint: "Mantén pulsado para confirmar",
  holdAgain: "Haz clic otra vez para confirmar",
  pauseMotion: "Pausar movimiento",
  compareSlider: "Posición del divisor entre antes y después",
  attachFile: "Adjuntar archivo",
  sendMessage: "Enviar mensaje",
  stopResponse: "Detener respuesta",
  signatureEmpty: "vacía",
  signatureFilled: "firmada",
  signatureTyped: "O escribe tu nombre",
  showPassword: "Mostrar contraseña",
  passwordStrength: (level) =>
    ["Escribe una contraseña", "Contraseña débil", "Contraseña regular", "Contraseña buena", "Contraseña fuerte"][
      level
    ] ?? "",
  ruleLength: "8 caracteres o más",
  ruleCase: "Mayúsculas y minúsculas",
  ruleNumber: "Un número",
  ruleSymbol: "Un símbolo",
  ruleMet: "cumplido",
  ruleMissing: "falta",
  dateParts: { day: "Día", month: "Mes", year: "Año" },
  globeHint: "Arrastra o usa las flechas para girar",
  timeUnits: { days: "días", hours: "horas", minutes: "min", seconds: "seg" },
  formats: { bold: "Negrita", italic: "Cursiva", heading: "Título", list: "Lista", link: "Enlace", code: "Código" },
  preview: "Vista previa",
  moveTo: "Mover a",
  cropHint: "Área de recorte: arrastra o usa las flechas para mover la imagen",
  cropAction: "Recortar",
  zoom: "Zoom",
  ohlc: {
    period: "Período",
    open: "Apertura",
    high: "Máximo",
    low: "Mínimo",
    close: "Cierre",
    up: "Alza",
    down: "Baja",
  },
  flow: { from: "De", to: "A", value: "Valor" },
  schedule: { task: "Tarea", dates: "Período" },
  uptime: { ok: "Operativo", degraded: "Inestable", down: "Caído", nodata: "Sin datos" },
  erase: "Borrar",
  onThisPage: "En esta página",
  flipCard: "Voltear tarjeta",
  ofPrevious: (p) => `${p} del paso anterior`,
  approval: {
    allow: "Permitir",
    always: "Permitir siempre",
    deny: "Denegar",
    result: { allow: "Permitido", always: "Siempre permitido", deny: "Denegado" },
  },
  artifact: {
    tabs: "Pestañas del artefacto",
    download: "Descargar",
    version: "Versión",
    noCode: "Sin código para mostrar",
  },
  diff: {
    label: "Diferencias",
    additions: (n) => (n === 1 ? "1 adición" : `${n} adiciones`),
    deletions: (n) => (n === 1 ? "1 eliminación" : `${n} eliminaciones`),
    files: (n) => (n === 1 ? "1 archivo modificado" : `${n} archivos modificados`),
    empty: "Sin diferencias para mostrar",
    binary: "Archivo binario modificado",
  },
  errorSummary: { title: (n) => (n === 1 ? "Hay 1 campo con error" : `Hay ${n} campos con error`) },
  tokensUsed: (u, l, p) => `${u} de ${l} tokens (${p})`,
  sourceNumber: (n) => `Fuente ${n}`,
  queued: (n) => `En cola: ${n}`,
  selectedCount: (n) => (n === 1 ? "1 seleccionado" : `${n} seleccionados`),
  scrollToLatest: "Ir al final",
  planStatus: { pending: "pendiente", running: "en curso", done: "hecha", error: "falló" },
  moreOptions: "Más opciones",
  pending: "pendiente",
  streakDays: (n) => (n === 1 ? "1 día seguido" : `${n} días seguidos`),
  search: "Buscar",
  eventCount: (n) => (n === 0 ? "Nada programado" : n === 1 ? "1 evento" : `${n} eventos`),
};
