import { type Command, CommandPalette } from "@sonido/CommandPalette";
import { useEffect, useMemo, useState } from "react";
import type { SearchItem } from "../lib/search";

let pending: Promise<SearchItem[]> | undefined;
const loadIndex = (base: string) => {
  pending ??= fetch(`${base}search.json`)
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => {
      pending = undefined;
      return [];
    });
  return pending;
};

/** Busca do site (⌘K / Ctrl+K) com a própria `CommandPalette` do Sonido. O índice só baixa quando precisa. */
export default function Search({ base }: { base: string }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<SearchItem[] | null>(null);
  useEffect(() => {
    if (open && !items) loadIndex(base).then(setItems);
  }, [open, items, base]);
  const commands = useMemo<Command[]>(
    () =>
      (items ?? []).map((i) => ({
        id: i.id,
        label: i.label,
        group: i.group,
        hint: i.hint,
        keywords: i.keywords,
        run: () => {
          window.location.href = `${base}${i.path}`;
        },
      })),
    [items, base],
  );
  // Decide o atalho só no cliente: o HTML do build é o mesmo para todos.
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.userAgent)), []);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 48rem), (pointer: coarse)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <>
      <button
        type="button"
        className="site-search"
        onClick={() => setOpen(true)}
        onPointerEnter={() => loadIndex(base)}
        onFocus={() => loadIndex(base)}
        aria-haspopup="dialog"
        aria-label="Buscar na documentação"
        aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="site-search__label" aria-hidden="true">
          Buscar
        </span>{" "}
        <span className="site-search__kbd" aria-hidden="true">
          {mac ? "⌘K" : "Ctrl K"}
        </span>
      </button>
      <CommandPalette
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        commands={commands}
        limit={12}
        placeholder={compact ? "Buscar componentes" : "Buscar componente, bloco, utilitário…"}
        emptyText={(q) => (items ? `Nada encontrado para “${q}”.` : "Carregando o índice…")}
      />
    </>
  );
}
