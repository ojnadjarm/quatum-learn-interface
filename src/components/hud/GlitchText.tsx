import { type ElementType, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface GlitchTextProps {
  /** Text content. */
  children: string;
  /**
   * When this value changes, the 280ms `glitch` keyframe replays once.
   * Pass the route path, a SEAL counter, etc. Omit to glitch once on mount.
   */
  glitchKey?: string | number;
  /** Element to render. Default `span`. */
  as?: ElementType;
  className?: string;
}

/**
 * Text that plays the HUD glitch animation on a state change.
 *
 * Fires ONLY when `glitchKey` changes (route transition, SEAL success) — never
 * on hover, never on idle (composition rule § 4.3). Under reduced motion the
 * glitch is suppressed and the text simply renders.
 */
export function GlitchText({
  children,
  glitchKey,
  as,
  className = '',
}: GlitchTextProps) {
  const Tag: ElementType = as ?? 'span';
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // `glitchKey` is intentionally a dependency though the body never reads it:
  // a change to it is the signal to replay the animation.
  // biome-ignore lint/correctness/useExhaustiveDependencies: glitchKey is the replay trigger.
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    el.classList.remove('glitch-once');
    void el.offsetWidth; // force reflow so the animation restarts
    el.classList.add('glitch-once');
    const handler = () => el.classList.remove('glitch-once');
    el.addEventListener('animationend', handler, { once: true });
    return () => el.removeEventListener('animationend', handler);
  }, [glitchKey, reducedMotion]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
