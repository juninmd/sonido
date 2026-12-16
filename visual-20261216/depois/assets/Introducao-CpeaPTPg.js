import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,l as n,m as r,p as i,r as a,u as o,uu as s}from"./iframe-BOvOOjbQ.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Começar/Introdução`}),`
`,(0,u.jsx)(t.h1,{id:`sonido`,children:`Sonido`}),`
`,(0,u.jsx)(t.p,{children:`O design system dos apps do juninmd. Escuro por padrão, vidro sobre um fundo atmosférico, cor com função e movimento que responde ao toque.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.strong,{children:`Mais de 250 componentes React`}),`, `,(0,u.jsx)(t.strong,{children:`8 temas`}),` e uma camada de movimento que respeita `,(0,u.jsx)(t.code,{children:`prefers-reduced-motion`}),`. Cada página tem um editor ao vivo: mude o código, veja o resultado e clique em `,(0,u.jsx)(t.strong,{children:`Copiar código`}),` para levar o exemplo com os imports.`]}),`
`,(0,u.jsx)(t.h2,{id:`instalar`,children:`Instalar`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-bash`,children:`npm install @juninmd/sonido
`})}),`
`,(0,u.jsx)(t.h2,{id:`usar`,children:`Usar`}),`
`,(0,u.jsxs)(t.p,{children:[`Importe o CSS uma vez e coloque a classe `,(0,u.jsx)(t.code,{children:`sn-body`}),` no `,(0,u.jsx)(t.code,{children:`<body>`}),` para herdar fonte, cor e fundo do tema.`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-tsx`,children:`import { Button, Container, Grid, Section, Stat } from "@juninmd/sonido";
import "@juninmd/sonido/styles.css";

export function App() {
  return (
    <Container>
      <Section title="Sua semana" action={<Button>Nova meta</Button>}>
        <Grid min="200px" max={3}>
          <Stat label="Horas" value={86} />
          <Stat label="Lições" value={42} />
          <Stat label="Sequência" value={12} />
        </Grid>
      </Section>
    </Container>
  );
}
`})}),`
`,(0,u.jsx)(t.h2,{id:`experimente-aqui`,children:`Experimente aqui`}),`
`,(0,u.jsx)(a,{code:`function Demo() {
const [n, setN] = useState(3);
return (
  <Card>
    <CardTitle>Você tem {n} lições hoje</CardTitle>
    <ProgressBar value={n / 10} label="Meta do dia" />
    <Stack direction="row" gap="sm" style={{ marginTop: "var(--sn-space-3)" }}>
      <Button press onClick={(e) => { setN(n + 1); burst(e.currentTarget); }}>Concluir lição</Button>
      <Button variant="ghost" onClick={() => setN(0)}>Zerar</Button>
    </Stack>
  </Card>
);
}

render(<Demo />);
`}),`
`,(0,u.jsx)(t.h2,{id:`princípios`,children:`Princípios`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Cor com função.`}),` Tinta (preto no claro, branco no escuro) é ação; violeta é foco, água é progresso, ouro é destaque.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Vidro com propósito.`}),` Superfícies translúcidas só sobre fundos ricos; o resto é sólido.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Movimento que informa.`}),` Toda animação tem motivo e some com `,(0,u.jsx)(t.code,{children:`prefers-reduced-motion`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Acessível por padrão.`}),` Alvos de 44px no toque, foco visível e contraste AA nos 8 temas, auditados com axe.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Layout que não erra.`}),` `,(0,u.jsx)(t.code,{children:`Container`}),`, `,(0,u.jsx)(t.code,{children:`Section`}),`, `,(0,u.jsx)(t.code,{children:`Stack`}),` e `,(0,u.jsx)(t.code,{children:`Grid`}),` com espaço só da escala: sem buracos, sem rolagem lateral no celular. O `,(0,u.jsx)(t.code,{children:`sonido lint`}),` e o teste de layout em 390, 768 e 1280px barram o que escapar.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Todo dado tem estado.`}),` Carregando, erro e vazio já vêm desenhados (`,(0,u.jsx)(t.code,{children:`DataState`}),`).`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=s(),i(),o(),t()})))()}d();export{l as default};