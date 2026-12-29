// Rolagem macia: a roda do mouse deixa de andar em degraus e desliza.
// No toque, o celular continua com a rolagem própria dele, que já é macia.
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

let lenis = null;
export function ligaRolagem() {
  const calma = matchMedia('(prefers-reduced-motion: reduce)');
  const liga = () => {
    if (calma.matches) { lenis?.destroy(); lenis = null; return; }
    if (lenis) return;
    lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, prevent: (n) => !!n.closest?.('dialog, textarea') });
    lenis.on('scroll', ScrollTrigger.update);
  };
  gsap.ticker.add((s) => lenis?.raf(s * 1000));
  gsap.ticker.lagSmoothing(0);
  liga();
  calma.addEventListener('change', liga);
}

export const trava = () => lenis?.stop();
export const solta = () => lenis?.start();

/** Leva até um elemento ou posição. */
export function rola(alvo, seco) {
  if (lenis && !seco) {
    const desvio = typeof alvo === 'number' || parseFloat(getComputedStyle(alvo).scrollMarginTop) ? 0 : -64; // o Lenis já soma o scroll-margin
    lenis.scrollTo(alvo, { offset: desvio, duration: 1.7, easing: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) });
  } else if (typeof alvo === 'number') scrollTo({ top: alvo, behavior: 'instant' });
  else alvo.scrollIntoView({ behavior: 'instant', block: 'start' });
}
