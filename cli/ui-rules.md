# Regras de UI do Sonido

Regras curtas para quem gera telas com o Sonido (pessoas e agentes). O `sonido lint` e a ferramenta MCP `review_ui` conferem as que dá para checar no código.

## 1. Layout sem buracos

- Monte a página com `Container` (largura máxima), `Section` (título, descrição, uma ação e ritmo vertical), `Stack` (empilhar ou alinhar) e `Grid` (colunas responsivas). Não escreva `display: flex` com `gap` em px.
- Espaço só da escala: `gap="xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"` (4, 8, 12, 16, 24, 40, 64px). No CSS, `var(--sn-space-*)`.
- Nada de largura fixa maior que a tela do celular: use `Grid min="240px"`, `max-width` ou `minmax(0, 1fr)`. A tela não pode rolar para o lado de 320px a telas largas. Grid sem colunas declaradas cria coluna `auto`, que cresce com o conteúdo: declare `grid-template-columns: minmax(0, 1fr)`.
- Agrupe com espaço, divisória de 1px ou superfície tingida. Não coloque `Card` dentro de `Card`.

```tsx
// Errado
<div style={{ display: "flex", gap: 14, padding: 20 }}>…</div>

// Certo
<Stack direction="row" gap="md">…</Stack>
```

## 2. Comece pela tela certa

- Comece pelos blocos prontos (`sonido add dashboard`, `login`, `checkout-pix`, `settings`) ou pela ferramenta MCP `get_block`, e adapte. Não monte uma tela do zero se um bloco serve.
- Painel, ferramenta, documentação e lista abrem direto no conteúdo. Hero só em página de marca, produto ou evento.
- Uma ação primária por seção. Escolha de modo, tamanho ou filtro usa `Tabs`, `SubTabs`, `RadioGroup`, `Switch` ou `Select`, não uma fileira de botões.

## 3. Tipografia

- Texto do corpo em 3 tamanhos: `Text size="xs"` (13px, mínimo), `sm` (15px, padrão) e `lg` (18px). Títulos usam `--sn-text-xl` e `--sn-text-display`.
- Hierarquia vem do peso e da cor (`weight="strong"`, `tone="dim"`), não de tamanhos novos.
- Nada abaixo de 13px. Rótulos e cabeçalhos de tabela em frase normal, nunca em CAIXA ALTA espaçada.
- Números que mudam (preço, tempo, contagem) com `Text numeric` (algarismos de largura fixa), sem trocar de fonte.
- Texto corrido com no máximo 65 caracteres por linha (`--sn-measure`).

## 4. Sem enfeite

- Seção começa direto no título: sem sobrelinha, selo ou categoria acima do título (`PageHeader pills` fica ao lado).
- `Badge` só para estado real (pago, ao vivo, erro) ou contagem. Não como etiqueta decorativa.
- Sem numeração decorativa ("01", "02") fora de uma sequência real (`Stepper`), sem bolinha "LIVE" falsa e sem texto girado na borda.

## 5. Estados obrigatórios

- Toda região que depende de dados mostra carregando, erro e vazio. Use `DataState`, ou as props `loading`, `error` e `onRetry` de `DataTable`, `VirtualList` e dos gráficos.
- Botão que envia usa `loading` e fica desabilitado enquanto espera. Campo com erro usa `error` no `TextField`.
- Estado vazio diz o que fazer e oferece a ação (`EmptyState action`).

## 6. Acessibilidade

- Alvos de toque com pelo menos 24px (o Sonido usa 40px com mouse e 44px no toque).
- `<button type="button">`, foco visível, nada interativo dentro de interativo, `alt` em imagens.
- Contraste AA nos 10 temas: use as cores `--sn-color-*`, nunca hex no componente.

## 7. Movimento

- Interações em 140 a 240ms (`--sn-dur-fast`, `--sn-dur`, `--sn-dur-slow`) com `--sn-ease`. Dados que se movem usam `--sn-dur-data`.
- Anime `transform` e `opacity`. Nunca `transition: all`.
- Microanimação confirma uma ação (pressionar, marcar, copiar, abrir). Uma por gesto, sem laço e sem atrasar o clique.
- Tudo zera com `prefers-reduced-motion`; os tokens de duração já fazem isso.

## 8. Texto

- Diga o que a coisa faz e como ajuda. Corte "incrível", "perfeito", "revolucionário" e frases de manifesto.
- Sem travessão (—) no texto gerado; use ponto, vírgula ou dois-pontos.
- Botões dizem a ação: "Salvar perfil", não "OK".

## Antes de entregar

1. `npx @juninmd/sonido lint src` sem erros.
2. Abra a tela em 320px, 390px, 768px, 1024px e 1280px e arraste a borda da janela: sem rolagem lateral, sem texto cortado, sem buraco grande sem motivo.
3. Troque o tema para `light` e confira contraste e superfícies.
4. Navegue só com o teclado: ordem lógica e foco visível.
