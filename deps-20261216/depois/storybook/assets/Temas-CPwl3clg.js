import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{du as t,l as n,m as r,p as i,u as a}from"./iframe-1GLSowdk.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(n,{title:`Começar/Temas e tokens`}),`
`,(0,c.jsx)(t.h1,{id:`temas-e-tokens`,children:`Temas e tokens`}),`
`,(0,c.jsxs)(t.p,{children:[`Todos os componentes leem variáveis CSS `,(0,c.jsx)(t.code,{children:`--sn-*`}),`. Trocar de tema é trocar o atributo `,(0,c.jsx)(t.code,{children:`data-theme`}),` da raiz. Use o seletor `,(0,c.jsx)(t.strong,{children:`Tema`}),` na barra de cima para ver qualquer página em cada um deles.`]}),`
`,(0,c.jsxs)(t.p,{children:[`| Tema | Como ativar |
| --- | --- |
| Grafite (padrão) | nada, é o `,(0,c.jsx)(t.code,{children:`:root`}),` |
| Alvorada | `,(0,c.jsx)(t.code,{children:`data-theme="light"`}),` |
| Hueco Mundo | `,(0,c.jsx)(t.code,{children:`data-theme="hueco-mundo"`}),` |
| Canto | `,(0,c.jsx)(t.code,{children:`data-theme="canto"`}),` |
| Orvalho | `,(0,c.jsx)(t.code,{children:`data-theme="canto-claro"`}),` |
| Drácula | `,(0,c.jsx)(t.code,{children:`data-theme="dracula"`}),` |
| Glass | `,(0,c.jsx)(t.code,{children:`data-theme="glass"`}),` |
| Aurora | `,(0,c.jsx)(t.code,{children:`data-theme="aurora"`}),` |`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`document.documentElement.dataset.theme = "hueco-mundo";
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Ou use o componente `,(0,c.jsx)(t.code,{children:`ThemeSwitcher`}),`, que troca com uma lavada circular a partir do clique.`]}),`
`,(0,c.jsx)(t.h2,{id:`tokens-principais`,children:`Tokens principais`}),`
`,(0,c.jsxs)(t.p,{children:[`| Token | Função |
| --- | --- |
| `,(0,c.jsx)(t.code,{children:`--sn-color-bg`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-surface`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-surface-2`}),` | Fundo e superfícies |
| `,(0,c.jsx)(t.code,{children:`--sn-color-text`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-text-dim`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-text-faint`}),` | Texto |
| `,(0,c.jsx)(t.code,{children:`--sn-color-accent`}),` | Ação principal |
| `,(0,c.jsx)(t.code,{children:`--sn-color-accent-2`}),` | Foco e seleção |
| `,(0,c.jsx)(t.code,{children:`--sn-color-aqua`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-gold`}),` | Progresso e destaque |
| `,(0,c.jsx)(t.code,{children:`--sn-color-success`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-warning`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-danger`}),`, `,(0,c.jsx)(t.code,{children:`--sn-color-info`}),` | Estados |
| `,(0,c.jsx)(t.code,{children:`--sn-gradient`}),`, `,(0,c.jsx)(t.code,{children:`--sn-ring`}),`, `,(0,c.jsx)(t.code,{children:`--sn-glow`}),` | Assinatura visual |
| `,(0,c.jsx)(t.code,{children:`--sn-radius-*`}),`, `,(0,c.jsx)(t.code,{children:`--sn-space-*`}),`, `,(0,c.jsx)(t.code,{children:`--sn-dur-*`}),`, `,(0,c.jsx)(t.code,{children:`--sn-ease-*`}),` | Forma, espaço e movimento |`]}),`
`,(0,c.jsxs)(t.p,{children:[`Em JS, os mesmos tokens estão em `,(0,c.jsx)(t.code,{children:`@juninmd/sonido/tokens`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { color, space, duration } from "@juninmd/sonido/tokens";
`})}),`
`,(0,c.jsx)(t.h2,{id:`cor-por-seção`,children:`Cor por seção`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`accentStyle(hue)`}),` recolore um pedaço da tela sem mudar o tema:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<section style={accentStyle(190)}>...</section>
`})})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),a()})))()}l();export{s as default};