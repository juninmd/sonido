# Migração: React 19 obrigatório (3.0)

**O que mudou**

- `peerDependencies` passou de `react >= 18` para `react >= 19` (e `react-dom`).
- Os primitivos `Button`, `Container`, `Grid`, `GridItem`, `PageHeader`, `ScrollArea`, `Section`, `Stack`, `Surface`, `Text`, `VisuallyHidden` e o `Slot` (base do `asChild`) deixaram de usar `forwardRef`: `ref` é uma prop comum, como no React 19.

**O que fazer**

1. Atualize `react` e `react-dom` para 19 ou superior.
2. Nada muda no uso de `ref`: `<Button ref={ref} />`, `<Stack ref={ref} />` e `asChild` continuam funcionando.
3. Se você tipava `React.ForwardRefExoticComponent<typeof Button>`, use `React.ComponentProps<typeof Button>`.

**Fica em 2.x** quem precisa de React 18: `npm i @juninmd/sonido@2`.
