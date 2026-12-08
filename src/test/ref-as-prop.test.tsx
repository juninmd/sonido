import { render } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Button, Container, Grid, PageHeader, ScrollArea, Section, Stack, Surface, Text, VisuallyHidden } from "..";

// React 19: `ref` é prop comum; os primitivos não usam mais forwardRef.
describe("ref como prop (React 19)", () => {
  it.each([
    ["Button", (ref: React.Ref<HTMLButtonElement>) => <Button ref={ref}>x</Button>, "BUTTON"],
    ["Container", (ref: React.Ref<HTMLElement>) => <Container ref={ref}>x</Container>, "DIV"],
    ["Grid", (ref: React.Ref<HTMLElement>) => <Grid ref={ref}>x</Grid>, "DIV"],
    ["Stack", (ref: React.Ref<HTMLElement>) => <Stack ref={ref}>x</Stack>, "DIV"],
    ["Section", (ref: React.Ref<HTMLElement>) => <Section ref={ref}>x</Section>, "SECTION"],
    ["Text", (ref: React.Ref<HTMLElement>) => <Text ref={ref}>x</Text>, "SPAN"],
    ["VisuallyHidden", (ref: React.Ref<HTMLElement>) => <VisuallyHidden ref={ref}>x</VisuallyHidden>, "SPAN"],
    ["Surface", (ref: React.Ref<HTMLDivElement>) => <Surface ref={ref}>x</Surface>, "DIV"],
    [
      "ScrollArea",
      (ref: React.Ref<HTMLDivElement>) => (
        <ScrollArea ref={ref} label="área">
          x
        </ScrollArea>
      ),
      "DIV",
    ],
    ["PageHeader", (ref: React.Ref<HTMLElement>) => <PageHeader ref={ref} title="t" />, "SECTION"],
  ] as const)("%s entrega a ref ao elemento raiz", (_name, make, tag) => {
    const ref = createRef<never>();
    render(make(ref as never));
    expect((ref.current as unknown as HTMLElement).tagName).toBe(tag);
  });

  it("asChild combina a ref do consumidor com a do filho", () => {
    const outer = createRef<HTMLAnchorElement>();
    const inner = createRef<HTMLAnchorElement>();
    render(
      <Button asChild ref={outer as never}>
        <a ref={inner} href="/x">
          abrir a documentação
        </a>
      </Button>,
    );
    expect(outer.current?.tagName).toBe("A");
    expect(inner.current).toBe(outer.current);
  });
});
