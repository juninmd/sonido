import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { EmailDraft } from "../index";

const code = `function Demo() {
  const tones = [
    {
      id: "amigavel",
      label: "Amigável",
      body: (c) =>
        [
          "Olá, " + c.name.split(" ")[0] + "!",
          "",
          "Sua assinatura renova em 5 dias no valor de R$ 8.900. Preparei a cotação com o mesmo plano e os 12 assentos atuais.",
          "",
          "Qualquer ajuste é só me responder por aqui.",
        ].join("\\n"),
    },
    {
      id: "curto",
      label: "Curto",
      body: (c) =>
        [
          "Olá, " + c.name.split(" ")[0] + ".",
          "",
          "Renovação em 5 dias: R$ 8.900. Cotação em anexo.",
        ].join("\\n"),
    },
    {
      id: "formal",
      label: "Formal",
      body: (c) =>
        [
          "Prezada(o) " + c.name + ",",
          "",
          "Informamos que o contrato vence em 5 dias. Segue em anexo a proposta de renovação no valor de R$ 8.900, nas mesmas condições vigentes.",
          "",
          "Permanecemos à disposição.",
        ].join("\\n"),
    },
  ];
  return (
    <EmailDraft
      reference="ASSIN-1182"
      account="Logística Aurora"
      amount="R$ 8.900"
      status="Renova em 5 dias"
      agent="Agente de renovação"
      contacts={[
        { name: "Jonas Weber", email: "jonas@aurora.com.br" },
        { name: "Marina Duarte", email: "marina@aurora.com.br" },
      ]}
      tones={tones}
      attachment="cotacao-renovacao.pdf"
      link={{ label: "Revisar a cotação", href: "#cotacao" }}
      onSend={() => {}}
      onDiscard={() => {}}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof EmailDraft> = {
  title: "Assistente/EmailDraft",
  component: EmailDraft,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Rascunho de e-mail do agente para revisão humana: destinatário em lista, variantes de tom que regeneram o texto, edição inline (Ctrl+Enter envia, Esc sai), anexo removível e enviar ou descartar com desfazer. Um cartão por registro pendente, em fluxos de renovação, lembretes e follow-ups.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof EmailDraft> = { render: () => <LiveExample code={code} /> };
