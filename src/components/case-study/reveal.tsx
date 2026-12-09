import { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

/**
 * Fires once when the element scrolls into the lower part of the viewport.
 * With reduced motion (or no IntersectionObserver) it reports "shown" right away,
 * so every visual renders in its final state with no animation.
 */
export function useRevealOnce<T extends Element>(rootMargin = '0px 0px -18% 0px') {
  const ref = useRef<T>(null);
  const reduce = Boolean(useReducedMotion());
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen || reduce) return;
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin, threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduce, rootMargin, seen]);

  return { ref, shown: seen || reduce, reduce };
}

type CountUpProps = {
  /** Final numeric value the count lands on. */
  to: number;
  /** Formats the in-between and final value for display. */
  format: (value: number) => string;
  /** Becomes true once; starts the count. */
  start: boolean;
  reduce: boolean;
  duration?: number;
};

/**
 * Counts from zero to `to` once. The final value is rendered invisibly underneath
 * so the box never changes size while the digits tick up (no layout shift).
 */
export function CountUp({ to, format, start, reduce, duration = 1.8 }: CountUpProps) {
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    if (!start) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [duration, reduce, start, to]);

  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="invisible">{format(to)}</span>
      <span className="absolute inset-0 text-right">{format(value)}</span>
    </span>
  );
}

export const formatWhole = (value: number) => Math.round(value).toLocaleString('en-US');
export const formatOneDecimal = (value: number) => value.toFixed(1);
export const formatDollars = (value: number) => `$${formatWhole(value)}`;
