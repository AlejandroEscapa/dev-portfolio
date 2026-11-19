/**
 * HeroShowcase — 40/60 split layout with three sheet blocks that measure
 * the SAME height (`.viewport-content` = 100vh − --nav-height):
 *
 *   ┌────────────────────────┬──────────────────────────────────┐
 *   │  3D figure             │  Welcome (Hero)                  │
 *   │  viewport-content       │  viewport-content                │
 *   │  ─ sticky top-0        │                                  │
 *   │                        ├──────────────────────────────────┤
 *   │                        │  About                           │
 *   │                        │  viewport-content                │
 *   └────────────────────────┴──────────────────────────────────┘
 *
 * All three panels share the exact same height. The 3D stays pinned
 * via CSS `position: sticky` (no JS). No @layer cascade ambiguity:
 * `.viewport-content` is defined OUTSIDE @layer utilities (unlayered)
 * so it always wins over Tailwind arbitrary-values like `h-[55vh]`.
 *
 * Padding: horizontal padding lives ONLY on `.section-px`
 * (single source of truth in `src/index.css`). Inner components MUST
 * NOT add their own `px-*` — stacking it would defeat the model.
 * To change lateral margin or panel height, edit `src/index.css`.
 *
 * Mobile fallback (< lg): stack vertically. 3D sits on top at 55vh,
 * content scrolls below normally (no sticky).
 */

import { type ReactNode, lazy, Suspense, useEffect, useState } from 'react';
import { HeroSceneBoundary } from './HeroSceneBoundary';
import { useDeviceTier } from '@/hooks/useDeviceTier';

// The whole R3F tree (fiber + drei + postprocessing + GLB) is code-split
// out of the initial bundle; the mono "loading" line covers the fetch.
const HeroScene = lazy(() => import('@/components/three/HeroScene'));

interface HeroShowcaseProps {
  /** Right-column content. Typically plain sheet sections:
   *    <section id="hero" className="viewport-content">…
   *    <section id="about" className="viewport-content">… */
  children: ReactNode;
}

export function HeroShowcase({ children }: HeroShowcaseProps) {
  const { isMobile, prefersReducedMotion } = useDeviceTier();
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const shouldRenderScene = !isMobile && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldRenderScene) {
      setSceneEnabled(false);
      return;
    }

    const timeout = window.setTimeout(() => setSceneEnabled(true), 900);
    return () => window.clearTimeout(timeout);
  }, [shouldRenderScene]);

  return (
    <div className="hero-showcase relative mb-8 w-full section-px">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_3fr]">
        {/* Left: 3D figure window. At <lg the column stacks on top of the
            right column at 55vh. At lg+ it becomes viewport-content so
            it aligns 1:1 with the Welcome window on the right.
            `lg:self-start` is required for `position: sticky` to work
            on a CSS grid item. */}
        <div className="relative max-lg:h-[55vh] lg:viewport-content lg:sticky lg:top-[var(--hero-pad-top)] lg:self-start">
          {/* Hoja continua: la figura va sin marco de ventana. El sticky y la
              altura viewport-content se conservan en este contenedor. */}
          <div className="relative h-full min-h-[360px]">
            {/* Soft primary glow behind the 3D figure */}
            <div className="pointer-events-none absolute inset-0 -z-10 scale-90 rounded-full bg-primary/15 blur-3xl" />
            {sceneEnabled ? (
              <Suspense fallback={<HeroSceneFallback />}>
                <HeroSceneBoundary fallback={<HeroSceneFallback />}>
                  <HeroScene />
                </HeroSceneBoundary>
              </Suspense>
            ) : (
              <HeroSceneFallback />
            )}
          </div>
        </div>

        {/* Right: Welcome (Hero) + About stacked as plain sheet blocks.
            Both keep viewport-content so the sticky 3D column stays aligned
            for the full height of this column. */}
        <div className="relative flex flex-col gap-8">
          {children}
        </div>
      </div>
    </div>
  );
}

function HeroSceneFallback() {
  return (
    <div
      className="absolute inset-0 grid place-items-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute h-2/3 w-2/3 rounded-full bg-primary/15 blur-3xl" />
      <div className="relative flex flex-col items-center">
        <div className="h-36 w-28 rounded-[48%] border border-primary/30 bg-gradient-to-b from-primary/20 via-accent/10 to-transparent shadow-[0_0_56px_hsl(var(--primary)/0.18)]" />
        <div className="-mt-1 h-3 w-36 rounded-full border border-accent/40 bg-accent/15 shadow-[0_0_24px_hsl(var(--accent)/0.3)]" />
        <div className="h-6 w-28 rounded-b-full border-x border-b border-neutral-tint/15 bg-background/40" />
      </div>
    </div>
  );
}
