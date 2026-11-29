# Blocos

Telas prontas do Sonido. Copie com `npx @juninmd/sonido add <bloco>`: o arquivo vai para `src/blocks` e passa a ser seu.

As imagens abaixo são as referências da regressão visual (`visual/__screenshots__`), geradas no CI na imagem oficial do Playwright. Qualquer mudança de layout num bloco quebra o job `visual`.

| Bloco          | Escuro                                                         | Claro                                                           | Celular (390px)                                                  |
| -------------- | -------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------- |
| `dashboard`    | ![](../visual/__screenshots__/bloco-painel-dark.png)           | ![](../visual/__screenshots__/bloco-painel-light.png)           | ![](../visual/__screenshots__/bloco-painel-mobile.png)           |
| `login`        | ![](../visual/__screenshots__/bloco-entrar-dark.png)           | ![](../visual/__screenshots__/bloco-entrar-light.png)           | ![](../visual/__screenshots__/bloco-entrar-mobile.png)           |
| `checkout-pix` | ![](../visual/__screenshots__/bloco-checkout-com-pix-dark.png) | ![](../visual/__screenshots__/bloco-checkout-com-pix-light.png) | ![](../visual/__screenshots__/bloco-checkout-com-pix-mobile.png) |
| `settings`     | ![](../visual/__screenshots__/bloco-configuracoes-dark.png)    | ![](../visual/__screenshots__/bloco-configuracoes-light.png)    | ![](../visual/__screenshots__/bloco-configuracoes-mobile.png)    |

No celular, o painel esconde a navegação lateral: ligue a navegação do seu app (por exemplo, o `Dock`) no lugar dela.
