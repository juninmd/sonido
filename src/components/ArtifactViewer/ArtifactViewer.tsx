import { type ChangeEvent, type HTMLAttributes, type ReactNode, useCallback, useEffect, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/useCopy";
import { Badge } from "../Badge";
import { CodeBlock } from "../CodeBlock";
import { SonidoIcon } from "../SonidoIcon";
import { useSonido } from "../SonidoProvider";
import { type SubTabItem, SubTabs } from "../SubTabs";
import "./ArtifactViewer.css";

export type ArtifactViewerTab = "preview" | "code";

export interface ArtifactVersion {
  version: number;
  label?: string;
  timestamp?: string;
}

export interface ArtifactViewerProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "onCopy"> {
  /** Título do artefato no cabeçalho. */
  title: ReactNode;
  /** Tipo do artefato, ex.: `html`, `svg`, `markdown`, `mermaid`, `react`, `code`, `json` ou `chart`. */
  kind: string;
  /** Rótulo legível do tipo; sem ele, mostra `kind`. */
  kindLabel?: string;
  /** Versão atual quando não há seletor de versões. */
  version?: number | string;
  /** Versões disponíveis para o seletor do cabeçalho. */
  versions?: ArtifactVersion[];
  /** Versão selecionada (controlado). */
  activeVersion?: number;
  onVersionChange?: (version: number) => void;
  /** Aba inicial no modo não controlado. Padrão `preview`. */
  defaultTab?: ArtifactViewerTab;
  /** Aba atual (controlado). */
  tab?: ArtifactViewerTab;
  onTabChange?: (tab: ArtifactViewerTab) => void;
  /** Prévia renderizada pela função; vence `children`. */
  renderPreview?: () => ReactNode;
  /** Conteúdo da aba de prévia quando `renderPreview` não é passado. */
  children?: ReactNode;
  /** Código-fonte exibido na aba de código e copiado/baixado pelas ações. */
  code?: string;
  /** Linguagem do código; padrão: `kind`. */
  language?: string;
  /** Nome do arquivo ao baixar o código. */
  filename?: string;
  /** Começa em tela cheia (não controlado). */
  defaultFullscreen?: boolean;
  /** Tela cheia controlada. */
  fullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
  /** Chamado depois de copiar o código com sucesso. */
  onCopy?: (code: string) => void;
  /** Chamado ao baixar; sem ele, o componente baixa o código como arquivo. */
  onDownload?: (code: string) => void;
  onClose?: () => void;
  className?: string;
}

const EXTENSIONS: Record<string, string> = {
  html: "html",
  svg: "svg",
  markdown: "md",
  mermaid: "mmd",
  react: "tsx",
  code: "txt",
  json: "json",
  chart: "svg",
};

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

function ShrinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
    </svg>
  );
}

/** Moldura genérica para ver um artefato: cabeçalho com versões e abas, prévia, código, cópia, download e tela cheia. */
export function ArtifactViewer({
  title,
  kind,
  kindLabel,
  version,
  versions,
  activeVersion,
  onVersionChange,
  defaultTab = "preview",
  tab,
  onTabChange,
  renderPreview,
  children,
  code,
  language,
  filename,
  defaultFullscreen = false,
  fullscreen,
  onFullscreenChange,
  onCopy,
  onDownload,
  onClose,
  className,
  ...rest
}: ArtifactViewerProps) {
  const { messages } = useSonido();
  const titleId = useId();
  const panelId = useId();
  const [innerTab, setInnerTab] = useState<ArtifactViewerTab>(defaultTab);
  const [innerVersion, setInnerVersion] = useState<number | undefined>(
    activeVersion ?? versions?.[0]?.version ?? (typeof version === "number" ? version : undefined),
  );
  const [innerFullscreen, setInnerFullscreen] = useState(defaultFullscreen);
  const { state, copy } = useCopy();
  const source = code ?? "";
  const currentTab = tab ?? innerTab;
  const hasVersions = !!versions && versions.length > 0;
  const currentVersion = activeVersion ?? innerVersion ?? versions?.[0]?.version;
  const isFullscreen = fullscreen ?? innerFullscreen;
  const copied = state === "copied";
  const announce = copied ? messages.copied : state === "failed" ? messages.copyFailed : "";
  const preview = renderPreview ? renderPreview() : children;

  const setFs = useCallback(
    (next: boolean) => {
      if (fullscreen === undefined) setInnerFullscreen(next);
      onFullscreenChange?.(next);
    },
    [fullscreen, onFullscreenChange],
  );

  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setFs(false);
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [isFullscreen, setFs]);

  const handleTab = (next: ArtifactViewerTab) => {
    if (tab === undefined) setInnerTab(next);
    onTabChange?.(next);
  };

  const handleVersion = (event: ChangeEvent<HTMLSelectElement>) => {
    const next = Number(event.target.value);
    if (Number.isNaN(next)) return;
    if (activeVersion === undefined) setInnerVersion(next);
    onVersionChange?.(next);
  };

  const handleCopy = async () => {
    const ok = await copy(source);
    if (ok) onCopy?.(source);
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload(source);
      return;
    }
    if (typeof document === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
      return;
    }
    const blob = new Blob([source], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename ?? `artifact.${EXTENSIONS[kind.toLowerCase()] ?? "txt"}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const tabItems: SubTabItem<ArtifactViewerTab>[] = [
    { key: "preview", label: messages.preview },
    { key: "code", label: messages.formats.code },
  ];
  const copyLabel = copied ? messages.copied : messages.copy;
  const fullscreenLabel = isFullscreen ? messages.video.exitFullscreen : messages.video.fullscreen;
  const staticVersion = version !== undefined && version !== "" ? version : undefined;

  return (
    <section
      data-slot="artifact-viewer"
      aria-labelledby={titleId}
      {...rest}
      data-fullscreen={isFullscreen ? "true" : undefined}
      className={cx("sn-artifact-viewer", isFullscreen && "sn-artifact-viewer--fullscreen", className)}
    >
      <header className="sn-artifact-viewer__header">
        <div className="sn-artifact-viewer__identity">
          <div className="sn-artifact-viewer__heading">
            <h2 id={titleId} className="sn-artifact-viewer__title">
              {title}
            </h2>
            <Badge tone="neutral" className="sn-artifact-viewer__kind">
              {kindLabel ?? kind}
            </Badge>
          </div>
          {(hasVersions || staticVersion !== undefined) && (
            <div className="sn-artifact-viewer__meta">
              {hasVersions ? (
                <label className="sn-artifact-viewer__version-select">
                  <span className="sn-visually-hidden">{messages.artifact.version}</span>
                  <select value={currentVersion ?? ""} onChange={handleVersion}>
                    {versions.map((item) => (
                      <option key={item.version} value={item.version}>
                        {item.label ?? `v${item.version}`}
                        {item.timestamp ? ` · ${item.timestamp}` : ""}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <span className="sn-artifact-viewer__version">v{staticVersion}</span>
              )}
            </div>
          )}
        </div>
        <div className="sn-artifact-viewer__toolbar">
          <SubTabs label={messages.artifact.tabs} items={tabItems} value={currentTab} onChange={handleTab} />
          <div className="sn-artifact-viewer__actions">
            <button
              type="button"
              className="sn-artifact-viewer__btn"
              aria-label={copyLabel}
              title={copyLabel}
              onClick={handleCopy}
            >
              <SonidoIcon name={copied ? "check" : "copy"} size={16} />
            </button>
            <button
              type="button"
              className="sn-artifact-viewer__btn"
              aria-label={messages.artifact.download}
              title={messages.artifact.download}
              onClick={handleDownload}
            >
              <SonidoIcon name="download" size={16} />
            </button>
            <button
              type="button"
              className="sn-artifact-viewer__btn"
              aria-label={fullscreenLabel}
              title={fullscreenLabel}
              aria-pressed={isFullscreen}
              onClick={() => setFs(!isFullscreen)}
            >
              {isFullscreen ? <ShrinkIcon /> : <ExpandIcon />}
            </button>
            <button
              type="button"
              className="sn-artifact-viewer__btn"
              aria-label={messages.close}
              title={messages.close}
              onClick={() => onClose?.()}
            >
              <SonidoIcon name="close" size={16} />
            </button>
          </div>
        </div>
      </header>
      <div className="sn-artifact-viewer__stage">
        {currentTab === "preview" ? (
          <div
            id={`${panelId}-preview`}
            role="tabpanel"
            aria-label={messages.preview}
            className="sn-artifact-viewer__preview"
          >
            {preview}
          </div>
        ) : (
          <div
            id={`${panelId}-code`}
            role="tabpanel"
            aria-label={messages.formats.code}
            className="sn-artifact-viewer__code"
          >
            {source ? (
              <CodeBlock code={source} language={language ?? kind} showLineNumbers wrap copyable={false} />
            ) : (
              <p className="sn-artifact-viewer__empty">{messages.artifact.noCode}</p>
            )}
          </div>
        )}
      </div>
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </section>
  );
}
