# {{title}}

App React criado com `npx @juninmd/sonido create`: Vite, TypeScript e o design system Sonido.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # confere os tipos e gera dist/
npm run lint:ui   # regras de UI do Sonido (espaço, tipo, alvos, larguras)
```

## Estrutura

- `src/App.tsx`: rotas e links da barra lateral. Uma tela nova é uma linha em `ROUTES` e outra em `LINKS`.
- `src/router.tsx`: roteador mínimo (History API). Troque pelo React Router quando precisar.
- `src/blocks/`: telas prontas do Sonido, copiadas para cá. O código é seu: edite à vontade.
- `src/sonido.tsx`: tema e idioma. `npx @juninmd/sonido add <nome>` traz mais telas e componentes.

## Responsivo

A casca (`AppShell`) se ajusta sozinha ao tamanho da janela:

| Largura        | Navegação                            |
| -------------- | ------------------------------------ |
| até 860px      | gaveta, aberta pelo botão do topo    |
| 861px a 1199px | barra lateral só com ícones (Ctrl+B) |
| 1200px ou mais | barra lateral aberta                 |

Monte telas novas com `Container`, `Stack` e `Grid` do Sonido e colunas `minmax(0, 1fr)`: nada rola para o lado de 320px até telas largas.
