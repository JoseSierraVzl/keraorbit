import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes subtle, GPU-composited scroll and hero arc animations.
 * Keeps hero copy immediately visible so LCP is never delayed, and disables
 * motion when the user prefers reduced motion.
 */
export function initLandingAnimations(): () => void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const heroArc = document.querySelector<HTMLElement>('[data-hero-arc]');
    if (heroArc) {
      gsap.from(heroArc, {
        opacity: 0,
        scale: 0.96,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }

    const revealGroups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
    for (const group of revealGroups) {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal]');
      if (items.length === 0) continue;

      gsap.from(items, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true,
        },
      });
    }
  });

  return () => {
    mm.revert();
  };
}
