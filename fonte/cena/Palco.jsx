// Abertura: o monograma da Fineform se desfaz e monta um site do portfólio.
import { React, h } from './react.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { BASE, carrega, enquantoVisivel, trecho, usaCalma } from './util.js';
import { Malha, cores } from './malha.js';

const SOBRA = 70;
const FOTO = BASE + 'cena/forbs-pc-1.webp';

export function Palco({ onOpen }) {
  const caixa = React.useRef(null);
  const tela = React.useRef(null);
  const janela = React.useRef(null);
  const foto = React.useRef(null);
  const calma = usaCalma();

  React.useEffect(() => {
    if (calma) return;
    const el = caixa.current;
    const secao = el.closest('section');
    const malha = new Malha(tela.current, SOBRA);
    const est = { p: 0 };
    let vivo = true, inicio = 0, soltaMouse = () => {}, para = () => {}, ro;

    Promise.all([carrega(BASE + 'monograma.webp'), carrega(FOTO)]).then(([mono, img]) => {
      if (!vivo) return;
      const monta = () => {
        const r = el.getBoundingClientRect();
        const f = foto.current.getBoundingClientRect();
        malha.mede(r.width, r.height);
        const alt = Math.min(r.height, r.width * 1.16, 660);
        malha.prepara({
          desenha: (x, w, hh) => x.drawImage(mono, 0, 0, w, hh),
          area: { x: (r.width - alt) / 2, y: (r.height - alt) / 2, w: alt, h: alt },
          passo: alt / 104,
          destino: { img, x: f.left - r.left, y: f.top - r.top, w: f.width, h: f.height, colunas: r.width < 480 ? 48 : 60 },
        });
      };
      monta();
      ro = new ResizeObserver(monta);
      ro.observe(el);
      soltaMouse = malha.ouveMouse(secao);
      para = enquantoVisivel(el, (t) => {
        if (!inicio) inicio = t;
        const p = est.p;
        malha.pinta({ p: Math.min(1, p / 0.72), entrada: Math.min(1, (t - inicio) / 1300), t, ...cores(), alfa: 1 - trecho(p, 0.8, 0.94) });
        janela.current.style.opacity = trecho(p, 0.34, 0.66);
        foto.current.style.opacity = trecho(p, 0.72, 0.88);
      });
    }, () => { janela.current.style.opacity = foto.current.style.opacity = 1; });

    const mm = gsap.matchMedia();
    const anima = (st) => { const a = gsap.fromTo(est, { p: 0 }, { p: 1, ease: 'none', scrollTrigger: { scrub: 0.5, ...st } }); return () => a.scrollTrigger?.kill(); };
    // Telas largas: a seção fica presa. Celular: a cena acompanha a passagem do dedo.
    mm.add('(min-width:1024px) and (min-height:640px)', () => anima({ trigger: secao, start: 'top 64px', end: 'bottom bottom' }));
    mm.add('not all and (min-width:1024px) and (min-height:640px)', () => anima({ trigger: el, start: () => (innerWidth < 1024 ? 'clamp(center 72%)' : 'clamp(top 30%)'), end: () => (innerWidth < 1024 ? 'center 38%' : 'bottom 50%') }));

    return () => { vivo = false; mm.revert(); ro?.disconnect(); para(); soltaMouse(); };
  }, [calma]);

  return (
    <button type="button" className="palco" data-calma={calma || undefined} onClick={onOpen} data-cursor="media"
      aria-label="O monograma da Fineform se transforma no site da Forbs Móveis Planejados. Ver o projeto.">
      <span ref={caixa} className="palco__caixa">
        <span ref={janela} className="janela palco__janela">
          <span className="janela__barra"><i /><i /><i /><span>Forbs Móveis Planejados</span></span>
          <span className="janela__tela"><img ref={foto} src={FOTO} alt="" /></span>
        </span>
        <canvas ref={tela} aria-hidden="true" style={{ inset: -SOBRA, width: `calc(100% + ${SOBRA * 2}px)`, height: `calc(100% + ${SOBRA * 2}px)` }} />
      </span>
    </button>
  );
}
