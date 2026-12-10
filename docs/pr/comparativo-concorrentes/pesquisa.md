# PR: comparativo com o top 10 do ecossistema

Documento em [`docs/comparativo-concorrentes.md`](../../comparativo-concorrentes.md), na esteira do comparativo anterior só contra o shadcn ([comparativo-shadcn.md](../../comparativo-shadcn.md)).

## Método (fontes primárias, medidas em 2026-12-10)

- Downloads da última semana e metadados: API pública do npm (`api.npmjs.org/downloads/point/last-week/<pacote>`), 18 pacotes candidatos ranqueados; o top 10 é o corte por downloads.
- Estrelas/forks/licença: API do GitHub (`/repos/<dono>/<repo>`).
- Tamanho: Bundlephobia (`bundlephobia.com/api/size`), gzip da entrada principal, sem tree-shaking de uso; contagem de dependências declaradas do pacote empacotado.
- Capacidades (matriz): documentação/README de cada projeto e o conhecimento consolidado das APIs públicas (temas, i18n, RTL, tabelas, formulários). Onde o número não é comparável entre projetos (contagem de componentes), a matriz usa capacidade, não contagem.

## Resultado em uma linha

Por downloads/semana: radix-ui 30,3 mi · shadcn (CLI) 18,9 mi · mui 16,1 mi · react-aria 9,2 mi · bootstrap 8,6 mi · antd 5,9 mi · mantine 4,3 mi · chakra 2,5 mi · react-bootstrap 1,8 mi · heroui 1,2 mi — Sonido: 17,2 mil. Por bundle gzip do pacote inteiro, o Sonido (125 kB, 0 deps) fica abaixo de MUI, Mantine, Chakra e AntD.

## Prints

Gráficos gerados dos dados medidos (mesma fonte das tabelas do documento):

- `graficos-390.png`, `graficos-768.png`, `graficos-1280.png`
