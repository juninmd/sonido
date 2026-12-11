# Cobertura por família

Levantamento do catálogo público de referência (listas por categoria e nomes de todas as peças) e o que o Sonido tem para cada família.

| Família               | No Sonido                                                                                                                                                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Botões                | Button, ButtonGroup, ConfirmButton, HoldButton, ProgressButton, SlideButton, SplitButton, LikeButton, Magnetic                                                                                                                      |
| Menus                 | DropdownMenu, ContextMenu, Menubar, RadialMenu, ActionMenu, CommandPalette                                                                                                                                                          |
| Navegação             | Sidebar, NavRail, NavigationMenu, FloatingHeader, BottomNav, Dock, Breadcrumb, Pagination, TableOfContents, SiteFooter                                                                                                              |
| Abas e etapas         | Tabs, SubTabs, SegmentedControl, Stepper, Tour                                                                                                                                                                                      |
| Texto animado         | TextReveal, TextRotate, ShimmerText, SplitFlap, CountUp, Odometer, WordWheel, AnnotatedText                                                                                                                                         |
| Fundos e efeitos      | ShaderBackground, AsciiField, GridBackground, AmbientBackdrop, Spotlight, BorderBeam, CursorTrail, ProgressiveBlur, BlackHole                                                                                                       |
| Vidro                 | Surface (com reflexo), LiquidGlass, tema glass, material dos cartões                                                                                                                                                                |
| Cartões               | Card, StatTile, TiltCard, FlipCard, CardStack, ScrollStack, StreakCard, PixCard, PosterCard, ActivityCard                                                                                                                           |
| Carrosséis e galerias | Carousel, CoverFlow, RingCarousel, ExpandGallery, Lightbox, Marquee, LogoMarquee, Compare                                                                                                                                           |
| Formulários           | Form, TextField, PasswordField, DateInput, DatePicker, TimePicker, WheelPicker, NumberInput, InputOTP, PinPad, Combobox, TagInput, ColorPicker, FileUpload, ImageCropper, SignaturePad, MarkdownEditor, EmojiPicker, Rating, Slider |
| Gráficos              | Area, Bar, GroupedBar, Stacked, Donut, Radar, Sunburst, Treemap, Heatmap, Sankey, Candlestick, Funnel, Gantt, ForceGraph, Sparkline, Gauge                                                                                          |
| Dados                 | DataTable, VirtualList, TreeView, JsonViewer, Kanban, Timeline, EventCalendar, ActivityCalendar, UptimeBar                                                                                                                          |
| Mapas e 3D            | Globe, RouteMap, Case3D                                                                                                                                                                                                             |
| Mídia                 | VideoPlayer, VideoControls, AudioClipPlayer, Captions, QrCode                                                                                                                                                                       |
| Assistente de IA      | PromptInput, Conversation, MessageActions, MessageQueue, ToolCallCard, ApprovalCard, TaskPlan, ContextMeter, Citation, SourceStack, Thinking, ThinkingLoader, PresenceOrb                                                           |
| Retorno e espera      | Toast, Alert, StatusBanner, Dialog, Drawer, Sheet, Popover, Tooltip, Skeleton, Spinner, Loader, EmptyState, Countdown, ActionBar                                                                                                    |
| Código                | CodeBlock, Terminal, CopyField                                                                                                                                                                                                      |

## Fora do escopo, e por quê

| Peça                                                                       | Motivo                                                               |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Leitor de PDF, editor de texto rico, construtor de e-mail ou de formulário | exigem bibliotecas pesadas; o Sonido não tem dependências de runtime |
| Selos de loja de aplicativos                                               | são marcas de terceiros                                              |
| Dendrograma e árvore genealógica                                           | TreeView e ForceGraph cobrem o uso comum                             |
| Variações visuais da mesma peça                                            | uma peça com tema e tom cobre; não há cópia de estilo por estilo     |
