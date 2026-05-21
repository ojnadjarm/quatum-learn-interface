import { useEffect } from 'react';

/** A single key binding: the key (case-insensitive) and its handler. */
export type KeyMap = Record<string, (e: KeyboardEvent) => void>;

/** True when focus is in a text-entry field — shortcuts must not steal keys. */
function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
}

/**
 * Global keyboard-shortcut binder for the calibration session.
 *
 * `map` keys are matched case-insensitively against `event.key`. Keys are
 * ignored while the operator is typing in an input/textarea, so the
 * keyboard-first session surface never collides with note entry.
 *
 * Pass `enabled: false` (e.g. while a modal owns the keyboard) to suspend all
 * bindings without unmounting.
 */
export function useKeyboardShortcut(map: KeyMap, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTyping(e.target)) return;
      const handler = map[e.key] ?? map[e.key.toLowerCase()];
      if (handler) handler(e);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [map, enabled]);
}
