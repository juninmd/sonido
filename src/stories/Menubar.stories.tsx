import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Menubar } from "../index";

const code = `function Demo() {
  const [last, setLast] = useState("nada ainda");
  const [wrap, setWrap] = useState(true);
  const [density, setDensity] = useState("confortavel");
  const pick = (label) => () => setLast(label);
  return (
    <Stack gap="md">
      <Menubar>
        <Menubar.Menu value="arquivo">
          <Menubar.Trigger>Arquivo</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item onSelect={pick("Novo")}>
              Novo
              <Menubar.Shortcut>⌘N</Menubar.Shortcut>
            </Menubar.Item>
            <Menubar.Item onSelect={pick("Abrir")}>Abrir</Menubar.Item>
            <Menubar.Separator />
            <Menubar.Sub>
              <Menubar.SubTrigger>Exportar como</Menubar.SubTrigger>
              <Menubar.SubContent>
                <Menubar.Item onSelect={pick("PDF")}>PDF</Menubar.Item>
                <Menubar.Item onSelect={pick("Markdown")}>Markdown</Menubar.Item>
              </Menubar.SubContent>
            </Menubar.Sub>
            <Menubar.Separator />
            <Menubar.Item onSelect={pick("Salvar")}>
              Salvar
              <Menubar.Shortcut>⌘S</Menubar.Shortcut>
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="editar">
          <Menubar.Trigger>Editar</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item onSelect={pick("Desfazer")}>Desfazer</Menubar.Item>
            <Menubar.Item onSelect={pick("Refazer")}>Refazer</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="ver">
          <Menubar.Trigger>Ver</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.CheckboxItem checked={wrap} onCheckedChange={setWrap}>
              Quebrar linha
            </Menubar.CheckboxItem>
            <Menubar.Separator />
            <Menubar.RadioGroup value={density} onValueChange={setDensity}>
              <Menubar.RadioItem value="confortavel">Confortável</Menubar.RadioItem>
              <Menubar.RadioItem value="compacta">Compacta</Menubar.RadioItem>
            </Menubar.RadioGroup>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Menubar> = {
  title: "Navegação/Menubar",
  component: Menubar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Barra de menus (`role=menubar`). Setas esquerda e direita trocam de menu e abrem o vizinho; com um menu aberto, o hover troca para outro título. Esc fecha e devolve o foco ao título.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Menubar> = { render: () => <LiveExample code={code} /> };
