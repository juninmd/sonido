import{t as e}from"./CodeBlock.CegH8iGz.js";import{r as t}from"./Stack.lkF18PCC.js";import{t as n}from"./Text.BPZg_kqk.js";import{t as r}from"./jsx-runtime.JXLYCgal.js";var i=r();function a(){return(0,i.jsxs)(t,{gap:`lg`,children:[(0,i.jsx)(n,{tone:`dim`,children:`Configuração de um agente revisor, um comando de terminal e um JSON:`}),(0,i.jsx)(e,{code:`import { defineAgent } from "@acme/agents";

export const reviewer = defineAgent({
  name: "Code reviewer",
  model: "claude-opus",
  tools: ["github", "linear"],
  // Perguntar antes de qualquer coisa sair do repositório
  approval: { required: true, timeout: "2h" },
  maxSteps: 24,
});`,language:`ts`,filename:`agents/reviewer.ts`,showLineNumbers:!0,highlightLines:[8]}),(0,i.jsx)(e,{code:`$ npm create sonido meu-app
$ cd meu-app
$ npm run dev`,language:`bash`}),(0,i.jsx)(e,{code:`{"tema":"hueco-mundo","componentes":164,"temas":8,"acessivel":true}`,language:`json`,showLineNumbers:!0,wrap:!0})]})}export{a as default};