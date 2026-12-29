// Abertura: o monograma da Fineform se desfaz e monta um site do portfólio.
import { React, h } from './react.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { BASE, carrega, enquantoVisivel, limita, suave, trecho, usaCalma } from './util.js';
import { Malha, cores } from './malha.js';
import { abertura } from './abertura.js';

const SOBRA = 70;
const FOTO = BASE + 'cena/forbs-pc-1.webp';

export function Palco({ onOpen }) {
  const caixa = React.useRef(null);
  const tela = React.useRef(null);
  const janela = React.useRef(null);
  const foto = React.useRef(null);
  const calma = usaCalma();
  // O card só vira botão quando a imagem já apareceu.
  const [pronto, mudaPronto] = React.useState(false);

  React.useEffect(() => {
    if (calma) { mudaPronto(true); return; }
    const el = caixa.current;
    const secao = el.closest('section');
    const malha = new Malha(tela.current, SOBRA);
    const est = { p: 0 };
    let vivo = true, inicio = 0, estava = false, soltaMouse = () => {}, para = () => {}, ro;

    Promise.all([carrega(BASE + 'cena/monograma-liso.webp'), carrega(FOTO)]).then(([mono, img]) => {
      if (!vivo) return;
      const monta = () => {
        const r = el.getBoundingClientRect();
        const f = foto.current.getBoundingClientRect();
        malha.mede(r.width, r.height);
        const largo = innerWidth >= 1024;
        const alt = Math.min(r.height * (largo ? 1.02 : 1), 740);
        const larg = alt * mono.width / mono.height;
        malha.prepara({
          desenha: (x, w, hh) => { x.imageSmoothingQuality = 'high'; x.drawImage(mono, 0, 0, w, hh); },
          // Em telas largas a logo puxa para o centro da página.
          area: { x: (r.width - larg) / 2 - (largo ? r.width * 0.12 : 0), y: (r.height - alt) / 2, w: larg, h: alt },
          passo: alt / 92,
          destino: { img, x: f.left - r.left, y: f.top - r.top, w: f.width, h: f.height, colunas: r.width < 480 ? 48 : 60 },
        });
      };
      monta();
      // A introdução pergunta onde a logo mora para pousar exatamente em cima.
      abertura.alvo = () => { const r = el.getBoundingClientRect(), a = malha.area; return a && { x: r.left + a.x, y: r.top + a.y, w: a.w, h: a.h }; };
      ro = new ResizeObserver(monta);
      ro.observe(el);
      soltaMouse = malha.ouveMouse(secao);
      para = enquantoVisivel(el, (t) => {
        if (abertura.ativa && !abertura.pousou) inicio = 0;
        else if (!inicio) inicio = abertura.pousou ? t - 1700 : t;
        const p = est.p;
        malha.pinta({ p: limita((p - 0.04) / 0.72), entrada: inicio ? suave(Math.min(1, (t - inicio) / 1700)) : 0, t, ...cores(), alfa: 1 - trecho(p, 0.76, 0.96) });
        janela.current.style.opacity = trecho(p, 0.36, 0.74);
        foto.current.style.opacity = trecho(p, 0.64, 0.9);
        if (p > 0.7 !== estava) { estava = p > 0.7; mudaPronto(estava); }
      });
    }, () => { janela.current.style.opacity = foto.current.style.opacity = 1; });

    const mm = gsap.matchMedia();
    const anima = (st) => { const a = gsap.fromTo(est, { p: 0 }, { p: 1, ease: 'none', scrollTrigger: { scrub: 1.1, ...st } }); return () => a.scrollTrigger?.kill(); };
    // Telas largas: a seção fica presa. Celular: a cena acompanha a passagem do dedo.
    mm.add('(min-width:1024px) and (min-height:640px)', () => anima({ trigger: secao, start: 'top 64px', end: 'bottom bottom' }));
    mm.add('not all and (min-width:1024px) and (min-height:640px)', () => anima({ trigger: el, start: () => (innerWidth < 1024 ? 'clamp(center 80%)' : 'clamp(top 30%)'), end: () => (innerWidth < 1024 ? 'center 34%' : 'bottom 50%') }));

    return () => { vivo = false; abertura.alvo = null; mm.revert(); ro?.disconnect(); para(); soltaMouse(); };
  }, [calma]);

  return (
    <button type="button" className="palco" data-calma={calma || undefined} data-pronto={pronto || undefined}
      onClick={pronto ? onOpen : undefined} disabled={!pronto} data-cursor={pronto ? 'media' : undefined}
      aria-label="Ver o projeto Forbs Móveis Planejados">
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
