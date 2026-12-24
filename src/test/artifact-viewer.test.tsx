import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArtifactViewer, SonidoProvider } from "..";

const clipboard = (writeText: () => Promise<void>) => {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: vi.fn(writeText) } });
};

afterEach(() => {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
});

const versions = [
  { version: 1, label: "v1 rascunho", timestamp: "09:12" },
  { version: 2, timestamp: "10:40" },
];

describe("ArtifactViewer", () => {
  it("mostra título, tipo, versão e prévia por padrão", () => {
    const { container } = render(
      <ArtifactViewer title="Relatório" kind="html" kindLabel="HTML" version="3.1">
        <p>Prévia do artefato</p>
      </ArtifactViewer>,
    );
    const viewer = screen.getByRole("region", { name: "Relatório" });
    expect(viewer).toHaveAttribute("data-slot", "artifact-viewer");
    expect(viewer).toHaveTextContent("HTML");
    expect(viewer).toHaveTextContent("v3.1");
    expect(screen.getByRole("tab", { name: "Prévia" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Prévia" })).toHaveTextContent("Prévia do artefato");
    expect(container.querySelector(".sn-artifact-viewer__title")).toHaveTextContent("Relatório");
  });

  it("troca entre as abas de prévia e código e avisa onTabChange", () => {
    const onTabChange = vi.fn();
    const { container } = render(
      <ArtifactViewer title="Trecho" kind="code" code={"const x = 1;\nconst y = 2;"} onTabChange={onTabChange}>
        <p>Prévia</p>
      </ArtifactViewer>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Código" }));
    expect(onTabChange).toHaveBeenCalledWith("code");
    expect(screen.getByRole("tab", { name: "Código" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Código" })).toBeInTheDocument();
    expect(container.querySelector("pre code")).toHaveTextContent("const x = 1;");
    expect(screen.queryByText("Prévia", { selector: "p" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Prévia" }));
    expect(onTabChange).toHaveBeenLastCalledWith("preview");
    expect(screen.getByText("Prévia", { selector: "p" })).toBeInTheDocument();
  });

  it("respeita defaultTab e o modo controlado de aba", () => {
    const onTabChange = vi.fn();
    const { rerender } = render(
      <ArtifactViewer title="Código" kind="json" defaultTab="code" code='{"ok":true}' onTabChange={onTabChange} />,
    );
    expect(screen.getByRole("tab", { name: "Código" })).toHaveAttribute("aria-selected", "true");

    rerender(
      <ArtifactViewer title="Código" kind="json" tab="preview" code='{"ok":true}' onTabChange={onTabChange}>
        <p>Controlada</p>
      </ArtifactViewer>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Código" }));
    expect(onTabChange).toHaveBeenLastCalledWith("code");
    expect(screen.getByRole("tab", { name: "Prévia" })).toHaveAttribute("aria-selected", "true");
  });

  it("renderiza a prévia por renderPreview e mostra estado vazio sem código", () => {
    render(
      <ArtifactViewer
        title="Função"
        kind="react"
        renderPreview={() => <span>Prévia pela função</span>}
        defaultTab="code"
      >
        <span>Filho ignorado</span>
      </ArtifactViewer>,
    );
    expect(screen.getByText("Sem código para mostrar")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Prévia" }));
    expect(screen.getByText("Prévia pela função")).toBeInTheDocument();
    expect(screen.queryByText("Filho ignorado")).not.toBeInTheDocument();
  });

  it("seleciona versões e avisa onVersionChange, controlado e não controlado", () => {
    const onVersionChange = vi.fn();
    const { rerender } = render(
      <ArtifactViewer
        title="Versões"
        kind="html"
        versions={versions}
        activeVersion={1}
        onVersionChange={onVersionChange}
      />,
    );
    const select = screen.getByLabelText("Versão") as HTMLSelectElement;
    expect(select.value).toBe("1");
    expect(screen.getByRole("option", { name: "v1 rascunho · 09:12" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "v2 · 10:40" })).toBeInTheDocument();
    fireEvent.change(select, { target: { value: "2" } });
    expect(onVersionChange).toHaveBeenCalledWith(2);
    expect(select.value).toBe("1");

    rerender(<ArtifactViewer title="Versões" kind="html" versions={versions} onVersionChange={onVersionChange} />);
    const free = screen.getByLabelText("Versão") as HTMLSelectElement;
    fireEvent.change(free, { target: { value: "2" } });
    expect(free.value).toBe("2");
  });

  it("copia o código, anuncia sucesso e chama onCopy", async () => {
    clipboard(() => Promise.resolve());
    const onCopy = vi.fn();
    render(<ArtifactViewer title="Cópia" kind="html" code="<h1>Oi</h1>" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith("<h1>Oi</h1>"));
    expect(await screen.findByRole("button", { name: "Copiado" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Copiado");
  });

  it("avisa quando a área de transferência recusa", async () => {
    clipboard(() => Promise.reject(new Error("negado")));
    const onCopy = vi.fn();
    render(<ArtifactViewer title="Falha" kind="html" code="<h1>Oi</h1>" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Não foi possível copiar"));
    expect(onCopy).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
  });

  it("baixa o código e fecha pelos botões do cabeçalho", () => {
    const onDownload = vi.fn();
    const onClose = vi.fn();
    render(<ArtifactViewer title="Ações" kind="json" code='{"ok":true}' onDownload={onDownload} onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Baixar" }));
    expect(onDownload).toHaveBeenCalledWith('{"ok":true}');
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("entra e sai da tela cheia pelo botão e por Esc", () => {
    const onFullscreenChange = vi.fn();
    const { container } = render(
      <ArtifactViewer title="Tela cheia" kind="svg" onFullscreenChange={onFullscreenChange}>
        <span>Conteúdo</span>
      </ArtifactViewer>,
    );
    const viewer = container.querySelector(".sn-artifact-viewer") as HTMLElement;
    const toggle = screen.getByRole("button", { name: "Tela cheia" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(toggle);
    expect(onFullscreenChange).toHaveBeenLastCalledWith(true);
    expect(viewer).toHaveAttribute("data-fullscreen", "true");
    expect(viewer).toHaveClass("sn-artifact-viewer--fullscreen");
    expect(screen.getByRole("button", { name: "Sair da tela cheia" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onFullscreenChange).toHaveBeenLastCalledWith(false);
    expect(viewer).not.toHaveAttribute("data-fullscreen");
    expect(screen.getByRole("button", { name: "Tela cheia" })).toBeInTheDocument();
  });

  it("respeita o modo controlado de tela cheia", () => {
    const onFullscreenChange = vi.fn();
    const { container, rerender } = render(
      <ArtifactViewer title="Controlada" kind="svg" fullscreen onFullscreenChange={onFullscreenChange} />,
    );
    const viewer = container.querySelector(".sn-artifact-viewer") as HTMLElement;
    expect(viewer).toHaveAttribute("data-fullscreen", "true");
    fireEvent.click(screen.getByRole("button", { name: "Sair da tela cheia" }));
    expect(onFullscreenChange).toHaveBeenLastCalledWith(false);
    expect(viewer).toHaveAttribute("data-fullscreen", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onFullscreenChange).toHaveBeenLastCalledWith(false);
    rerender(
      <ArtifactViewer title="Controlada" kind="svg" fullscreen={false} onFullscreenChange={onFullscreenChange} />,
    );
    expect(viewer).not.toHaveAttribute("data-fullscreen");
  });

  it("segue o idioma do SonidoProvider", () => {
    render(
      <SonidoProvider locale="en-US">
        <ArtifactViewer title="Report" kind="html" versions={versions} activeVersion={1} code="<h1>Hi</h1>" />
      </SonidoProvider>,
    );
    expect(screen.getByLabelText("Version")).toHaveValue("1");
    expect(screen.getByRole("tab", { name: "Preview" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Code" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Full screen" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Code" }));
    expect(screen.getByRole("tabpanel", { name: "Code" })).toBeInTheDocument();
  });
});
