import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$c as t,$s as n,An as r,Du as i,Ei as a,Et as o,Fl as s,Gc as c,In as l,Jt as u,Ln as d,Lo as f,Pi as p,To as m,Uc as h,Ul as g,Vs as _,Yl as v,_l as y,ci as b,ea as ee,fr as x,gn as te,ia as S,ir as C,k as w,lc as ne,mr as re,na as T,oa as ie,ql as ae,un as oe,ur as se,uu as E,vi as ce,wi as le,xs as ue,yc as D}from"./iframe-Da__G4Hl.js";function de({items:e=fe,pixKey:t=`contato@sonido.dev`,merchant:n=`Loja Sonido`,city:r=`Sao Paulo`,onConfirm:i,onPaid:a}){let[o,s]=(0,O.useState)(0),[c,u]=(0,O.useState)(``),[d,f]=(0,O.useState)(``),[p,m]=(0,O.useState)(!1),[h,g]=(0,O.useState)(`idle`),_=e.reduce((e,t)=>e+t.price*(t.qty??1),0),b=p&&c.trim().length<3?`Digite seu nome completo.`:void 0,x=p&&!ie(d)?`CPF inválido.`:void 0;function te(){m(!0),c.trim().length>=3&&ie(d)&&s(1)}async function C(){let e={name:c,cpf:d};if(!i){s(2),a?.(e);return}g(`verifying`);let t=!1,n=!1;try{t=await i(e)}catch{n=!0}t?(g(`idle`),s(2),a?.(e)):g(n?`error`:`pending`)}return(0,k.jsx)(`div`,{className:`sn-blk`,children:(0,k.jsxs)(`div`,{className:`sn-blk-checkout`,children:[(0,k.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,k.jsx)(`h1`,{className:`sn-blk-h`,children:`Finalizar compra`}),(0,k.jsx)(oe,{current:o,steps:[{label:`Seus dados`,description:`Nome e CPF`},{label:`Pagamento`,description:`Pix na hora`},{label:`Pronto`}]}),o===0&&(0,k.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,k.jsx)(T,{label:`Nome completo`,autoComplete:`name`,value:c,onChange:e=>u(e.target.value),error:b}),(0,k.jsx)(ee,{label:`CPF`,mask:`cpf`,value:d,onChange:f,error:x,validate:!0}),(0,k.jsx)(v,{size:`lg`,onClick:te,children:`Continuar para o Pix`})]}),o===1&&(0,k.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,k.jsx)(ce,{pixKey:t,name:n,city:r,amount:_,txid:`PEDIDO1042`}),(0,k.jsx)(y,{tone:`info`,title:`O código vale por 30 minutos`,children:`Pague no app do seu banco com o QR ou o copia e cola. A confirmação chega em segundos.`}),(0,k.jsxs)(`div`,{className:`sn-blk-row`,children:[(0,k.jsx)(v,{variant:`ghost`,onClick:()=>s(0),disabled:h===`verifying`,children:`Voltar`}),(0,k.jsx)(v,{iconStart:(0,k.jsx)(l,{name:`check`,size:16}),loading:h===`verifying`,onClick:C,children:`Já paguei`})]}),h===`verifying`&&(0,k.jsx)(y,{tone:`info`,title:`Aguardando confirmação`,children:`Estamos verificando se o Pix chegou. Não precisa pagar de novo.`}),h===`pending`&&(0,k.jsx)(y,{tone:`warning`,title:`Ainda não recebemos o Pix`,children:`Se você já pagou, aguarde alguns instantes e toque em "Já paguei" de novo.`}),h===`error`&&(0,k.jsx)(y,{tone:`danger`,title:`Não conseguimos verificar agora`,children:`Tente de novo em instantes.`})]}),o===2&&(0,k.jsxs)(y,{tone:`success`,title:`Pagamento confirmado`,children:[`Obrigado, `,c.split(` `)[0],`! O recibo foi enviado para o seu e-mail.`]})]}),(0,k.jsx)(D,{padding:`lg`,className:`sn-blk-aside`,children:(0,k.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,k.jsx)(`h2`,{className:`sn-blk-h`,children:`Resumo do pedido`}),(0,k.jsxs)(`ul`,{className:`sn-blk-summary`,children:[e.map(e=>(0,k.jsxs)(`li`,{children:[(0,k.jsxs)(`span`,{children:[e.qty&&e.qty>1?`${e.qty}× `:``,e.name]}),(0,k.jsx)(`span`,{className:`sn-blk-num`,children:S(e.price*(e.qty??1))})]},e.name)),(0,k.jsxs)(`li`,{className:`sn-blk-total`,children:[(0,k.jsx)(`span`,{children:`Total`}),(0,k.jsx)(`span`,{className:`sn-blk-num`,children:S(_)})]})]})]})})]})})}var O,k,fe;function pe(){return(pe=e((()=>{w(),O=i(),d(),k=E(),fe=[{name:`Camiseta Sonido`,price:89.9,qty:2},{name:`Caneca coral`,price:49.9},{name:`Frete`,price:19.9}],de.__docgenInfo={description:`Checkout brasileiro em 3 passos: dados com CPF validado, cobrança Pix (BR Code) e confirmação.`,methods:[],displayName:`CheckoutPix`,props:{items:{required:!1,tsType:{name:`Array`,elements:[{name:`CheckoutItem`}],raw:`CheckoutItem[]`},description:``,defaultValue:{value:`[
  { name: "Camiseta Sonido", price: 89.9, qty: 2 },
  { name: "Caneca coral", price: 49.9 },
  { name: "Frete", price: 19.9 },
]`,computed:!1}},pixKey:{required:!1,tsType:{name:`string`},description:`Chave Pix do recebedor (e-mail, telefone, CPF/CNPJ ou aleatória).`,defaultValue:{value:`"contato@sonido.dev"`,computed:!1}},merchant:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"Loja Sonido"`,computed:!1}},city:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"Sao Paulo"`,computed:!1}},onConfirm:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(customer: { name: string; cpf: string }) => boolean | Promise<boolean>`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ name: string; cpf: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`cpf`,value:{name:`string`,required:!0}}]}},name:`customer`}],return:{name:`union`,raw:`boolean | Promise<boolean>`,elements:[{name:`boolean`},{name:`Promise`,elements:[{name:`boolean`}],raw:`Promise<boolean>`}]}}},description:'Verifica se o Pix chegou (ex.: consulta o seu backend) quando o cliente toca em "Já paguei".\nEnquanto responde, o bloco mostra "Aguardando confirmação". Só `true` mostra o sucesso e chama `onPaid`;\n`false` ou erro mantêm o cliente na cobrança com um aviso.\nSem esta prop o bloco não consegue verificar nada: "Já paguei" confirma direto (comportamento anterior),\ne a confirmação depende só do clique. Passe `onConfirm` em produção.'},onPaid:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(customer: { name: string; cpf: string }) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ name: string; cpf: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`cpf`,value:{name:`string`,required:!0}}]}},name:`customer`}],return:{name:`void`}}},description:"Chamado quando o pagamento é confirmado. Com `onConfirm`, só depois de `true`."}}}})))()}function me({customers:e=ye,pageSize:t=6,onAdd:n,status:r=`ready`,onRetry:i}){let[o,s]=(0,he.useState)(``),[c,u]=(0,he.useState)(null),[d,p]=(0,he.useState)(1),h=(0,he.useMemo)(()=>{let t=be(o.trim());return e.filter(e=>(!c||e.plan===c)&&(!t||be(`${e.name} ${e.email}`).includes(t)))},[e,o,c]),_=Math.max(1,Math.ceil(h.length/t)),y=Math.min(d,_),b=h.slice((y-1)*t,y*t),ee=t=>e.filter(e=>e.plan===t).length;return(0,A.jsx)(`div`,{className:`sn-blk`,children:(0,A.jsxs)(`div`,{className:`sn-blk-page`,children:[(0,A.jsx)(a,{variant:`plain`,titleAs:`h1`,title:`Clientes`,description:`${e.length} clientes, ${e.filter(e=>e.active).length} ativos.`,actions:(0,A.jsx)(v,{size:`sm`,iconStart:(0,A.jsx)(l,{name:`plus`,size:16}),onClick:n,children:`Novo cliente`})}),(0,A.jsxs)(`div`,{className:`sn-blk-toolbar`,children:[(0,A.jsx)(f,{label:`Buscar clientes`,placeholder:`Buscar por nome ou e-mail`,value:o,onChange:e=>{s(e),p(1)}}),(0,A.jsx)(m,{label:`Plano`,allLabel:`Todos`,allCount:e.length,value:c,onChange:e=>{u(e),p(1)},chips:[`Grátis`,`Pro`,`Empresa`].map(e=>({key:e,label:e,count:ee(e)}))})]}),r===`ready`?e.length===0?(0,A.jsx)(ae,{titleAs:`h2`,icon:(0,A.jsx)(l,{name:`users`,size:28}),title:`Nenhum cliente cadastrado`,description:`Quando você adicionar o primeiro cliente, ele aparece aqui.`,action:n&&(0,A.jsx)(v,{size:`sm`,iconStart:(0,A.jsx)(l,{name:`plus`,size:16}),onClick:n,children:`Novo cliente`})}):h.length===0?(0,A.jsx)(ae,{titleAs:`h2`,icon:(0,A.jsx)(l,{name:`users`,size:28}),title:`Nenhum cliente encontrado`,description:`Tente outro nome ou limpe os filtros.`,action:(0,A.jsx)(v,{variant:`secondary`,onClick:()=>{s(``),u(null)},children:`Limpar filtros`})}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`div`,{className:`sn-blk-scroll`,children:(0,A.jsx)(ue,{label:`Clientes`,columns:Se,rows:b,rowKey:e=>e.id})}),(0,A.jsxs)(`div`,{className:`sn-blk-row`,children:[(0,A.jsx)(`p`,{className:`sn-blk-dim`,"aria-live":`polite`,children:`${(y-1)*t+1}–${(y-1)*t+b.length} de ${h.length}`}),_>1&&(0,A.jsx)(le,{page:y,pages:_,onChange:p})]})]}):(0,A.jsx)(g,{loading:r===`loading`,error:r===`error`&&`A lista de clientes não carregou. Confira a conexão e tente de novo.`,onRetry:i,skeletonRows:6})]})})}var he,A,ge,_e,ve,ye,be,xe,Se;function Ce(){return(Ce=e((()=>{w(),he=i(),d(),A=E(),ge=[`Ana Souza`,`Bruno Lima`,`Carla Dias`,`Diego Alves`,`Elisa Rocha`,`Fábio Nunes`,`Gabi Torres`],_e=[`Heitor Melo`,`Iara Costa`,`João Pires`,`Kátia Reis`,`Lucas Brito`,`Marina Sá`,`Nina Prado`],ve=[`Pro`,`Grátis`,`Empresa`,`Pro`,`Grátis`,`Pro`,`Empresa`],ye=[...ge,..._e].map((e,t)=>({id:String(t+1),name:e,email:`${e.split(` `)[0].toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``)}@exemplo.com`,plan:ve[t%ve.length],spent:[1290,0,8400,349.9,0,799,15200][t%7]+t*10,active:t%5!=3})),be=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase(),xe={Grátis:`neutral`,Pro:`violet`,Empresa:`gold`},Se=[{key:`name`,label:`Cliente`,sort:e=>e.name,render:e=>(0,A.jsxs)(`span`,{className:`sn-blk-person`,children:[(0,A.jsx)(s,{name:e.name,size:32,status:e.active?`online`:`offline`}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{title:e.name,children:e.name}),(0,A.jsx)(`span`,{className:`sn-blk-dim`,title:e.email,children:e.email})]})]})},{key:`plan`,label:`Plano`,render:e=>(0,A.jsx)(c,{tone:xe[e.plan],children:e.plan}),sort:e=>e.plan},{key:`spent`,label:`Gasto`,align:`end`,render:e=>S(e.spent),sort:e=>e.spent}],me.__docgenInfo={description:`Lista de clientes: busca sem acento, filtro por plano, ordenação, paginação e estado vazio.`,methods:[],displayName:`Customers`,props:{customers:{required:!1,tsType:{name:`Array`,elements:[{name:`Customer`}],raw:`Customer[]`},description:``,defaultValue:{value:`[...NAMES, ...MORE].map((name, i) => ({
  id: String(i + 1),
  name,
  email: \`\${name.split(" ")[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}@exemplo.com\`,
  plan: PLANS[i % PLANS.length],
  spent: [1290, 0, 8400, 349.9, 0, 799, 15200][i % 7] + i * 10,
  active: i % 5 !== 3,
}))`,computed:!0}},pageSize:{required:!1,tsType:{name:`number`},description:`Linhas por página.`,defaultValue:{value:`6`,computed:!1}},onAdd:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},status:{required:!1,tsType:{name:`union`,raw:`"ready" | "loading" | "error"`,elements:[{name:`literal`,value:`"ready"`},{name:`literal`,value:`"loading"`},{name:`literal`,value:`"error"`}]},description:`Estado da carga da lista.`,defaultValue:{value:`"ready"`,computed:!1}},onRetry:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Chamado em "Tentar de novo" quando a carga falha.`}}}})))()}function we({brand:e=`Loja Sonido`,orders:t=Ee,orderCount:n,week:i=De,previousWeek:o,status:s=`ready`,onRetry:u,nav:d=!0}){let[f,m]=(0,Te.useState)(`overview`),_=i.reduce((e,t)=>e+t.value,0),y=i.reduce((e,t)=>t.value>e.value?t:e,i[0]??{label:``,value:0}),b={...y,full:Me[y.label]??y.label},ee=d?`main`:`div`,x=t.filter(e=>e.status===`Pago`),te=x.length?x.reduce((e,t)=>e+t.total,0)/x.length:0,C=o?.reduce((e,t)=>e+t.value,0)??0,w=i.length>0&&C>0?Math.round((_-C)/C*100):null,ne=w===null?null:w>0?`${w}% acima da semana passada`:w<0?`${-w}% abaixo da semana passada`:`Igual à semana passada`;return(0,j.jsx)(`div`,{className:`sn-blk`,children:(0,j.jsxs)(`div`,{className:`sn-blk-dash`,"data-nav":d?void 0:`off`,children:[d&&(0,j.jsx)(`div`,{className:`sn-blk-dash-rail`,children:(0,j.jsx)(p,{brand:(0,j.jsx)(`strong`,{children:e}),value:f,onChange:m,groups:[{items:[{key:`overview`,label:`Visão geral`,icon:(0,j.jsx)(l,{name:`home`})},{key:`orders`,label:`Pedidos`,icon:(0,j.jsx)(l,{name:`bag`}),badge:t.length},{key:`customers`,label:`Clientes`,icon:(0,j.jsx)(l,{name:`users`})},{key:`settings`,label:`Ajustes`,icon:(0,j.jsx)(l,{name:`gear`})}]}]})}),(0,j.jsxs)(ee,{className:`sn-blk-dash-main`,children:[(0,j.jsx)(a,{variant:`plain`,titleAs:`h1`,title:`Vendas da semana`,pills:(0,j.jsx)(c,{tone:`success`,live:!0,children:`Ao vivo`}),description:`Últimos 7 dias, de segunda a domingo.`,actions:(0,j.jsx)(v,{size:`sm`,iconStart:(0,j.jsx)(l,{name:`plus`,size:16}),children:`Novo pedido`})}),(0,j.jsxs)(`section`,{className:`sn-blk-headline`,"aria-label":`Indicadores`,children:[(0,j.jsxs)(`div`,{className:`sn-blk-hero-num`,children:[(0,j.jsx)(`p`,{className:`sn-blk-dim`,children:`Receita da semana`}),(0,j.jsx)(`p`,{className:`sn-blk-big`,children:S(_)}),i.length===0?(0,j.jsx)(`p`,{className:`sn-blk-dim`,children:`Sem dados na semana`}):ne&&(0,j.jsx)(`p`,{className:`sn-blk-delta`,"data-dir":w!==null&&w<0?`down`:`up`,children:ne})]}),(0,j.jsxs)(`dl`,{className:`sn-blk-facts`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`dt`,{children:`Pedidos`}),(0,j.jsx)(`dd`,{children:n??t.length})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`dt`,{children:`Ticket médio`}),(0,j.jsx)(`dd`,{children:S(te)})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`dt`,{children:`Conversão`}),(0,j.jsxs)(`dd`,{children:[`3,8% `,(0,j.jsx)(`small`,{children:`meta 3,5%`})]})]})]})]}),(0,j.jsxs)(`div`,{className:`sn-blk-split`,children:[(0,j.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-week`,children:[(0,j.jsx)(`h2`,{className:`sn-blk-h`,id:`sn-blk-week`,children:b.full?`${b.full} foi o melhor dia`:`Receita da semana`}),(0,j.jsx)(g,{empty:i.length===0,emptyTitle:`Sem vendas registradas`,emptyDescription:`Os valores por dia aparecem aqui assim que houver vendas.`,children:(0,j.jsx)(h,{label:`Receita por dia`,data:i,height:180,format:Oe,highlight:b.label})})]}),(0,j.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-trend`,children:[(0,j.jsx)(`h2`,{className:`sn-blk-h`,id:`sn-blk-trend`,children:`Visitas no site`}),(0,j.jsx)(`p`,{className:`sn-blk-dim`,children:`Foram de 8 mil para 26 mil por dia em 9 dias.`}),(0,j.jsx)(r,{label:`Visitas diárias`,data:[8,12,9,14,18,16,22,21,26],width:560,height:148,area:!0,fluid:!0})]})]}),(0,j.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-orders`,children:[(0,j.jsx)(`h2`,{className:`sn-blk-h`,id:`sn-blk-orders`,children:`Últimos pedidos`}),(0,j.jsx)(`div`,{className:`sn-blk-scroll`,children:(0,j.jsx)(g,{loading:s===`loading`,error:s===`error`&&`Não deu para carregar os pedidos. A conexão com a loja caiu.`,onRetry:u,empty:t.length===0,emptyTitle:`Nenhum pedido nesta semana`,emptyDescription:`Quando alguém comprar, o pedido aparece aqui.`,emptyAction:(0,j.jsx)(v,{size:`sm`,children:`Criar pedido manual`}),children:(0,j.jsx)(ue,{label:`Últimos pedidos`,columns:Ae,rows:t,rowKey:e=>e.id})})})]})]}),d&&(0,j.jsx)(`nav`,{className:`sn-blk-tabbar`,"aria-label":`Navegação principal`,children:je.map(e=>(0,j.jsxs)(`button`,{type:`button`,className:`sn-blk-tab`,"aria-current":f===e.key?`page`:void 0,onClick:()=>m(e.key),children:[e.icon,(0,j.jsx)(`span`,{children:e.label})]},e.key))})]})})}var Te,j,Ee,De,Oe,ke,Ae,je,Me;function Ne(){return(Ne=e((()=>{w(),Te=i(),d(),j=E(),Ee=[{id:`#1042`,customer:`Ana Souza`,total:289.9,status:`Pago`},{id:`#1041`,customer:`Bruno Lima`,total:74.5,status:`Pendente`},{id:`#1040`,customer:`Carla Dias`,total:1290,status:`Pago`},{id:`#1039`,customer:`Diego Alves`,total:59.9,status:`Estornado`},{id:`#1038`,customer:`Elisa Rocha`,total:412.3,status:`Pago`}],De=[{label:`Seg`,value:3200},{label:`Ter`,value:2800},{label:`Qua`,value:4100},{label:`Qui`,value:3900},{label:`Sex`,value:5600},{label:`Sáb`,value:6900},{label:`Dom`,value:4700}],Oe=e=>e>=1e3?`${(e/1e3).toLocaleString(`pt-BR`,{maximumFractionDigits:1})} mil`:e.toLocaleString(`pt-BR`),ke={Pago:`success`,Pendente:`warning`,Estornado:`danger`},Ae=[{key:`id`,label:`Pedido`,render:e=>e.id,sort:e=>e.id},{key:`customer`,label:`Cliente`,render:e=>e.customer,sort:e=>e.customer},{key:`status`,label:`Status`,render:e=>(0,j.jsx)(c,{tone:ke[e.status],dot:!0,children:e.status})},{key:`total`,label:`Total`,align:`end`,render:e=>S(e.total),sort:e=>e.total}],je=[{key:`overview`,label:`Visão geral`,icon:(0,j.jsx)(l,{name:`home`})},{key:`orders`,label:`Pedidos`,icon:(0,j.jsx)(l,{name:`bag`})},{key:`customers`,label:`Clientes`,icon:(0,j.jsx)(l,{name:`users`})},{key:`settings`,label:`Ajustes`,icon:(0,j.jsx)(l,{name:`gear`})}],Me={Seg:`Segunda`,Ter:`Terça`,Qua:`Quarta`,Qui:`Quinta`,Sex:`Sexta`,Sáb:`Sábado`,Dom:`Domingo`},we.__docgenInfo={description:`Painel de vendas: navegação lateral, indicadores, gráfico da semana e últimos pedidos.`,methods:[],displayName:`Dashboard`,props:{status:{required:!1,tsType:{name:`union`,raw:`"ready" | "loading" | "error"`,elements:[{name:`literal`,value:`"ready"`},{name:`literal`,value:`"loading"`},{name:`literal`,value:`"error"`}]},description:`Estado da carga dos pedidos.`,defaultValue:{value:`"ready"`,computed:!1}},onRetry:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Chamado em "Tentar de novo" quando a carga dos pedidos falha.`},brand:{required:!1,tsType:{name:`string`},description:`Nome do produto, mostrado no topo da navegação.`,defaultValue:{value:`"Loja Sonido"`,computed:!1}},nav:{required:!1,tsType:{name:`boolean`},description:"Mostra a navegação própria do painel (barra lateral e, no celular, barra inferior).\nUse `false` dentro de um app com casca própria (bloco `app-shell`).",defaultValue:{value:`true`,computed:!1}},orders:{required:!1,tsType:{name:`Array`,elements:[{name:`Order`}],raw:`Order[]`},description:``,defaultValue:{value:`[
  { id: "#1042", customer: "Ana Souza", total: 289.9, status: "Pago" },
  { id: "#1041", customer: "Bruno Lima", total: 74.5, status: "Pendente" },
  { id: "#1040", customer: "Carla Dias", total: 1290, status: "Pago" },
  { id: "#1039", customer: "Diego Alves", total: 59.9, status: "Estornado" },
  { id: "#1038", customer: "Elisa Rocha", total: 412.3, status: "Pago" },
]`,computed:!1}},orderCount:{required:!1,tsType:{name:`number`},description:"Total de pedidos do indicador, quando a lista traz só a primeira página. Padrão: `orders.length`."},week:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; value: number }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`value`,value:{name:`number`,required:!0}}]}}],raw:`{ label: string; value: number }[]`},description:`Vendas dos últimos 7 dias, em reais.`,defaultValue:{value:`[
  { label: "Seg", value: 3200 },
  { label: "Ter", value: 2800 },
  { label: "Qua", value: 4100 },
  { label: "Qui", value: 3900 },
  { label: "Sex", value: 5600 },
  { label: "Sáb", value: 6900 },
  { label: "Dom", value: 4700 },
]`,computed:!1}},previousWeek:{required:!1,tsType:{name:`Array`,elements:[{name:`signature`,type:`object`,raw:`{ label: string; value: number }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`value`,value:{name:`number`,required:!0}}]}}],raw:`{ label: string; value: number }[]`},description:"Vendas da semana anterior, no mesmo formato de `week`. Com ela o painel mostra a variação da receita;\nsem ela a linha de variação não aparece."}}}})))()}function Pe({onSubmit:e,error:t,forgotHref:n=`#esqueci`,signupHref:r=`#cadastro`}){let[i,a]=(0,M.useState)(``),[o,s]=(0,M.useState)(``),[c,u]=(0,M.useState)(!0),[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)(!1),h=d&&!Fe.test(i)?`Digite um e-mail válido.`:void 0,g=d&&o.length<8?`A senha tem pelo menos 8 caracteres.`:t;async function _(t){if(t.preventDefault(),f(!0),!(!Fe.test(i)||o.length<8)){m(!0);try{await e?.({email:i,password:o,remember:c})}finally{m(!1)}}}return(0,N.jsx)(`div`,{className:`sn-blk`,children:(0,N.jsx)(`div`,{className:`sn-blk-auth`,children:(0,N.jsx)(D,{padding:`lg`,className:`sn-blk-auth-card`,children:(0,N.jsxs)(`form`,{className:`sn-blk-form`,onSubmit:_,noValidate:!0,children:[(0,N.jsx)(`span`,{className:`sn-blk-brand`,children:(0,N.jsx)(l,{name:`spark`,size:22})}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h1`,{className:`sn-blk-h`,children:`Entrar`}),(0,N.jsx)(`p`,{className:`sn-blk-dim`,children:`Que bom te ver de novo.`})]}),(0,N.jsx)(T,{label:`E-mail`,type:`email`,autoComplete:`email`,value:i,onChange:e=>a(e.target.value),error:h}),(0,N.jsx)(T,{label:`Senha`,type:`password`,autoComplete:`current-password`,value:o,onChange:e=>s(e.target.value),error:g,icon:(0,N.jsx)(l,{name:`lock`,size:16})}),(0,N.jsxs)(`div`,{className:`sn-blk-row`,children:[(0,N.jsx)(ne,{checked:c,onChange:u,label:`Lembrar de mim`}),(0,N.jsx)(`a`,{className:`sn-blk-link`,href:n,children:`Esqueci a senha`})]}),(0,N.jsx)(v,{type:`submit`,size:`lg`,loading:p,children:`Entrar`}),(0,N.jsxs)(`p`,{className:`sn-blk-dim sn-blk-auth-foot`,children:[`Ainda não tem conta?`,` `,(0,N.jsx)(`a`,{className:`sn-blk-link`,href:r,children:`Criar conta`})]})]})})})})}var M,N,Fe;function Ie(){return(Ie=e((()=>{w(),M=i(),d(),N=E(),Fe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Pe.__docgenInfo={description:`Tela de entrada: e-mail, senha, lembrar de mim, link de cadastro e validação no envio.`,methods:[],displayName:`Login`,props:{onSubmit:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(values: LoginValues) => void | Promise<void>`,signature:{arguments:[{type:{name:`LoginValues`},name:`values`}],return:{name:`union`,raw:`void | Promise<void>`,elements:[{name:`void`},{name:`Promise`,elements:[{name:`void`}],raw:`Promise<void>`}]}}},description:`Recebe os dados válidos. Devolva uma Promise para mostrar o carregamento no botão.`},error:{required:!1,tsType:{name:`string`},description:`Mensagem de erro do servidor, mostrada no campo de senha.`},forgotHref:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"#esqueci"`,computed:!1}},signupHref:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`"#cadastro"`,computed:!1}}}}})))()}function Le({homeHref:e=`/`,onBack:t,path:n,onHome:r,embedded:i=!1}){return(0,P.jsx)(`div`,{className:`sn-blk`,children:(0,P.jsx)(i?`div`:`main`,{className:`sn-blk-auth`,"data-embedded":i||void 0,children:(0,P.jsxs)(`div`,{className:`sn-blk-center sn-blk-404`,children:[(0,P.jsx)(`p`,{className:`sn-blk-code`,"aria-hidden":`true`,children:`404`}),(0,P.jsx)(`h1`,{className:`sn-blk-title`,children:`Esta página não existe`}),(0,P.jsx)(`p`,{className:`sn-blk-dim`,children:n?(0,P.jsxs)(P.Fragment,{children:[`Não achamos `,(0,P.jsx)(`code`,{children:n}),`. O endereço pode ter mudado ou ter um erro de digitação.`]}):`O endereço pode ter mudado ou ter um erro de digitação.`}),(0,P.jsxs)(`div`,{className:`sn-blk-actions`,children:[(0,P.jsx)(v,{href:e,iconStart:(0,P.jsx)(l,{name:`home`,size:16}),onClick:e=>{!r||e.metaKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),r())},children:`Ir para o início`}),(0,P.jsx)(v,{variant:`ghost`,onClick:()=>t?t():history.back(),children:`Voltar`})]})]})})})}var P;function Re(){return(Re=e((()=>{w(),d(),P=E(),Le.__docgenInfo={description:`Página 404: explica o que houve e dá dois caminhos de volta.`,methods:[],displayName:`NotFound`,props:{homeHref:{required:!1,tsType:{name:`string`},description:`Link da página inicial.`,defaultValue:{value:`"/"`,computed:!1}},onBack:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Chamado no botão "Voltar". Sem ele, usa o histórico do navegador.`},path:{required:!1,tsType:{name:`string`},description:`Endereço que não existe, mostrado para quem procurou.`},onHome:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Navegação no cliente para o início (seu roteador). Sem ela, o link recarrega a página.`},embedded:{required:!1,tsType:{name:`boolean`},description:"Dentro de uma casca de app (bloco `app-shell`): sem `<main>` próprio e sem ocupar a tela toda.",defaultValue:{value:`false`,computed:!1}}}}})))()}function ze({userName:e=`Ana`,members:r=Be,onExport:i}){let[o,s]=(0,F.useState)(`revenue`),[c,l]=(0,F.useState)(`14`),[u,d]=(0,F.useState)(``),[f,p]=(0,F.useState)(new Set),[m,h]=(0,F.useState)(`idle`);(0,F.useEffect)(()=>{if(m!==`done`&&m!==`error`)return;let e=setTimeout(()=>h(`idle`),3e3);return()=>clearTimeout(e)},[m]);let g=async()=>{h(`busy`);try{await i?.(),h(`done`)}catch{h(`error`)}},_=Number(c),v=L[o].slice(-_),y=u.trim().toLowerCase(),ee=r.filter(e=>`${e.name} ${e.email} ${e.role}`.toLowerCase().includes(y));return(0,I.jsx)(`div`,{className:`sn-blk`,children:(0,I.jsxs)(`main`,{className:`sn-blk-dash-main`,children:[(0,I.jsx)(a,{variant:`plain`,titleAs:`h1`,title:`Bom dia, ${e}`,description:`Resumo do negócio no período escolhido.`,actions:(0,I.jsx)(b,{size:`sm`,status:m,progress:60,busyLabel:()=>`Gerando`,doneLabel:`Arquivo pronto`,onClick:g,children:`Baixar relatório`})}),(0,I.jsxs)(`div`,{className:`sn-blk-controls`,children:[(0,I.jsx)(x,{label:`Indicador do gráfico`,options:Ve,value:o,onChange:s}),(0,I.jsx)(x,{label:`Período`,size:`sm`,options:[{value:`7`,label:`7 dias`},{value:`14`,label:`14 dias`},{value:`30`,label:`30 dias`}],value:c,onChange:l})]}),(0,I.jsx)(`section`,{className:`sn-blk-kpis`,"aria-label":`Indicadores`,children:Ve.map(e=>(0,I.jsx)(te,{label:e.label,value:He(L[e.value].slice(-_)),format:S,trend:L[e.value].slice(-_)},e.value))}),(0,I.jsxs)(`div`,{className:`sn-blk-split`,children:[(0,I.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-perf`,children:[(0,I.jsx)(`h2`,{className:`sn-blk-h`,id:`sn-blk-perf`,children:`Desempenho`}),(0,I.jsx)(t,{label:`${Ve.find(e=>e.value===o)?.label} por dia`,labels:v.map((e,t)=>`Dia ${30-_+t+1}`),series:[{name:Ve.find(e=>e.value===o)?.label??``,values:v}],format:e=>`${Math.round(e/1e3)} mil`,height:220})]}),(0,I.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-source`,children:[(0,I.jsx)(`h2`,{className:`sn-blk-h`,id:`sn-blk-source`,children:`Origem das visitas`}),(0,I.jsx)(`p`,{className:`sn-blk-dim`,children:`231.856 sessões`}),(0,I.jsx)(re,{label:`Origem das visitas`,legend:!0,segments:[{label:`Busca`,value:54,tone:`accent`},{label:`Anúncios`,value:31,tone:`aqua`},{label:`Indicação`,value:15,tone:`gold`}]})]})]}),(0,I.jsxs)(`section`,{className:`sn-blk-panel`,"aria-labelledby":`sn-blk-team`,children:[(0,I.jsxs)(`h2`,{className:`sn-blk-h`,id:`sn-blk-team`,children:[`Equipe (`,r.length,`)`]}),(0,I.jsxs)(`div`,{className:`sn-blk-toolbar`,children:[(0,I.jsx)(T,{label:`Filtrar pessoas`,hideLabel:!0,compact:!0,type:`search`,placeholder:`Filtrar por nome ou cargo`,value:u,onChange:e=>d(e.target.value)}),(0,I.jsx)(n,{columns:[{key:`name`,label:`Pessoa`},{key:`role`,label:`Cargo`},{key:`type`,label:`Vínculo`}],hiddenColumns:f,onChange:p})]}),(0,I.jsx)(`div`,{className:`sn-blk-scroll`,children:(0,I.jsx)(ue,{label:`Equipe`,columns:Ue,hiddenColumns:f,rows:ee,rowKey:e=>e.id,empty:`Ninguém com esse nome ou cargo.`})})]})]})})}var F,I,Be,L,Ve,He,Ue;function We(){return(We=e((()=>{w(),F=i(),I=E(),Be=[{id:`1`,name:`Ana Souza`,email:`ana@exemplo.com`,role:`Gerente de produto`,type:`Efetivo`},{id:`2`,name:`Bruno Lima`,email:`bruno@exemplo.com`,role:`Designer`,type:`Contrato`},{id:`3`,name:`Carla Dias`,email:`carla@exemplo.com`,role:`Diretora de tecnologia`,type:`Efetivo`},{id:`4`,name:`Diego Alves`,email:`diego@exemplo.com`,role:`Engenheiro`,type:`Efetivo`},{id:`5`,name:`Elisa Rocha`,email:`elisa@exemplo.com`,role:`Marketing`,type:`Contrato`}],L={revenue:Array.from({length:30},(e,t)=>5200+t*90+t*7%11*260),expenses:Array.from({length:30},(e,t)=>2100+t*25+t*5%9*140),profit:[]},L.profit=L.revenue.map((e,t)=>e-(L.expenses[t]??0)),Ve=[{value:`revenue`,label:`Receita`},{value:`expenses`,label:`Despesas`},{value:`profit`,label:`Lucro`}],He=e=>e.reduce((e,t)=>e+t,0),Ue=[{key:`name`,label:`Pessoa`,sort:e=>e.name,render:e=>(0,I.jsxs)(`span`,{className:`sn-blk-person`,children:[(0,I.jsx)(s,{name:e.name,size:32}),(0,I.jsxs)(`span`,{children:[(0,I.jsx)(`strong`,{children:e.name}),(0,I.jsx)(`span`,{className:`sn-blk-dim`,children:e.email})]})]})},{key:`role`,label:`Cargo`,sort:e=>e.role,render:e=>e.role},{key:`type`,label:`Vínculo`,render:e=>(0,I.jsx)(c,{tone:e.type===`Efetivo`?`success`:`warning`,children:e.type})}],ze.__docgenInfo={description:`Visão geral: saudação, período, indicadores, gráfico, origem do tráfego e tabela da equipe.`,methods:[],displayName:`Overview`,props:{userName:{required:!1,tsType:{name:`string`},description:`Nome na saudação.`,defaultValue:{value:`"Ana"`,computed:!1}},members:{required:!1,tsType:{name:`Array`,elements:[{name:`Member`}],raw:`Member[]`},description:``,defaultValue:{value:`[
  { id: "1", name: "Ana Souza", email: "ana@exemplo.com", role: "Gerente de produto", type: "Efetivo" },
  { id: "2", name: "Bruno Lima", email: "bruno@exemplo.com", role: "Designer", type: "Contrato" },
  { id: "3", name: "Carla Dias", email: "carla@exemplo.com", role: "Diretora de tecnologia", type: "Efetivo" },
  { id: "4", name: "Diego Alves", email: "diego@exemplo.com", role: "Engenheiro", type: "Efetivo" },
  { id: "5", name: "Elisa Rocha", email: "elisa@exemplo.com", role: "Marketing", type: "Contrato" },
]`,computed:!1}},onExport:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => unknown`,signature:{arguments:[],return:{name:`unknown`}}},description:`Chamado ao pedir o arquivo; a barra do botão acompanha a Promise.`}}}})))()}function Ge({plans:e=qe,yearlyDiscount:t=.2,onChoose:n}){let[r,i]=(0,Ke.useState)(`monthly`),a=e=>r===`yearly`?e.monthly*(1-t):e.monthly;return(0,R.jsx)(`div`,{className:`sn-blk`,children:(0,R.jsxs)(`div`,{className:`sn-blk-pricing`,children:[(0,R.jsxs)(`header`,{className:`sn-blk-center`,children:[(0,R.jsx)(`h1`,{className:`sn-blk-title`,children:`Um plano para cada fase`}),(0,R.jsx)(`p`,{className:`sn-blk-dim`,children:`Comece grátis. Mude de plano quando quiser, sem multa.`}),(0,R.jsx)(u,{label:`Ciclo de cobrança`,variant:`pill`,value:r,onChange:i,items:[{key:`monthly`,label:`Mensal`},{key:`yearly`,label:`Anual`,badge:`-${Math.round(t*100)}%`}]})]}),(0,R.jsx)(`ul`,{className:`sn-blk-plans`,children:e.map(e=>(0,R.jsx)(`li`,{children:(0,R.jsx)(D,{padding:`lg`,className:e.highlight?`sn-blk-plan sn-blk-plan-hot`:`sn-blk-plan`,children:(0,R.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,R.jsxs)(`div`,{className:`sn-blk-row`,children:[(0,R.jsx)(`h2`,{className:`sn-blk-h`,children:e.name}),e.highlight&&(0,R.jsx)(c,{tone:`accent`,children:`Mais escolhido`})]}),(0,R.jsx)(`p`,{className:`sn-blk-dim`,children:e.description}),(0,R.jsxs)(`p`,{className:`sn-blk-price`,children:[(0,R.jsx)(`strong`,{children:S(a(e))}),(0,R.jsx)(`span`,{className:`sn-blk-dim`,children:`/mês`})]}),(0,R.jsx)(`p`,{className:`sn-blk-dim sn-blk-note`,children:e.monthly===0?`Grátis para sempre, sem cartão.`:r===`yearly`?`${S(a(e)*12)} cobrados por ano`:`Cobrado todo mês`}),(0,R.jsx)(v,{variant:e.highlight?`primary`:`secondary`,onClick:()=>n?.(e,r),children:e.cta}),(0,R.jsx)(`ul`,{className:`sn-blk-features`,children:e.features.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(l,{name:`check`,size:16}),e]},e))})]})})},e.name))})]})})}var Ke,R,qe;function Je(){return(Je=e((()=>{w(),Ke=i(),d(),R=E(),qe=[{name:`Grátis`,description:`Para testar a ideia.`,monthly:0,features:[`1 projeto`,`Até 100 pedidos por mês`,`Pix e boleto`],cta:`Começar grátis`},{name:`Pro`,description:`Para quem já vende todo dia.`,monthly:49.9,features:[`Projetos ilimitados`,`Pedidos ilimitados`,`Relatórios e exportação`,`Suporte no chat`],cta:`Assinar o Pro`,highlight:!0},{name:`Empresa`,description:`Para times e várias lojas.`,monthly:199,features:[`Tudo do Pro`,`Usuários e permissões`,`SSO e auditoria`,`Gerente de conta`],cta:`Falar com vendas`}],Ge.__docgenInfo={description:`Tabela de preços com ciclo mensal ou anual, plano em destaque e lista do que cada um inclui.`,methods:[],displayName:`Pricing`,props:{plans:{required:!1,tsType:{name:`Array`,elements:[{name:`PricingPlan`}],raw:`PricingPlan[]`},description:``,defaultValue:{value:`[
  {
    name: "Grátis",
    description: "Para testar a ideia.",
    monthly: 0,
    features: ["1 projeto", "Até 100 pedidos por mês", "Pix e boleto"],
    cta: "Começar grátis",
  },
  {
    name: "Pro",
    description: "Para quem já vende todo dia.",
    monthly: 49.9,
    features: ["Projetos ilimitados", "Pedidos ilimitados", "Relatórios e exportação", "Suporte no chat"],
    cta: "Assinar o Pro",
    highlight: true,
  },
  {
    name: "Empresa",
    description: "Para times e várias lojas.",
    monthly: 199,
    features: ["Tudo do Pro", "Usuários e permissões", "SSO e auditoria", "Gerente de conta"],
    cta: "Falar com vendas",
  },
]`,computed:!1}},yearlyDiscount:{required:!1,tsType:{name:`number`},description:`Desconto do plano anual, de 0 a 1. Padrão: 0,2 (2 meses grátis, arredondando).`,defaultValue:{value:`0.2`,computed:!1}},onChoose:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(plan: PricingPlan, cycle: "monthly" | "yearly") => void`,signature:{arguments:[{type:{name:`PricingPlan`},name:`plan`},{type:{name:`union`,raw:`"monthly" | "yearly"`,elements:[{name:`literal`,value:`"monthly"`},{name:`literal`,value:`"yearly"`}]},name:`cycle`}],return:{name:`void`}}},description:``}}}})))()}function Ye({onSave:e,onDeleteAccount:t}){let[n,r]=(0,z.useState)(`profile`),[i,s]=(0,z.useState)(`Antonia Lima`),[c,l]=(0,z.useState)(`antonia@exemplo.com`),[d,f]=(0,z.useState)(`pt-BR`),[p,m]=(0,z.useState)({email:!0,push:!1,weekly:!0}),[h,g]=(0,z.useState)(()=>typeof document<`u`&&document.documentElement.getAttribute(`data-theme`)||`dark`);return(0,B.jsx)(`div`,{className:`sn-blk`,children:(0,B.jsxs)(`div`,{className:`sn-blk-settings`,children:[(0,B.jsx)(a,{variant:`plain`,titleAs:`h1`,title:`Configurações`,description:`Sua conta, avisos e aparência.`}),(0,B.jsx)(u,{label:`Seções das configurações`,value:n,onChange:r,items:[{key:`profile`,label:`Perfil`},{key:`notifications`,label:`Notificações`},{key:`appearance`,label:`Aparência`}]}),n===`profile`&&(0,B.jsx)(D,{padding:`lg`,children:(0,B.jsxs)(`form`,{className:`sn-blk-stack`,onSubmit:t=>{t.preventDefault(),e?.({name:i,email:c,language:d})},children:[(0,B.jsxs)(`div`,{className:`sn-blk-fields`,children:[(0,B.jsx)(T,{label:`Nome`,value:i,onChange:e=>s(e.target.value),autoComplete:`name`}),(0,B.jsx)(T,{label:`E-mail`,type:`email`,value:c,onChange:e=>l(e.target.value),autoComplete:`email`}),(0,B.jsx)(`div`,{className:`sn-blk-field-wide`,children:(0,B.jsx)(se,{label:`Idioma`,value:d,onChange:f,options:[{value:`pt-BR`,label:`Português (Brasil)`},{value:`en-US`,label:`English`},{value:`es`,label:`Español`}]})})]}),(0,B.jsx)(`div`,{className:`sn-blk-end`,children:(0,B.jsx)(v,{type:`submit`,children:`Salvar perfil`})})]})}),n===`notifications`&&(0,B.jsx)(D,{padding:`lg`,children:(0,B.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,B.jsx)(C,{checked:p.email,onChange:e=>m({...p,email:e}),label:`E-mail`,description:`Pedidos, pagamentos e segurança.`}),(0,B.jsx)(C,{checked:p.push,onChange:e=>m({...p,push:e}),label:`Push no celular`,description:`Avisos na hora, até com o app fechado.`}),(0,B.jsx)(C,{checked:p.weekly,onChange:e=>m({...p,weekly:e}),label:`Resumo semanal`,description:`Toda segunda, às 9h.`})]})}),n===`appearance`&&(0,B.jsx)(D,{padding:`lg`,children:(0,B.jsxs)(`div`,{className:`sn-blk-stack`,children:[(0,B.jsx)(`p`,{className:`sn-blk-dim`,children:`Escolha um dos 8 temas. A cor muda na hora, em toda a tela.`}),(0,B.jsx)(o,{value:h,onChange:g})]})}),(0,B.jsx)(D,{padding:`lg`,className:`sn-blk-danger`,children:(0,B.jsxs)(`div`,{className:`sn-blk-row`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h2`,{className:`sn-blk-h`,children:`Excluir conta`}),(0,B.jsx)(`p`,{className:`sn-blk-dim`,children:`Apaga seus dados para sempre. Não dá para desfazer.`})]}),(0,B.jsx)(_,{variant:`danger`,ask:`Excluir de vez?`,confirmLabel:`Excluir`,onConfirm:()=>t?.(),children:`Excluir conta`})]})})]})})}var z,B;function Xe(){return(Xe=e((()=>{w(),z=i(),B=E(),Ye.__docgenInfo={description:`Configurações da conta em abas: perfil, notificações, aparência (8 temas) e zona de perigo.`,methods:[],displayName:`Settings`,props:{onSave:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(profile: { name: string; email: string; language: string }) => void`,signature:{arguments:[{type:{name:`signature`,type:`object`,raw:`{ name: string; email: string; language: string }`,signature:{properties:[{key:`name`,value:{name:`string`,required:!0}},{key:`email`,value:{name:`string`,required:!0}},{key:`language`,value:{name:`string`,required:!0}}]}},name:`profile`}],return:{name:`void`}}},description:`Chamado ao salvar o perfil.`},onDeleteAccount:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var Ze;function Qe(){return(Qe=e((()=>{Ze=`import { Alert, Button, Card, formatBrl, isValidCpf, MaskedField, PixCard, Stepper, TextField } from "@juninmd/sonido";
import { useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

export interface CheckoutItem {
  name: string;
  price: number;
  qty?: number;
}

export interface CheckoutPixProps {
  items?: CheckoutItem[];
  /** Chave Pix do recebedor (e-mail, telefone, CPF/CNPJ ou aleatória). */
  pixKey?: string;
  merchant?: string;
  city?: string;
  /**
   * Verifica se o Pix chegou (ex.: consulta o seu backend) quando o cliente toca em "Já paguei".
   * Enquanto responde, o bloco mostra "Aguardando confirmação". Só \`true\` mostra o sucesso e chama \`onPaid\`;
   * \`false\` ou erro mantêm o cliente na cobrança com um aviso.
   * Sem esta prop o bloco não consegue verificar nada: "Já paguei" confirma direto (comportamento anterior),
   * e a confirmação depende só do clique. Passe \`onConfirm\` em produção.
   */
  onConfirm?: (customer: { name: string; cpf: string }) => boolean | Promise<boolean>;
  /** Chamado quando o pagamento é confirmado. Com \`onConfirm\`, só depois de \`true\`. */
  onPaid?: (customer: { name: string; cpf: string }) => void;
}

type PixCheck = "idle" | "verifying" | "pending" | "error";

const ITEMS: CheckoutItem[] = [
  { name: "Camiseta Sonido", price: 89.9, qty: 2 },
  { name: "Caneca coral", price: 49.9 },
  { name: "Frete", price: 19.9 },
];

/** Checkout brasileiro em 3 passos: dados com CPF validado, cobrança Pix (BR Code) e confirmação. */
export function CheckoutPix({
  items = ITEMS,
  pixKey = "contato@sonido.dev",
  merchant = "Loja Sonido",
  city = "Sao Paulo",
  onConfirm,
  onPaid,
}: CheckoutPixProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [touched, setTouched] = useState(false);
  const [check, setCheck] = useState<PixCheck>("idle");
  const total = items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0);
  const nameError = touched && name.trim().length < 3 ? "Digite seu nome completo." : undefined;
  const cpfError = touched && !isValidCpf(cpf) ? "CPF inválido." : undefined;

  function next() {
    setTouched(true);
    if (name.trim().length >= 3 && isValidCpf(cpf)) setStep(1);
  }

  async function confirmPayment() {
    const customer = { name, cpf };
    if (!onConfirm) {
      setStep(2);
      onPaid?.(customer);
      return;
    }
    setCheck("verifying");
    let paid = false;
    let failed = false;
    try {
      paid = await onConfirm(customer);
    } catch {
      failed = true;
    }
    if (paid) {
      setCheck("idle");
      setStep(2);
      onPaid?.(customer);
    } else {
      setCheck(failed ? "error" : "pending");
    }
  }

  return (
    <div className="sn-blk">
      <div className="sn-blk-checkout">
        <div className="sn-blk-stack">
          <h1 className="sn-blk-h">Finalizar compra</h1>
          <Stepper
            current={step}
            steps={[
              { label: "Seus dados", description: "Nome e CPF" },
              { label: "Pagamento", description: "Pix na hora" },
              { label: "Pronto" },
            ]}
          />
          {step === 0 && (
            <div className="sn-blk-stack">
              <TextField
                label="Nome completo"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={nameError}
              />
              <MaskedField label="CPF" mask="cpf" value={cpf} onChange={setCpf} error={cpfError} validate />
              <Button size="lg" onClick={next}>
                Continuar para o Pix
              </Button>
            </div>
          )}
          {step === 1 && (
            <div className="sn-blk-stack">
              <PixCard pixKey={pixKey} name={merchant} city={city} amount={total} txid="PEDIDO1042" />
              <Alert tone="info" title="O código vale por 30 minutos">
                Pague no app do seu banco com o QR ou o copia e cola. A confirmação chega em segundos.
              </Alert>
              <div className="sn-blk-row">
                <Button variant="ghost" onClick={() => setStep(0)} disabled={check === "verifying"}>
                  Voltar
                </Button>
                <Button
                  iconStart={<Icon name="check" size={16} />}
                  loading={check === "verifying"}
                  onClick={confirmPayment}
                >
                  Já paguei
                </Button>
              </div>
              {check === "verifying" && (
                <Alert tone="info" title="Aguardando confirmação">
                  Estamos verificando se o Pix chegou. Não precisa pagar de novo.
                </Alert>
              )}
              {check === "pending" && (
                <Alert tone="warning" title="Ainda não recebemos o Pix">
                  Se você já pagou, aguarde alguns instantes e toque em "Já paguei" de novo.
                </Alert>
              )}
              {check === "error" && (
                <Alert tone="danger" title="Não conseguimos verificar agora">
                  Tente de novo em instantes.
                </Alert>
              )}
            </div>
          )}
          {step === 2 && (
            <Alert tone="success" title="Pagamento confirmado">
              Obrigado, {name.split(" ")[0]}! O recibo foi enviado para o seu e-mail.
            </Alert>
          )}
        </div>
        <Card padding="lg" className="sn-blk-aside">
          <div className="sn-blk-stack">
            <h2 className="sn-blk-h">Resumo do pedido</h2>
            <ul className="sn-blk-summary">
              {items.map((i) => (
                <li key={i.name}>
                  <span>
                    {i.qty && i.qty > 1 ? \`\${i.qty}× \` : ""}
                    {i.name}
                  </span>
                  <span className="sn-blk-num">{formatBrl(i.price * (i.qty ?? 1))}</span>
                </li>
              ))}
              <li className="sn-blk-total">
                <span>Total</span>
                <span className="sn-blk-num">{formatBrl(total)}</span>
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
`})))()}var $e;function et(){return(et=e((()=>{$e=`import {
  Avatar,
  Badge,
  Button,
  type Column,
  DataState,
  DataTable,
  EmptyState,
  FilterChips,
  formatBrl,
  PageHeader,
  Pagination,
  SearchField,
} from "@juninmd/sonido";
import { useMemo, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

type Plan = "Grátis" | "Pro" | "Empresa";

/** Um cliente da lista. */
export interface Customer {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  spent: number;
  active: boolean;
}

export interface CustomersProps {
  customers?: Customer[];
  /** Linhas por página. */
  pageSize?: number;
  onAdd?: () => void;
  /** Estado da carga da lista. */
  status?: "ready" | "loading" | "error";
  /** Chamado em "Tentar de novo" quando a carga falha. */
  onRetry?: () => void;
}

const NAMES = ["Ana Souza", "Bruno Lima", "Carla Dias", "Diego Alves", "Elisa Rocha", "Fábio Nunes", "Gabi Torres"];
const MORE = ["Heitor Melo", "Iara Costa", "João Pires", "Kátia Reis", "Lucas Brito", "Marina Sá", "Nina Prado"];
const PLANS: Plan[] = ["Pro", "Grátis", "Empresa", "Pro", "Grátis", "Pro", "Empresa"];
const CUSTOMERS: Customer[] = [...NAMES, ...MORE].map((name, i) => ({
  id: String(i + 1),
  name,
  email: \`\${name.split(" ")[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}@exemplo.com\`,
  plan: PLANS[i % PLANS.length],
  spent: [1290, 0, 8400, 349.9, 0, 799, 15200][i % 7] + i * 10,
  active: i % 5 !== 3,
}));

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const TONE = { Grátis: "neutral", Pro: "violet", Empresa: "gold" } as const;

const COLUMNS: Column<Customer>[] = [
  {
    key: "name",
    label: "Cliente",
    sort: (c) => c.name,
    render: (c) => (
      <span className="sn-blk-person">
        <Avatar name={c.name} size={32} status={c.active ? "online" : "offline"} />
        <span>
          <strong title={c.name}>{c.name}</strong>
          <span className="sn-blk-dim" title={c.email}>
            {c.email}
          </span>
        </span>
      </span>
    ),
  },
  { key: "plan", label: "Plano", render: (c) => <Badge tone={TONE[c.plan]}>{c.plan}</Badge>, sort: (c) => c.plan },
  { key: "spent", label: "Gasto", align: "end", render: (c) => formatBrl(c.spent), sort: (c) => c.spent },
];

/** Lista de clientes: busca sem acento, filtro por plano, ordenação, paginação e estado vazio. */
export function Customers({ customers = CUSTOMERS, pageSize = 6, onAdd, status = "ready", onRetry }: CustomersProps) {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = fold(query.trim());
    return customers.filter((c) => (!plan || c.plan === plan) && (!q || fold(\`\${c.name} \${c.email}\`).includes(q)));
  }, [customers, query, plan]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * pageSize, current * pageSize);
  const count = (p: Plan) => customers.filter((c) => c.plan === p).length;

  return (
    <div className="sn-blk">
      <div className="sn-blk-page">
        <PageHeader
          variant="plain"
          titleAs="h1"
          title="Clientes"
          description={\`\${customers.length} clientes, \${customers.filter((c) => c.active).length} ativos.\`}
          actions={
            <Button size="sm" iconStart={<Icon name="plus" size={16} />} onClick={onAdd}>
              Novo cliente
            </Button>
          }
        />
        <div className="sn-blk-toolbar">
          <SearchField
            label="Buscar clientes"
            placeholder="Buscar por nome ou e-mail"
            value={query}
            onChange={(v) => {
              setQuery(v);
              setPage(1);
            }}
          />
          <FilterChips
            label="Plano"
            allLabel="Todos"
            allCount={customers.length}
            value={plan}
            onChange={(v) => {
              setPlan(v);
              setPage(1);
            }}
            chips={(["Grátis", "Pro", "Empresa"] as const).map((p) => ({ key: p, label: p, count: count(p) }))}
          />
        </div>
        {status !== "ready" ? (
          <DataState
            loading={status === "loading"}
            error={status === "error" && "A lista de clientes não carregou. Confira a conexão e tente de novo."}
            onRetry={onRetry}
            skeletonRows={6}
          />
        ) : customers.length === 0 ? (
          <EmptyState
            titleAs="h2"
            icon={<Icon name="users" size={28} />}
            title="Nenhum cliente cadastrado"
            description="Quando você adicionar o primeiro cliente, ele aparece aqui."
            action={
              onAdd && (
                <Button size="sm" iconStart={<Icon name="plus" size={16} />} onClick={onAdd}>
                  Novo cliente
                </Button>
              )
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            titleAs="h2"
            icon={<Icon name="users" size={28} />}
            title="Nenhum cliente encontrado"
            description="Tente outro nome ou limpe os filtros."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setPlan(null);
                }}
              >
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <>
            <div className="sn-blk-scroll">
              <DataTable label="Clientes" columns={COLUMNS} rows={rows} rowKey={(c) => c.id} />
            </div>
            <div className="sn-blk-row">
              <p className="sn-blk-dim" aria-live="polite">
                {\`\${(current - 1) * pageSize + 1}–\${(current - 1) * pageSize + rows.length} de \${filtered.length}\`}
              </p>
              {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
`})))()}var tt;function nt(){return(nt=e((()=>{tt=`import {
  Badge,
  BarChart,
  Button,
  type Column,
  DataState,
  DataTable,
  formatBrl,
  NavRail,
  PageHeader,
  Sparkline,
} from "@juninmd/sonido";
import { type ReactNode, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

/** Um pedido da tabela do painel. */
export interface Order {
  id: string;
  customer: string;
  total: number;
  status: "Pago" | "Pendente" | "Estornado";
}

export interface DashboardProps {
  /** Estado da carga dos pedidos. */
  status?: "ready" | "loading" | "error";
  /** Chamado em "Tentar de novo" quando a carga dos pedidos falha. */
  onRetry?: () => void;
  /** Nome do produto, mostrado no topo da navegação. */
  brand?: string;
  /**
   * Mostra a navegação própria do painel (barra lateral e, no celular, barra inferior).
   * Use \`false\` dentro de um app com casca própria (bloco \`app-shell\`).
   */
  nav?: boolean;
  orders?: Order[];
  /** Total de pedidos do indicador, quando a lista traz só a primeira página. Padrão: \`orders.length\`. */
  orderCount?: number;
  /** Vendas dos últimos 7 dias, em reais. */
  week?: { label: string; value: number }[];
  /**
   * Vendas da semana anterior, no mesmo formato de \`week\`. Com ela o painel mostra a variação da receita;
   * sem ela a linha de variação não aparece.
   */
  previousWeek?: { label: string; value: number }[];
}

const ORDERS: Order[] = [
  { id: "#1042", customer: "Ana Souza", total: 289.9, status: "Pago" },
  { id: "#1041", customer: "Bruno Lima", total: 74.5, status: "Pendente" },
  { id: "#1040", customer: "Carla Dias", total: 1290, status: "Pago" },
  { id: "#1039", customer: "Diego Alves", total: 59.9, status: "Estornado" },
  { id: "#1038", customer: "Elisa Rocha", total: 412.3, status: "Pago" },
];

const WEEK = [
  { label: "Seg", value: 3200 },
  { label: "Ter", value: 2800 },
  { label: "Qua", value: 4100 },
  { label: "Qui", value: 3900 },
  { label: "Sex", value: 5600 },
  { label: "Sáb", value: 6900 },
  { label: "Dom", value: 4700 },
];

/** R$ 3,2 mil: cabe sobre a barra até no celular. */
const compactBrl = (n: number) =>
  n >= 1000 ? \`\${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil\` : n.toLocaleString("pt-BR");

const TONE = { Pago: "success", Pendente: "warning", Estornado: "danger" } as const;

const COLUMNS: Column<Order>[] = [
  { key: "id", label: "Pedido", render: (o) => o.id, sort: (o) => o.id },
  { key: "customer", label: "Cliente", render: (o) => o.customer, sort: (o) => o.customer },
  {
    key: "status",
    label: "Status",
    render: (o) => (
      <Badge tone={TONE[o.status]} dot>
        {o.status}
      </Badge>
    ),
  },
  { key: "total", label: "Total", align: "end", render: (o) => formatBrl(o.total), sort: (o) => o.total },
];

type Section = "overview" | "orders" | "customers" | "settings";

const NAV: { key: Section; label: string; icon: ReactNode }[] = [
  { key: "overview", label: "Visão geral", icon: <Icon name="home" /> },
  { key: "orders", label: "Pedidos", icon: <Icon name="bag" /> },
  { key: "customers", label: "Clientes", icon: <Icon name="users" /> },
  { key: "settings", label: "Ajustes", icon: <Icon name="gear" /> },
];

const DAY_NAMES: Record<string, string> = {
  Seg: "Segunda",
  Ter: "Terça",
  Qua: "Quarta",
  Qui: "Quinta",
  Sex: "Sexta",
  Sáb: "Sábado",
  Dom: "Domingo",
};

/** Painel de vendas: navegação lateral, indicadores, gráfico da semana e últimos pedidos. */
export function Dashboard({
  brand = "Loja Sonido",
  orders = ORDERS,
  orderCount,
  week = WEEK,
  previousWeek,
  status = "ready",
  onRetry,
  nav = true,
}: DashboardProps) {
  const [section, setSection] = useState<Section>("overview");
  const revenue = week.reduce((s, d) => s + d.value, 0);
  const best = week.reduce((a, b) => (b.value > a.value ? b : a), week[0] ?? { label: "", value: 0 });
  const bestFull = { ...best, full: DAY_NAMES[best.label] ?? best.label };
  // Dentro da casca do app quem dá o <main> é ela; sozinho, o painel tem o seu.
  const Main = nav ? "main" : "div";
  const paid = orders.filter((o) => o.status === "Pago");
  const ticket = paid.length ? paid.reduce((s, o) => s + o.total, 0) / paid.length : 0;
  const previousRevenue = previousWeek?.reduce((s, d) => s + d.value, 0) ?? 0;
  const deltaPct =
    week.length > 0 && previousRevenue > 0 ? Math.round(((revenue - previousRevenue) / previousRevenue) * 100) : null;
  const deltaText =
    deltaPct === null
      ? null
      : deltaPct > 0
        ? \`\${deltaPct}% acima da semana passada\`
        : deltaPct < 0
          ? \`\${-deltaPct}% abaixo da semana passada\`
          : "Igual à semana passada";

  return (
    <div className="sn-blk">
      <div className="sn-blk-dash" data-nav={nav ? undefined : "off"}>
        {nav && (
          <div className="sn-blk-dash-rail">
            <NavRail
              brand={<strong>{brand}</strong>}
              value={section}
              onChange={setSection}
              groups={[
                {
                  items: [
                    { key: "overview", label: "Visão geral", icon: <Icon name="home" /> },
                    { key: "orders", label: "Pedidos", icon: <Icon name="bag" />, badge: orders.length },
                    { key: "customers", label: "Clientes", icon: <Icon name="users" /> },
                    { key: "settings", label: "Ajustes", icon: <Icon name="gear" /> },
                  ],
                },
              ]}
            />
          </div>
        )}
        <Main className="sn-blk-dash-main">
          <PageHeader
            variant="plain"
            titleAs="h1"
            title="Vendas da semana"
            pills={
              <Badge tone="success" live>
                Ao vivo
              </Badge>
            }
            description="Últimos 7 dias, de segunda a domingo."
            actions={
              <Button size="sm" iconStart={<Icon name="plus" size={16} />}>
                Novo pedido
              </Button>
            }
          />
          <section className="sn-blk-headline" aria-label="Indicadores">
            <div className="sn-blk-hero-num">
              <p className="sn-blk-dim">Receita da semana</p>
              <p className="sn-blk-big">{formatBrl(revenue)}</p>
              {week.length === 0 ? (
                <p className="sn-blk-dim">Sem dados na semana</p>
              ) : (
                deltaText && (
                  <p className="sn-blk-delta" data-dir={deltaPct !== null && deltaPct < 0 ? "down" : "up"}>
                    {deltaText}
                  </p>
                )
              )}
            </div>
            <dl className="sn-blk-facts">
              <div>
                <dt>Pedidos</dt>
                <dd>{orderCount ?? orders.length}</dd>
              </div>
              <div>
                <dt>Ticket médio</dt>
                <dd>{formatBrl(ticket)}</dd>
              </div>
              <div>
                <dt>Conversão</dt>
                <dd>
                  3,8% <small>meta 3,5%</small>
                </dd>
              </div>
            </dl>
          </section>
          <div className="sn-blk-split">
            <section className="sn-blk-panel" aria-labelledby="sn-blk-week">
              <h2 className="sn-blk-h" id="sn-blk-week">
                {bestFull.full ? \`\${bestFull.full} foi o melhor dia\` : "Receita da semana"}
              </h2>
              <DataState
                empty={week.length === 0}
                emptyTitle="Sem vendas registradas"
                emptyDescription="Os valores por dia aparecem aqui assim que houver vendas."
              >
                <BarChart
                  label="Receita por dia"
                  data={week}
                  height={180}
                  format={compactBrl}
                  highlight={bestFull.label}
                />
              </DataState>
            </section>
            <section className="sn-blk-panel" aria-labelledby="sn-blk-trend">
              <h2 className="sn-blk-h" id="sn-blk-trend">
                Visitas no site
              </h2>
              <p className="sn-blk-dim">Foram de 8 mil para 26 mil por dia em 9 dias.</p>
              <Sparkline
                label="Visitas diárias"
                data={[8, 12, 9, 14, 18, 16, 22, 21, 26]}
                width={560}
                height={148}
                area
                fluid
              />
            </section>
          </div>
          <section className="sn-blk-panel" aria-labelledby="sn-blk-orders">
            <h2 className="sn-blk-h" id="sn-blk-orders">
              Últimos pedidos
            </h2>
            <div className="sn-blk-scroll">
              <DataState
                loading={status === "loading"}
                error={status === "error" && "Não deu para carregar os pedidos. A conexão com a loja caiu."}
                onRetry={onRetry}
                empty={orders.length === 0}
                emptyTitle="Nenhum pedido nesta semana"
                emptyDescription="Quando alguém comprar, o pedido aparece aqui."
                emptyAction={<Button size="sm">Criar pedido manual</Button>}
              >
                <DataTable label="Últimos pedidos" columns={COLUMNS} rows={orders} rowKey={(o) => o.id} />
              </DataState>
            </div>
          </section>
        </Main>
        {/* No celular a navegação lateral some e vira esta barra inferior. */}
        {nav && (
          <nav className="sn-blk-tabbar" aria-label="Navegação principal">
            {NAV.map((n) => (
              <button
                key={n.key}
                type="button"
                className="sn-blk-tab"
                aria-current={section === n.key ? "page" : undefined}
                onClick={() => setSection(n.key)}
              >
                {n.icon}
                <span>{n.label}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
`})))()}var rt;function it(){return(it=e((()=>{rt=`import { Button, Card, Checkbox, TextField } from "@juninmd/sonido";
import { type FormEvent, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

export interface LoginValues {
  email: string;
  password: string;
  remember: boolean;
}

export interface LoginProps {
  /** Recebe os dados válidos. Devolva uma Promise para mostrar o carregamento no botão. */
  onSubmit?: (values: LoginValues) => void | Promise<void>;
  /** Mensagem de erro do servidor, mostrada no campo de senha. */
  error?: string;
  forgotHref?: string;
  signupHref?: string;
}

const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

/** Tela de entrada: e-mail, senha, lembrar de mim, link de cadastro e validação no envio. */
export function Login({ onSubmit, error, forgotHref = "#esqueci", signupHref = "#cadastro" }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const emailError = touched && !EMAIL.test(email) ? "Digite um e-mail válido." : undefined;
  const passError = touched && password.length < 8 ? "A senha tem pelo menos 8 caracteres." : error;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!EMAIL.test(email) || password.length < 8) return;
    setLoading(true);
    try {
      await onSubmit?.({ email, password, remember });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sn-blk">
      <div className="sn-blk-auth">
        <Card padding="lg" className="sn-blk-auth-card">
          <form className="sn-blk-form" onSubmit={submit} noValidate>
            <span className="sn-blk-brand">
              <Icon name="spark" size={22} />
            </span>
            <div>
              <h1 className="sn-blk-h">Entrar</h1>
              <p className="sn-blk-dim">Que bom te ver de novo.</p>
            </div>
            <TextField
              label="E-mail"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
            />
            <TextField
              label="Senha"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passError}
              icon={<Icon name="lock" size={16} />}
            />
            <div className="sn-blk-row">
              <Checkbox checked={remember} onChange={setRemember} label="Lembrar de mim" />
              <a className="sn-blk-link" href={forgotHref}>
                Esqueci a senha
              </a>
            </div>
            <Button type="submit" size="lg" loading={loading}>
              Entrar
            </Button>
            <p className="sn-blk-dim sn-blk-auth-foot">
              Ainda não tem conta?{" "}
              <a className="sn-blk-link" href={signupHref}>
                Criar conta
              </a>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}
`})))()}var at;function ot(){return(ot=e((()=>{at=`import { Button } from "@juninmd/sonido";
import { Icon } from "./icons";
import "./blocks.css";

export interface NotFoundProps {
  /** Link da página inicial. */
  homeHref?: string;
  /** Chamado no botão "Voltar". Sem ele, usa o histórico do navegador. */
  onBack?: () => void;
  /** Endereço que não existe, mostrado para quem procurou. */
  path?: string;
  /** Navegação no cliente para o início (seu roteador). Sem ela, o link recarrega a página. */
  onHome?: () => void;
  /** Dentro de uma casca de app (bloco \`app-shell\`): sem \`<main>\` próprio e sem ocupar a tela toda. */
  embedded?: boolean;
}

/** Página 404: explica o que houve e dá dois caminhos de volta. */
export function NotFound({ homeHref = "/", onBack, path, onHome, embedded = false }: NotFoundProps) {
  const Root = embedded ? "div" : "main";
  return (
    <div className="sn-blk">
      <Root className="sn-blk-auth" data-embedded={embedded || undefined}>
        <div className="sn-blk-center sn-blk-404">
          <p className="sn-blk-code" aria-hidden="true">
            404
          </p>
          <h1 className="sn-blk-title">Esta página não existe</h1>
          <p className="sn-blk-dim">
            {path ? (
              <>
                Não achamos <code>{path}</code>. O endereço pode ter mudado ou ter um erro de digitação.
              </>
            ) : (
              "O endereço pode ter mudado ou ter um erro de digitação."
            )}
          </p>
          <div className="sn-blk-actions">
            <Button
              href={homeHref}
              iconStart={<Icon name="home" size={16} />}
              onClick={(e) => {
                if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                onHome();
              }}
            >
              Ir para o início
            </Button>
            <Button variant="ghost" onClick={() => (onBack ? onBack() : history.back())}>
              Voltar
            </Button>
          </div>
        </div>
      </Root>
    </div>
  );
}
`})))()}var st;function ct(){return(ct=e((()=>{st=`import {
  AreaChart,
  Avatar,
  Badge,
  type Column,
  ColumnToggle,
  DataTable,
  formatBrl,
  PageHeader,
  ProgressButton,
  type ProgressButtonStatus,
  SegmentedBar,
  SegmentedControl,
  Stat,
  TextField,
} from "@juninmd/sonido";
import { useEffect, useState } from "react";
import "./blocks.css";

/** Uma pessoa da tabela da equipe. */
export interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  type: "Efetivo" | "Contrato";
}

export interface OverviewProps {
  /** Nome na saudação. */
  userName?: string;
  members?: Member[];
  /** Chamado ao pedir o arquivo; a barra do botão acompanha a Promise. */
  onExport?: () => unknown;
}

type View = "revenue" | "expenses" | "profit";
type Range = "7" | "14" | "30";

const MEMBERS: Member[] = [
  { id: "1", name: "Ana Souza", email: "ana@exemplo.com", role: "Gerente de produto", type: "Efetivo" },
  { id: "2", name: "Bruno Lima", email: "bruno@exemplo.com", role: "Designer", type: "Contrato" },
  { id: "3", name: "Carla Dias", email: "carla@exemplo.com", role: "Diretora de tecnologia", type: "Efetivo" },
  { id: "4", name: "Diego Alves", email: "diego@exemplo.com", role: "Engenheiro", type: "Efetivo" },
  { id: "5", name: "Elisa Rocha", email: "elisa@exemplo.com", role: "Marketing", type: "Contrato" },
];

/** Série diária fixa (30 dias) para o exemplo não mudar a cada render. */
const SERIES: Record<View, number[]> = {
  revenue: Array.from({ length: 30 }, (_, i) => 5200 + i * 90 + ((i * 7) % 11) * 260),
  expenses: Array.from({ length: 30 }, (_, i) => 2100 + i * 25 + ((i * 5) % 9) * 140),
  profit: [],
};
SERIES.profit = SERIES.revenue.map((v, i) => v - (SERIES.expenses[i] ?? 0));

const VIEWS: { value: View; label: string }[] = [
  { value: "revenue", label: "Receita" },
  { value: "expenses", label: "Despesas" },
  { value: "profit", label: "Lucro" },
];

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

const COLUMNS: Column<Member>[] = [
  {
    key: "name",
    label: "Pessoa",
    sort: (m) => m.name,
    render: (m) => (
      <span className="sn-blk-person">
        <Avatar name={m.name} size={32} />
        <span>
          <strong>{m.name}</strong>
          <span className="sn-blk-dim">{m.email}</span>
        </span>
      </span>
    ),
  },
  { key: "role", label: "Cargo", sort: (m) => m.role, render: (m) => m.role },
  {
    key: "type",
    label: "Vínculo",
    render: (m) => <Badge tone={m.type === "Efetivo" ? "success" : "warning"}>{m.type}</Badge>,
  },
];

/** Visão geral: saudação, período, indicadores, gráfico, origem do tráfego e tabela da equipe. */
export function Overview({ userName = "Ana", members = MEMBERS, onExport }: OverviewProps) {
  const [view, setView] = useState<View>("revenue");
  const [range, setRange] = useState<Range>("14");
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<ProgressButtonStatus>("idle");

  // Volta ao rótulo normal um tempo depois de terminar.
  useEffect(() => {
    if (status !== "done" && status !== "error") return;
    const t = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const download = async () => {
    setStatus("busy");
    try {
      await onExport?.();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const days = Number(range);
  const values = SERIES[view].slice(-days);
  const term = query.trim().toLowerCase();
  const rows = members.filter((m) => \`\${m.name} \${m.email} \${m.role}\`.toLowerCase().includes(term));

  return (
    <div className="sn-blk">
      <main className="sn-blk-dash-main">
        <PageHeader
          variant="plain"
          titleAs="h1"
          title={\`Bom dia, \${userName}\`}
          description="Resumo do negócio no período escolhido."
          actions={
            <ProgressButton
              size="sm"
              status={status}
              progress={60}
              busyLabel={() => "Gerando"}
              doneLabel="Arquivo pronto"
              onClick={download}
            >
              Baixar relatório
            </ProgressButton>
          }
        />
        <div className="sn-blk-controls">
          <SegmentedControl label="Indicador do gráfico" options={VIEWS} value={view} onChange={setView} />
          <SegmentedControl
            label="Período"
            size="sm"
            options={[
              { value: "7", label: "7 dias" },
              { value: "14", label: "14 dias" },
              { value: "30", label: "30 dias" },
            ]}
            value={range}
            onChange={setRange}
          />
        </div>
        <section className="sn-blk-kpis" aria-label="Indicadores">
          {VIEWS.map((v) => (
            <Stat
              key={v.value}
              label={v.label}
              value={sum(SERIES[v.value].slice(-days))}
              format={formatBrl}
              trend={SERIES[v.value].slice(-days)}
            />
          ))}
        </section>
        <div className="sn-blk-split">
          <section className="sn-blk-panel" aria-labelledby="sn-blk-perf">
            <h2 className="sn-blk-h" id="sn-blk-perf">
              Desempenho
            </h2>
            <AreaChart
              label={\`\${VIEWS.find((v) => v.value === view)?.label} por dia\`}
              labels={values.map((_, i) => \`Dia \${30 - days + i + 1}\`)}
              series={[{ name: VIEWS.find((v) => v.value === view)?.label ?? "", values }]}
              format={(n) => \`\${Math.round(n / 1000)} mil\`}
              height={220}
            />
          </section>
          <section className="sn-blk-panel" aria-labelledby="sn-blk-source">
            <h2 className="sn-blk-h" id="sn-blk-source">
              Origem das visitas
            </h2>
            <p className="sn-blk-dim">231.856 sessões</p>
            <SegmentedBar
              label="Origem das visitas"
              legend
              segments={[
                { label: "Busca", value: 54, tone: "accent" },
                { label: "Anúncios", value: 31, tone: "aqua" },
                { label: "Indicação", value: 15, tone: "gold" },
              ]}
            />
          </section>
        </div>
        <section className="sn-blk-panel" aria-labelledby="sn-blk-team">
          <h2 className="sn-blk-h" id="sn-blk-team">
            Equipe ({members.length})
          </h2>
          <div className="sn-blk-toolbar">
            <TextField
              label="Filtrar pessoas"
              hideLabel
              compact
              type="search"
              placeholder="Filtrar por nome ou cargo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <ColumnToggle
              columns={[
                { key: "name", label: "Pessoa" },
                { key: "role", label: "Cargo" },
                { key: "type", label: "Vínculo" },
              ]}
              hiddenColumns={hidden}
              onChange={setHidden}
            />
          </div>
          <div className="sn-blk-scroll">
            <DataTable
              label="Equipe"
              columns={COLUMNS}
              hiddenColumns={hidden}
              rows={rows}
              rowKey={(m) => m.id}
              empty="Ninguém com esse nome ou cargo."
            />
          </div>
        </section>
      </main>
    </div>
  );
}
`})))()}var lt;function ut(){return(ut=e((()=>{lt=`import { Badge, Button, Card, formatBrl, Tabs } from "@juninmd/sonido";
import { useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

/** Um plano da tabela de preços. */
export interface PricingPlan {
  name: string;
  description: string;
  /** Preço mensal em reais. 0 = grátis. */
  monthly: number;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface PricingProps {
  plans?: PricingPlan[];
  /** Desconto do plano anual, de 0 a 1. Padrão: 0,2 (2 meses grátis, arredondando). */
  yearlyDiscount?: number;
  onChoose?: (plan: PricingPlan, cycle: "monthly" | "yearly") => void;
}

const PLANS: PricingPlan[] = [
  {
    name: "Grátis",
    description: "Para testar a ideia.",
    monthly: 0,
    features: ["1 projeto", "Até 100 pedidos por mês", "Pix e boleto"],
    cta: "Começar grátis",
  },
  {
    name: "Pro",
    description: "Para quem já vende todo dia.",
    monthly: 49.9,
    features: ["Projetos ilimitados", "Pedidos ilimitados", "Relatórios e exportação", "Suporte no chat"],
    cta: "Assinar o Pro",
    highlight: true,
  },
  {
    name: "Empresa",
    description: "Para times e várias lojas.",
    monthly: 199,
    features: ["Tudo do Pro", "Usuários e permissões", "SSO e auditoria", "Gerente de conta"],
    cta: "Falar com vendas",
  },
];

/** Tabela de preços com ciclo mensal ou anual, plano em destaque e lista do que cada um inclui. */
export function Pricing({ plans = PLANS, yearlyDiscount = 0.2, onChoose }: PricingProps) {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  const price = (p: PricingPlan) => (cycle === "yearly" ? p.monthly * (1 - yearlyDiscount) : p.monthly);

  return (
    <div className="sn-blk">
      <div className="sn-blk-pricing">
        <header className="sn-blk-center">
          <h1 className="sn-blk-title">Um plano para cada fase</h1>
          <p className="sn-blk-dim">Comece grátis. Mude de plano quando quiser, sem multa.</p>
          <Tabs
            label="Ciclo de cobrança"
            variant="pill"
            value={cycle}
            onChange={setCycle}
            items={[
              { key: "monthly", label: "Mensal" },
              { key: "yearly", label: "Anual", badge: \`-\${Math.round(yearlyDiscount * 100)}%\` },
            ]}
          />
        </header>
        <ul className="sn-blk-plans">
          {plans.map((p) => (
            <li key={p.name}>
              <Card padding="lg" className={p.highlight ? "sn-blk-plan sn-blk-plan-hot" : "sn-blk-plan"}>
                <div className="sn-blk-stack">
                  <div className="sn-blk-row">
                    <h2 className="sn-blk-h">{p.name}</h2>
                    {p.highlight && <Badge tone="accent">Mais escolhido</Badge>}
                  </div>
                  <p className="sn-blk-dim">{p.description}</p>
                  <p className="sn-blk-price">
                    <strong>{formatBrl(price(p))}</strong>
                    <span className="sn-blk-dim">/mês</span>
                  </p>
                  <p className="sn-blk-dim sn-blk-note">
                    {p.monthly === 0
                      ? "Grátis para sempre, sem cartão."
                      : cycle === "yearly"
                        ? \`\${formatBrl(price(p) * 12)} cobrados por ano\`
                        : "Cobrado todo mês"}
                  </p>
                  <Button variant={p.highlight ? "primary" : "secondary"} onClick={() => onChoose?.(p, cycle)}>
                    {p.cta}
                  </Button>
                  <ul className="sn-blk-features">
                    {p.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={16} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
`})))()}var dt;function ft(){return(ft=e((()=>{dt=`import {
  Button,
  Card,
  ConfirmButton,
  PageHeader,
  Select,
  Switch,
  Tabs,
  TextField,
  ThemeSwitcher,
} from "@juninmd/sonido";
import { useState } from "react";
import "./blocks.css";

export interface SettingsProps {
  /** Chamado ao salvar o perfil. */
  onSave?: (profile: { name: string; email: string; language: string }) => void;
  onDeleteAccount?: () => void;
}

type Tab = "profile" | "notifications" | "appearance";

/** Configurações da conta em abas: perfil, notificações, aparência (8 temas) e zona de perigo. */
export function Settings({ onSave, onDeleteAccount }: SettingsProps) {
  const [tab, setTab] = useState<Tab>("profile");
  const [name, setName] = useState("Antonia Lima");
  const [email, setEmail] = useState("antonia@exemplo.com");
  const [language, setLanguage] = useState("pt-BR");
  const [notify, setNotify] = useState({ email: true, push: false, weekly: true });
  const [theme, setTheme] = useState(
    () => (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme")) || "dark",
  );

  return (
    <div className="sn-blk">
      <div className="sn-blk-settings">
        <PageHeader variant="plain" titleAs="h1" title="Configurações" description="Sua conta, avisos e aparência." />
        <Tabs
          label="Seções das configurações"
          value={tab}
          onChange={setTab}
          items={[
            { key: "profile", label: "Perfil" },
            { key: "notifications", label: "Notificações" },
            { key: "appearance", label: "Aparência" },
          ]}
        />
        {tab === "profile" && (
          <Card padding="lg">
            <form
              className="sn-blk-stack"
              onSubmit={(e) => {
                e.preventDefault();
                onSave?.({ name, email, language });
              }}
            >
              <div className="sn-blk-fields">
                <TextField label="Nome" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                <TextField
                  label="E-mail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <div className="sn-blk-field-wide">
                  <Select
                    label="Idioma"
                    value={language}
                    onChange={setLanguage}
                    options={[
                      { value: "pt-BR", label: "Português (Brasil)" },
                      { value: "en-US", label: "English" },
                      { value: "es", label: "Español" },
                    ]}
                  />
                </div>
              </div>
              <div className="sn-blk-end">
                <Button type="submit">Salvar perfil</Button>
              </div>
            </form>
          </Card>
        )}
        {tab === "notifications" && (
          <Card padding="lg">
            <div className="sn-blk-stack">
              <Switch
                checked={notify.email}
                onChange={(v) => setNotify({ ...notify, email: v })}
                label="E-mail"
                description="Pedidos, pagamentos e segurança."
              />
              <Switch
                checked={notify.push}
                onChange={(v) => setNotify({ ...notify, push: v })}
                label="Push no celular"
                description="Avisos na hora, até com o app fechado."
              />
              <Switch
                checked={notify.weekly}
                onChange={(v) => setNotify({ ...notify, weekly: v })}
                label="Resumo semanal"
                description="Toda segunda, às 9h."
              />
            </div>
          </Card>
        )}
        {tab === "appearance" && (
          <Card padding="lg">
            <div className="sn-blk-stack">
              <p className="sn-blk-dim">Escolha um dos 8 temas. A cor muda na hora, em toda a tela.</p>
              <ThemeSwitcher value={theme} onChange={setTheme} />
            </div>
          </Card>
        )}
        <Card padding="lg" className="sn-blk-danger">
          <div className="sn-blk-row">
            <div>
              <h2 className="sn-blk-h">Excluir conta</h2>
              <p className="sn-blk-dim">Apaga seus dados para sempre. Não dá para desfazer.</p>
            </div>
            <ConfirmButton
              variant="danger"
              ask="Excluir de vez?"
              confirmLabel="Excluir"
              onConfirm={() => onDeleteAccount?.()}
            >
              Excluir conta
            </ConfirmButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
`})))()}var V,pt,H,U,W,G,K,q,J,Y,X,Z,Q,$,mt;function ht(){return(ht=e((()=>{pe(),Ce(),Ne(),Ie(),Re(),We(),Je(),Xe(),Qe(),et(),nt(),it(),ot(),ct(),ut(),ft(),V=E(),pt={title:`Blocos/Telas prontas`,parameters:{layout:`fullscreen`,docs:{description:{component:"Telas inteiras feitas só com componentes do Sonido. Copie para o seu projeto com `npx @juninmd/sonido add <bloco>`: o código vira seu, para editar à vontade, e segue os 8 temas, o idioma e o RTL do `SonidoProvider`."}}}},H=(e,t,n)=>({render:n,parameters:{docs:{description:{story:`\`npx @juninmd/sonido add ${e}\``},source:{code:t,language:`tsx`}}}}),U=H(`dashboard`,tt,()=>(0,V.jsx)(we,{})),W=H(`dashboard`,tt,()=>(0,V.jsx)(we,{status:`error`})),G=H(`dashboard`,tt,()=>(0,V.jsx)(we,{status:`loading`})),K=H(`overview`,st,()=>(0,V.jsx)(ze,{})),q=H(`login`,rt,()=>(0,V.jsx)(Pe,{})),J=H(`checkout-pix`,Ze,()=>(0,V.jsx)(de,{})),Y=H(`settings`,dt,()=>(0,V.jsx)(Ye,{})),X=H(`customers`,$e,()=>(0,V.jsx)(me,{})),Z=H(`pricing`,lt,()=>(0,V.jsx)(Ge,{})),Q=H(`customers`,$e,()=>(0,V.jsx)(me,{status:`error`})),$=H(`not-found`,at,()=>(0,V.jsx)(Le,{path:`/loja/produto-antigo`})),U.__docgenInfo={description:``,methods:[],displayName:`Painel`},W.__docgenInfo={description:``,methods:[],displayName:`PainelErro`},G.__docgenInfo={description:``,methods:[],displayName:`PainelCarregando`},K.__docgenInfo={description:``,methods:[],displayName:`VisaoGeral`},q.__docgenInfo={description:``,methods:[],displayName:`Entrar`},J.__docgenInfo={description:``,methods:[],displayName:`CheckoutComPix`},Y.__docgenInfo={description:``,methods:[],displayName:`Configuracoes`},X.__docgenInfo={description:``,methods:[],displayName:`Clientes`},Z.__docgenInfo={description:``,methods:[],displayName:`Precos`},Q.__docgenInfo={description:``,methods:[],displayName:`ClientesComErro`},$.__docgenInfo={description:``,methods:[],displayName:`Pagina404`},mt=[`Painel`,`PainelErro`,`PainelCarregando`,`VisaoGeral`,`Entrar`,`CheckoutComPix`,`Configuracoes`,`Clientes`,`Precos`,`ClientesComErro`,`Pagina404`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`story("dashboard", dashboardSrc, () => <Dashboard />)`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`story("dashboard", dashboardSrc, () => <Dashboard status="error" />)`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`story("dashboard", dashboardSrc, () => <Dashboard status="loading" />)`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`story("overview", overviewSrc, () => <Overview />)`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`story("login", loginSrc, () => <Login />)`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`story("checkout-pix", checkoutSrc, () => <CheckoutPix />)`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`story("settings", settingsSrc, () => <Settings />)`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`story("customers", customersSrc, () => <Customers />)`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`story("pricing", pricingSrc, () => <Pricing />)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`story("customers", customersSrc, () => <Customers status="error" />)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`story("not-found", notFoundSrc, () => <NotFound path="/loja/produto-antigo" />)`,...$.parameters?.docs?.source}}}})))()}ht();export{J as CheckoutComPix,X as Clientes,Q as ClientesComErro,Y as Configuracoes,q as Entrar,$ as Pagina404,U as Painel,G as PainelCarregando,W as PainelErro,Z as Precos,K as VisaoGeral,mt as __namedExportsOrder,pt as default};