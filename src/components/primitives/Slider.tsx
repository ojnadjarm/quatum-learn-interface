import { useId } from 'react';

export interface SliderProps {
  /** Short label (rendered uppercase). */
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  /** Formatted value string shown on the right. Defaults to the raw value. */
  display?: string;
  /** Thumb accent tone. Default `cyan`. */
  tone?: 'cyan' | 'yellow' | 'magenta';
}

const THUMB = {
  cyan: 'neon-range',
  yellow: 'neon-range neon-range--y',
  magenta: 'neon-range neon-range--m',
} as const;

/**
 * Terminal-style slider — restyled `<input type="range">` with a chamfered
 * neon thumb, mono label and a tabular-nums value readout. The native chrome
 * is fully overridden by the `.neon-range` rules in `hud.css`.
 *
 * Mirrors the slider chrome of `mockups/eigenvalue-demo.html`.
 */
export function Slider({
  label,
  value,
  min,
  max,
  step = 0.01,
  onChange,
  display,
  tone = 'cyan',
}: SliderProps) {
  const id = useId();
  return (
    <div className="grid grid-cols-[28px_1fr_88px] items-center gap-3 py-2">
      <label
        htmlFor={id}
        className="font-mono text-xs font-medium uppercase tracking-hud text-neon-cyan-500"
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        className={THUMB[tone]}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number.parseFloat(e.target.value))}
        aria-label={`${label} value`}
      />
      <span className="text-right font-mono text-sm tabular-nums text-ink-100 [font-variant-numeric:tabular-nums_slashed-zero]">
        {display ?? value.toFixed(2)}
      </span>
    </div>
  );
}
