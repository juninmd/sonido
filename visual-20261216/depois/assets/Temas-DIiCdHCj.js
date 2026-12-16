import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n,p as r,u as i,uu as a}from"./iframe-BOvOOjbQ.js";function o(e){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t,{title:`Começar/Temas e tokens`}),`
`,(0,c.jsx)(r.h1,{id:`temas-e-tokens`,children:`Temas e tokens`}),`
`,(0,c.jsxs)(r.p,{children:[`Todos os componentes leem variáveis CSS `,(0,c.jsx)(r.code,{children:`--sn-*`}),`. Trocar de tema é trocar o atributo `,(0,c.jsx)(r.code,{children:`data-theme`}),` da raiz. Use o seletor `,(0,c.jsx)(r.strong,{children:`Tema`}),` na barra de cima para ver qualquer página em cada um deles.`]}),`
`,(0,c.jsxs)(r.p,{children:[`| Tema | Como ativar |
| --- | --- |
| Grafite (padrão) | nada, é o `,(0,c.jsx)(r.code,{children:`:root`}),` |
| Alvorada | `,(0,c.jsx)(r.code,{children:`data-theme="light"`}),` |
| Hueco Mundo | `,(0,c.jsx)(r.code,{children:`data-theme="hueco-mundo"`}),` |
| Canto | `,(0,c.jsx)(r.code,{children:`data-theme="canto"`}),` |
| Orvalho | `,(0,c.jsx)(r.code,{children:`data-theme="canto-claro"`}),` |
| Drácula | `,(0,c.jsx)(r.code,{children:`data-theme="dracula"`}),` |
| Glass | `,(0,c.jsx)(r.code,{children:`data-theme="glass"`}),` |
| Aurora | `,(0,c.jsx)(r.code,{children:`data-theme="aurora"`}),` |`]}),`
`,(0,c.jsx)(r.pre,{children:(0,c.jsx)(r.code,{className:`language-tsx`,children:`document.documentElement.dataset.theme = "hueco-mundo";
`})}),`
`,(0,c.jsxs)(r.p,{children:[`Ou use o componente `,(0,c.jsx)(r.code,{children:`ThemeSwitcher`}),`, que troca com uma lavada circular a partir do clique.`]}),`
`,(0,c.jsx)(r.h2,{id:`tokens-principais`,children:`Tokens principais`}),`
`,(0,c.jsxs)(r.p,{children:[`| Token | Função |
| --- | --- |
| `,(0,c.jsx)(r.code,{children:`--sn-color-bg`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-surface`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-surface-2`}),` | Fundo e superfícies |
| `,(0,c.jsx)(r.code,{children:`--sn-color-text`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-text-dim`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-text-faint`}),` | Texto |
| `,(0,c.jsx)(r.code,{children:`--sn-color-accent`}),` | Ação principal |
| `,(0,c.jsx)(r.code,{children:`--sn-color-accent-2`}),` | Foco e seleção |
| `,(0,c.jsx)(r.code,{children:`--sn-color-aqua`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-gold`}),` | Progresso e destaque |
| `,(0,c.jsx)(r.code,{children:`--sn-color-success`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-warning`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-danger`}),`, `,(0,c.jsx)(r.code,{children:`--sn-color-info`}),` | Estados |
| `,(0,c.jsx)(r.code,{children:`--sn-gradient`}),`, `,(0,c.jsx)(r.code,{children:`--sn-ring`}),`, `,(0,c.jsx)(r.code,{children:`--sn-glow`}),` | Assinatura visual |
| `,(0,c.jsx)(r.code,{children:`--sn-radius-*`}),`, `,(0,c.jsx)(r.code,{children:`--sn-space-*`}),`, `,(0,c.jsx)(r.code,{children:`--sn-dur-*`}),`, `,(0,c.jsx)(r.code,{children:`--sn-ease-*`}),` | Forma, espaço e movimento |`]}),`
`,(0,c.jsxs)(r.p,{children:[`Em JS, os mesmos tokens estão em `,(0,c.jsx)(r.code,{children:`@juninmd/sonido/tokens`}),`:`]}),`
`,(0,c.jsx)(r.pre,{children:(0,c.jsx)(r.code,{className:`language-ts`,children:`import { color, space, duration } from "@juninmd/sonido/tokens";
`})}),`
`,(0,c.jsx)(r.h2,{id:`cor-por-seção`,children:`Cor por seção`}),`
`,(0,c.jsxs)(r.p,{children:[(0,c.jsx)(r.code,{children:`accentStyle(hue)`}),` recolore um pedaço da tela sem mudar o tema:`]}),`
`,(0,c.jsx)(r.pre,{children:(0,c.jsx)(r.code,{className:`language-tsx`,children:`<section style={accentStyle(190)}>...</section>
`})})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),r(),i()})))()}l();export{s as default};