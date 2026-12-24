import { useEffect, useRef } from "react";

/** Plataforma usada para interpretar `mod` e desenhar as teclas. `auto` lê o navegador. */
export type ShortcutPlatform = "auto" | "mac" | "pc";

export interface ShortcutKey {
  /** Texto mostrado dentro da tecla. */
  display: string;
  /** Nome falado por leitores de tela. */
  label: string;
}

export interface ParsedShortcut {
  keys: ShortcutKey[];
  mod: boolean;
  ctrl: boolean;
  meta: boolean;
  alt: boolean;
  shift: boolean;
  /** Tecla principal em minúsculas, comparável com `KeyboardEvent.key`, ou `null` se só há modificadores. */
  key: string | null;
}

type Modifier = "mod" | "meta" | "ctrl" | "alt" | "shift";

const MODIFIERS: Record<string, Modifier> = {
  mod: "mod",
  cmd: "meta",
  command: "meta",
  meta: "meta",
  ctrl: "ctrl",
  control: "ctrl",
  alt: "alt",
  option: "alt",
  opt: "alt",
  shift: "shift",
};

const MODIFIER_LOOKS: Record<Modifier, { mac: string; pc: string; label: string; macLabel?: string }> = {
  mod: { mac: "⌘", pc: "Ctrl", label: "Control", macLabel: "Command" },
  meta: { mac: "⌘", pc: "Meta", label: "Meta", macLabel: "Command" },
  ctrl: { mac: "⌃", pc: "Ctrl", label: "Control" },
  alt: { mac: "⌥", pc: "Alt", label: "Alt", macLabel: "Option" },
  shift: { mac: "⇧", pc: "Shift", label: "Shift" },
};

const KEY_ALIASES: Record<string, string> = {
  return: "enter",
  esc: "escape",
  del: "delete",
  spacebar: "space",
  up: "arrowup",
  down: "arrowdown",
  left: "arrowleft",
  right: "arrowright",
  pgup: "pageup",
  pgdn: "pagedown",
  ins: "insert",
  plus: "+",
  minus: "-",
  comma: ",",
  period: ".",
  dot: ".",
  slash: "/",
  backslash: "\\",
  backquote: "`",
  grave: "`",
  backtick: "`",
  quote: "'",
  apostrophe: "'",
  semicolon: ";",
};

const SPECIAL_KEYS: Record<string, { mac: string; pc: string; label: string; macLabel?: string }> = {
  enter: { mac: "↵", pc: "Enter", label: "Enter", macLabel: "Return" },
  escape: { mac: "Esc", pc: "Esc", label: "Escape" },
  backspace: { mac: "⌫", pc: "Backspace", label: "Backspace" },
  delete: { mac: "⌦", pc: "Delete", label: "Delete" },
  tab: { mac: "⇥", pc: "Tab", label: "Tab" },
  space: { mac: "Space", pc: "Space", label: "Space" },
  arrowup: { mac: "↑", pc: "↑", label: "Arrow Up" },
  arrowdown: { mac: "↓", pc: "↓", label: "Arrow Down" },
  arrowleft: { mac: "←", pc: "←", label: "Arrow Left" },
  arrowright: { mac: "→", pc: "→", label: "Arrow Right" },
  home: { mac: "Home", pc: "Home", label: "Home" },
  end: { mac: "End", pc: "End", label: "End" },
  pageup: { mac: "PgUp", pc: "PgUp", label: "Page Up" },
  pagedown: { mac: "PgDn", pc: "PgDn", label: "Page Down" },
  insert: { mac: "Ins", pc: "Ins", label: "Insert" },
};

/** Resolve `auto` para `mac` ou `pc` a partir do navegador atual. */
export function resolveShortcutPlatform(platform: ShortcutPlatform = "auto"): "mac" | "pc" {
  if (platform !== "auto") return platform;
  if (typeof navigator === "undefined") return "pc";
  const source = `${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`;
  return /Mac|iPhone|iPad|iPod/i.test(source) ? "mac" : "pc";
}

/** Converte `mod+shift+k` em teclas visíveis e flags de comparação com o teclado. */
export function parseShortcut(combo: string, platform: ShortcutPlatform = "auto"): ParsedShortcut {
  const resolved = resolveShortcutPlatform(platform);
  const flags = { mod: false, ctrl: false, meta: false, alt: false, shift: false };
  const keys: ShortcutKey[] = [];
  let key: string | null = null;

  for (const raw of combo.split("+")) {
    const token = raw.trim();
    if (!token) continue;
    const lower = token.toLowerCase();
    const modifier = MODIFIERS[lower];
    if (modifier) {
      if (flags[modifier]) continue;
      flags[modifier] = true;
      const looks = MODIFIER_LOOKS[modifier];
      keys.push({
        display: resolved === "mac" ? looks.mac : looks.pc,
        label: resolved === "mac" ? (looks.macLabel ?? looks.label) : looks.label,
      });
      continue;
    }
    const canonical = KEY_ALIASES[lower] ?? lower;
    const special = SPECIAL_KEYS[canonical];
    let display: string;
    if (special) display = resolved === "mac" ? special.mac : special.pc;
    else if (canonical.length === 1 || /^f\d{1,2}$/.test(canonical)) display = canonical.toUpperCase();
    else display = token;
    keys.push({
      display,
      label: special ? (resolved === "mac" ? (special.macLabel ?? special.label) : special.label) : display,
    });
    key = canonical;
  }

  return { keys, ...flags, key };
}

const normalizeEventKey = (event: KeyboardEvent): string => {
  if (event.key === " ") return "space";
  return event.key.toLowerCase();
};

const isEditableTarget = (target: EventTarget | null): boolean => {
  if (!target || typeof target !== "object") return false;
  const el = target as { tagName?: string; isContentEditable?: boolean };
  return Boolean(el.isContentEditable) || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName ?? "");
};

export interface HotkeyOptions {
  /** Desliga o atalho sem desmontar o componente. Padrão `true`. */
  enabled?: boolean;
  /** Deixa disparar também com o foco em campo de texto, textarea, select ou contenteditable. Padrão `false`. */
  allowInEditable?: boolean;
  /** Chama `preventDefault` quando o atalho combina. Padrão `true`. */
  preventDefault?: boolean;
  /** Dispara repetidamente enquanto a tecla fica pressionada. Padrão `false`. */
  allowRepeat?: boolean;
  /** Onde escutar o evento. Padrão `window`. */
  target?: EventTarget | null;
  /** Plataforma usada para interpretar `mod`. Padrão `auto`. */
  platform?: ShortcutPlatform;
}

/**
 * Registra um atalho global no formato `"mod+shift+k"`: `mod` vira Command no Mac e Ctrl no
 * Windows/Linux, os modificadores precisam bater exatamente e campos editáveis são ignorados.
 * O listener é removido ao desmontar ou quando `enabled` desliga, e o handler sempre vê o estado atual.
 */
export function useHotkey(combo: string, handler: (event: KeyboardEvent) => void, options: HotkeyOptions = {}): void {
  const {
    enabled = true,
    allowInEditable = false,
    preventDefault = true,
    allowRepeat = false,
    target,
    platform = "auto",
  } = options;
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!enabled) return;
    const scope = target === undefined ? (typeof window === "undefined" ? null : window) : target;
    if (!scope) return;
    const parsed = parseShortcut(combo, platform);
    if (!parsed.key) return;
    const mac = resolveShortcutPlatform(platform) === "mac";
    const needCtrl = parsed.ctrl || (parsed.mod && !mac);
    const needMeta = parsed.meta || (parsed.mod && mac);

    const onKeyDown = (event: Event) => {
      const e = event as KeyboardEvent;
      if (!allowRepeat && e.repeat) return;
      if (e.ctrlKey !== needCtrl || e.metaKey !== needMeta) return;
      if (e.altKey !== parsed.alt || e.shiftKey !== parsed.shift) return;
      if (normalizeEventKey(e) !== parsed.key) return;
      if (!allowInEditable && isEditableTarget(e.target)) return;
      if (preventDefault) e.preventDefault();
      handlerRef.current(e);
    };

    scope.addEventListener("keydown", onKeyDown);
    return () => scope.removeEventListener("keydown", onKeyDown);
  }, [enabled, target, combo, platform, allowRepeat, allowInEditable, preventDefault]);
}
