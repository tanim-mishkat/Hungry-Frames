// Shared motion setup for the design versions: GSAP plugins and Lenis smooth scrolling,
// driven by one ticker so ScrollTrigger and Lenis never disagree. Reduced motion keeps native scroll.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const headerHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 0;

export const lenis = reduced ? null : new Lenis({ autoRaf: false, anchors: { offset: -headerHeight() } });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Run once the web font is in, so split lines and measured sizes are final.
export const ready = (run: () => void) => {
  document.fonts.ready.then(() => {
    run();
    ScrollTrigger.refresh();
  });
};

export { gsap, ScrollTrigger, SplitText };
