import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ProfileMenu } from "../index";

const code = `function Demo() {
  return (
    <ProfileMenu
      name="Lena Hartmann"
      email="lena.hartmann@empresa.com.br"
      items={[
        { id: "conta", label: "Minha conta", icon: <Icon name="user" size={17} /> },
        { id: "notificacoes", label: "Notificações", icon: <Icon name="star" size={17} />, badge: 3 },
        { id: "config", label: "Configurações", icon: <Icon name="gear" size={17} /> },
        { id: "sair", label: "Sair", icon: <Icon name="home" size={17} /> },
      ]}
      setup={{ done: 3, total: 5, next: "Adicionar uma foto de perfil", onContinue: () => {} }}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ProfileMenu> = {
  title: "Navegação/ProfileMenu",
  component: ProfileMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `O cartão atrás do avatar no cabeçalho: quem entrou, o progresso de completar o perfil com o próximo passo e as ações da conta em papel de menu (setas movem, Home e End pulam). Para menus longos com submenus, use o \`DropdownMenu\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ProfileMenu> = { render: () => <LiveExample code={code} /> };
