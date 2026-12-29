import { React } from './react.js';

export const BASE = '/fineform-studio/fineform/';
export const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (t) => t * t * (3 - 2 * t);
/** Leva v do intervalo [a,b] para 0..1, com suavização. */
export const trecho = (v, a, b) => suave(limita((v - a) / (b - a)));

export function usaMidia(consulta) {
  const [ok, muda] = React.useState(() => matchMedia(consulta).matches);
  React.useEffect(() => {
    const m = matchMedia(consulta);
    const f = () => muda(m.matches);
    f();
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, [consulta]);
  return ok;
}
export const usaCalma = () => usaMidia('(prefers-reduced-motion: reduce)');

/** Executa fn a cada quadro só enquanto o elemento está perto da tela. */
export function enquantoVisivel(el, fn) {
  let id = 0;
  const roda = (t) => { fn(t); id = requestAnimationFrame(roda); };
  const io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(id);
    if (e.isIntersecting) id = requestAnimationFrame(roda);
  }, { rootMargin: '80px' });
  io.observe(el);
  return () => { io.disconnect(); cancelAnimationFrame(id); };
}

export const carrega = (src) => new Promise((ok, erro) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = erro;
  i.src = src;
});
