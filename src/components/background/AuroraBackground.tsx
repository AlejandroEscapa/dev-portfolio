import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function AuroraBackground() {
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      first.current?.style.removeProperty('transform');
      second.current?.style.removeProperty('transform');
      return;
    }
    let frame = 0;
    const paint = () => {
      frame = 0;
      const progress = window.scrollY / 1000;
      // Bounded travel keeps the composition changing throughout long pages.
      if (first.current) first.current.style.transform = `translate(${Math.sin(progress) * 8}%, ${Math.cos(progress * .7) * 5}%) rotate(${Math.sin(progress * .6) * 12}deg) scale(${1.05 + Math.sin(progress * .8) * .05})`;
      if (second.current) second.current.style.transform = `translate(${Math.cos(progress * .8) * -9}%, ${Math.sin(progress * .6) * 7}%) rotate(${Math.cos(progress * .5) * -10}deg) scale(${1.08 + Math.cos(progress * .7) * .06})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return <div className="aurora-background" data-testid="aurora-background" aria-hidden="true">
    <div ref={first} className="aurora-veil aurora-veil-primary" />
    <div ref={second} className="aurora-veil aurora-veil-secondary" />
  </div>;
}
