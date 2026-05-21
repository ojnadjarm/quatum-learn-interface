import { StatusGlyph } from '../../components/glyphs/StatusGlyph';
import { Kbd } from '../../components/hud/Kbd';
import type { VerdictTag } from '../../types';

export interface StatusButtonsProps {
  /** The tag currently applied to the active exercise, if any. */
  current: VerdictTag;
  /** Tag the active exercise. */
  onTag: (tag: 'clean' | 'hold' | 'fail') => void;
  /** Counter that increments on each tag — fed to the glyph glitch trigger. */
  tagSeq: number;
}

/** 12px chamfer matching `.status-btn` in `calibration-session.html`. */
const BTN_CLIP =
  'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)';

const SPEC = {
  clean: {
    kbd: '1' as const,
    kbdTone: 'cyan' as const,
    label: 'CLEAN',
    text: 'text-status-clean-500',
    rest: 'shadow-[inset_0_0_0_1px_#00FF88,inset_0_0_28px_rgba(0,255,136,0.10)]',
    on: 'shadow-[inset_0_0_0_1.5px_#00FF88,inset_0_0_28px_rgba(0,255,136,0.18),0_0_24px_rgba(0,255,136,0.55)]',
    ariaKey: 1,
  },
  hold: {
    kbd: '2' as const,
    kbdTone: 'yellow' as const,
    label: 'HOLD',
    text: 'text-status-hold-500',
    rest: 'shadow-[inset_0_0_0_1px_#FCEE0A,inset_0_0_28px_rgba(252,238,10,0.08)]',
    on: 'shadow-[inset_0_0_0_1.5px_#FCEE0A,inset_0_0_28px_rgba(252,238,10,0.16),0_0_24px_rgba(252,238,10,0.55)]',
    ariaKey: 2,
  },
  fail: {
    kbd: '3' as const,
    kbdTone: 'magenta' as const,
    label: 'FAIL',
    text: 'text-status-fail-500',
    rest: 'shadow-[inset_0_0_0_1px_#FF3366,inset_0_0_28px_rgba(255,51,102,0.08)]',
    on: 'shadow-[inset_0_0_0_1.5px_#FF3366,inset_0_0_28px_rgba(255,51,102,0.16),0_0_24px_rgba(255,51,102,0.55)]',
    ariaKey: 3,
  },
} as const;

const ORDER = ['clean', 'hold', 'fail'] as const;

/**
 * The three CLEAN / HOLD / FAIL status buttons — the heart of the session.
 *
 * Mirrors the `.status-row` of `calibration-session.html`. The currently-set
 * tag's button shows the active glow; the glyph glitches on each press via
 * `tagSeq`. Keyboard `1`/`2`/`3` are wired by the parent session — these
 * buttons stay mouse + Tab reachable too.
 */
export function StatusButtons({ current, onTag, tagSeq }: StatusButtonsProps) {
  return (
    <div
      // biome-ignore lint/a11y/useSemanticElements: <fieldset> would force a box + override the grid layout.
      role="group"
      aria-label="Tag exercise outcome"
      className="mt-1 grid grid-cols-1 gap-[18px] sm:grid-cols-3"
    >
      {ORDER.map((tag) => {
        const s = SPEC[tag];
        const active = current === tag;
        return (
          <button
            key={tag}
            type="button"
            aria-label={`Tag ${s.label} (keyboard ${s.ariaKey})`}
            aria-pressed={active}
            onClick={() => onTag(tag)}
            style={{ clipPath: BTN_CLIP }}
            className={[
              'relative flex h-[100px] min-w-[200px] flex-col items-center justify-center gap-[6px] bg-void-2 px-[14px] py-3',
              'transition-[transform,box-shadow] duration-[220ms] ease-hud-out hover:scale-[1.02]',
              'focus-visible:outline-none focus-visible:shadow-focus-ring',
              active ? s.on : s.rest,
            ].join(' ')}
          >
            <StatusGlyph
              status={tag}
              size="lg"
              glitchKey={active ? tagSeq : undefined}
            />
            <span
              className={`font-display text-sm font-bold tracking-[0.18em] ${s.text}`}
            >
              {s.label}
            </span>
            <span className="absolute bottom-2 right-[10px]">
              <Kbd tone={s.kbdTone}>{s.kbd}</Kbd>
            </span>
          </button>
        );
      })}
    </div>
  );
}
