// Introdução ao abrir o site: a logo surge no centro com uma luz correndo por ela, o nome
// entra letra por letra, um corte diagonal abre a tela e a logo voa até o lugar dela na
// primeira seção. O fundo e o primeiro desenho vêm do index.html (abertura.html), para não
// piscar a página antes. Qualquer toque, tecla ou rolagem acelera até o fim.
import { gsap } from './gsap.js';

/** Conversa com o Palco: ele informa onde a logo mora e espera a chegada dela. */
export const abertura = { ativa: false, pousou: false, alvo: null };

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const ate = async (teste, limite) => { const t = performance.now(); while (!teste() && performance.now() - t < limite) await espera(40); };

export async function iniciaAbertura(trava, solta) {
  const el = document.getElementById('abertura');
  if (!el) return;
  const pula = matchMedia('(prefers-reduced-motion: reduce)').matches || scrollY > 40 || (location.hash && location.hash !== '#inicio')
    || getComputedStyle(el).visibility === 'hidden'; // a página demorou demais: o CSS já tirou a introdução
  if (pula) { el.remove(); return; }
  el.style.animation = 'none';
  abertura.ativa = true;
  trava();

  let tl, pressa = false;
  const apressa = (e) => { if (e.cancelable && e.type !== 'keydown') e.preventDefault(); pressa = true; tl?.timeScale(3.2); };
  const eventos = ['pointerdown', 'wheel', 'touchmove'];
  eventos.forEach((n) => el.addEventListener(n, apressa, { passive: false }));
  addEventListener('keydown', apressa);
  const acaba = () => {
    abertura.ativa = false; abertura.pousou = true;
    removeEventListener('keydown', apressa);
    el.remove(); solta();
  };

  try {
    await Promise.race([Promise.all([document.fonts.load('60px "Germania One"'), ate(() => abertura.alvo?.() && document.querySelector('#inicio h1'), 1600)]), espera(1600)]);
    const q = (s) => el.querySelector(s);
    const logo = q('.ab-logo'), nome = q('.ab-nome'), W = innerWidth, H = innerHeight;
    const letras = [...'Fineform'].map((c) => { const s = document.createElement('span'), b = document.createElement('b'); b.textContent = c; s.append(b); nome.append(s); return b; });

    // A logo já nasce do tamanho final (fica nítida no voo) e começa reduzida no centro.
    const casa = () => {
      const a = abertura.alvo?.();
      return a && a.y < innerHeight - 40 && a.h > 0 ? a : null;
    };
    const c = casa();
    const altC = Math.min(H * 0.36, 300), alt = c ? c.h : altC, larg = alt * 483 / 1003;
    const meio = { x: (W - larg * altC / alt) / 2, y: H * 0.42 - altC / 2, scale: altC / alt };
    gsap.set(letras, { y: 0, yPercent: 115 });
    gsap.set(logo, { width: larg, height: alt, ...meio });
    gsap.set(nome, { y: H * 0.42 + altC / 2 + Math.min(34, H * 0.04) });
    gsap.set(q('.ab-frase'), { y: H * 0.42 + altC / 2 + Math.min(34, H * 0.04) + nome.offsetHeight + 12 });

    const topo = document.querySelector('header');
    const textos = [...document.querySelectorAll('#inicio > div > :first-child, #inicio h1, #inicio h1 ~ p, #inicio p:has(+ h1), #inicio h1')].filter((x, i, a) => a.indexOf(x) === i);
    const botoes = document.querySelector('#inicio h1')?.parentElement?.nextElementSibling;
    const entra = [...textos, botoes].filter(Boolean);

    tl = gsap.timeline({ onComplete: acaba, defaults: { ease: 'power3.out' } });
    tl.set(el, { '--pronta': 1 }, 0)
      .fromTo(logo, { clipPath: 'polygon(0% 100%, 100% 100%, 100% 130%, 0% 160%)' }, { clipPath: 'polygon(0% -30%, 100% -60%, 100% 130%, 0% 160%)', duration: 1.05, ease: 'power2.inOut' }, 0)
      .fromTo(logo, { backgroundPosition: '115% 0' }, { backgroundPosition: '-15% 0', duration: 1.7, ease: 'sine.inOut' }, 0.25)
      .fromTo(letras, { yPercent: 115 }, { yPercent: 0, duration: 0.85, stagger: 0.04, ease: 'power4.out' }, 0.55)
      .fromTo(q('.ab-frase'), { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.05)
      .to(letras, { yPercent: -115, duration: 0.5, stagger: 0.02, ease: 'power3.in' }, 1.95)
      .to(q('.ab-frase'), { opacity: 0, duration: 0.35 }, 1.95)
      .fromTo(q('.ab-corte'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, 2.05)
      .to(q('.ab-corte'), { opacity: 0, duration: 0.45 }, 2.5)
      .to(q('.ab-a'), { xPercent: -72, duration: 1.05, ease: 'power3.inOut' }, 2.42)
      .to(q('.ab-b'), { xPercent: 72, duration: 1.05, ease: 'power3.inOut' }, 2.42);
    if (c) {
      tl.to(logo, { x: () => (casa() || c).x, y: () => (casa() || c).y, scale: () => (casa() || c).h / alt, duration: 1.15, ease: 'power3.inOut' }, 2.36)
        .add(() => { abertura.pousou = true; }, 3.52)
        .to(logo, { opacity: 0, duration: 0.4, ease: 'none' }, 3.56);
    } else tl.to(logo, { opacity: 0, scale: meio.scale * 1.1, duration: 0.6 }, 2.36);
    if (topo) tl.fromTo(topo, { yPercent: -100 }, { yPercent: 0, duration: 0.8, clearProps: 'transform' }, 2.85);
    tl.fromTo(entra, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.95, stagger: 0.07, clearProps: 'opacity,transform' }, 2.75);
    tl.timeScale(pressa ? 3.2 : 1.12);
  } catch (e) { acaba(); }
}
