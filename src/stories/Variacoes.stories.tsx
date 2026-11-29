import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Tabs } from "../index";

const code = `const V = {
  Button: [
    ["Primário", <Button>Publicar</Button>, "<Button>Publicar</Button>"],
    ["Secundário", <Button variant="secondary">Rascunho</Button>, '<Button variant="secondary">Rascunho</Button>'],
    ["Contorno", <Button appearance="outline">Prévia</Button>, '<Button appearance="outline">Prévia</Button>'],
    ["Fantasma", <Button variant="ghost">Cancelar</Button>, '<Button variant="ghost">Cancelar</Button>'],
    ["Perigo", <Button variant="danger">Excluir</Button>, '<Button variant="danger">Excluir</Button>'],
    ["Carregando", <Button loading>Salvando</Button>, "<Button loading>Salvando</Button>"],
    ["Com ícone", <Button iconStart={<Icon name="mail" />}>Convidar</Button>, '<Button iconStart={<Mail />}>Convidar</Button>'],
    ["Só ícone", <Button size="icon" variant="secondary" aria-label="Curtir"><Icon name="heart" /></Button>, '<Button size="icon" aria-label="Curtir"><Heart /></Button>'],
    ["Como link (asChild)", <Button asChild variant="secondary"><a href="#docs">Docs</a></Button>, '<Button asChild><Link href="/docs">Docs</Link></Button>'],
  ],
  Badge: [
    ["Tons", <><Badge tone="accent">ação</Badge> <Badge tone="violet">foco</Badge> <Badge tone="aqua">progresso</Badge> <Badge tone="gold">destaque</Badge></>, '<Badge tone="aqua">progresso</Badge>'],
    ["Status com ponto", <><Badge tone="success" dot>Online</Badge> <Badge tone="warning" dot>Lento</Badge> <Badge tone="danger" dot>Fora</Badge></>, '<Badge tone="success" dot>Online</Badge>'],
    ["Sólido", <Badge tone="info" appearance="solid">v2.12</Badge>, '<Badge tone="info" appearance="solid">v2.12</Badge>'],
    ["Ao vivo", <Badge tone="danger" live>Ao vivo</Badge>, '<Badge tone="danger" live>Ao vivo</Badge>'],
  ],
  TextField: [
    ["Padrão", <TextField label="Nome" placeholder="Seu nome" />, '<TextField label="Nome" />'],
    ["Com ícone", <TextField label="Buscar" icon={<Icon name="search" />} placeholder="Buscar faixas" />, '<TextField label="Buscar" icon={<Search />} />'],
    ["Com erro", <TextField label="E-mail" defaultValue="antonio@" error="Digite um e-mail válido" />, '<TextField label="E-mail" error="Digite um e-mail válido" />'],
    ["Com dica", <TextField label="Usuário" hint="Só letras e números" />, '<TextField label="Usuário" hint="Só letras e números" />'],
    ["Desabilitado", <TextField label="Plano" defaultValue="Pro" disabled />, '<TextField label="Plano" disabled />'],
  ],
  Card: [
    ["Com mídia", <Card padding="md"><Card.Media height={64} /><Card.Header><Card.Title>Brasa lenta</Card.Title><Card.Description>Coral & Violeta</Card.Description></Card.Header></Card>, "<Card><Card.Media /><Card.Header>…</Card.Header></Card>"],
    ["Com rodapé", <Card surface="solid"><Card.Body>Convite para o time</Card.Body><Card.Footer><Button size="sm" variant="ghost">Recusar</Button><Button size="sm">Aceitar</Button></Card.Footer></Card>, "<Card><Card.Body /><Card.Footer /></Card>"],
    ["Interativo", <Card interactive>Passe o mouse</Card>, "<Card interactive>…</Card>"],
    ["Inclinação 3D", <Card tilt>Mova o ponteiro</Card>, "<Card tilt>…</Card>"],
  ],
};

function Demo() {
  const [tab, setTab] = useState("Button");
  const [copied, setCopied] = useState("");
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Tabs
        label="Componente"
        variant="pill"
        value={tab}
        onChange={setTab}
        items={Object.keys(V).map((k) => ({ key: k, label: k + " · " + V[k].length }))}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {V[tab].map(([label, el, snippet]) => (
          <div
            key={label}
            style={{ border: "1px solid var(--sn-color-border)", borderRadius: "var(--sn-radius)", overflow: "hidden" }}
          >
            <div style={{ minHeight: 110, display: "grid", placeItems: "center", padding: 16, background: "var(--sn-color-bg)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", width: "100%" }}>{el}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px" }}>
              <b style={{ fontSize: 13 }}>{label}</b>
              <Button
                size="xs"
                variant="ghost"
                onClick={() => {
                  navigator.clipboard?.writeText(snippet);
                  setCopied(label);
                }}
              >
                {copied === label ? "Copiado" : "Copiar"}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Tabs> = {
  title: "Guias/Variações",
  component: Tabs,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Galeria de variações prontas por componente: escolha a aba, veja cada variação nos 8 temas (barra de temas do Storybook) e copie o código dela.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Tabs> = { render: () => <LiveExample code={code} /> };
