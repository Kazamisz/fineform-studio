// Processo: as mensagens da conversa mudam de lugar e viram as partes do site.
import { React, h } from './react.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { BASE, esfuma, usaCalma } from './util.js';
import { Titulo } from './Titulo.jsx';

export function Processo({ etapas }) {
  const raiz = React.useRef(null);
  const [ativo, mudaAtivo] = React.useState(0);
  const calma = usaCalma();

  React.useEffect(() => {
    if (calma) { mudaAtivo(2); return; }
    const el = raiz.current;
    const q = gsap.utils.selector(el);
    let atual = 0;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'sine.inOut' },
        scrollTrigger: { trigger: el, start: 'top 64px', end: 'bottom bottom', scrub: 1.2 },
        onUpdate() {
          const t = tl.time();
          const i = t < 1.15 ? 0 : t < 2.3 ? 1 : 2;
          if (i !== atual) { atual = i; mudaAtivo(i); }
          q('.processo__fio i')[0].style.transform = `scaleY(${tl.progress()})`;
        },
      });
      // 1. A conversa
      q('.fala').forEach((f, i) => tl.from(f, { autoAlpha: 0, y: 18, duration: 0.3, ease: 'sine.out' }, i * 0.14));
      // 2. Cada mensagem assume o lugar dela na página
      const lugar = {
        a: { left: '87.6%', top: '1.3%', width: '7.4%', height: '5%' },
        b: { left: '5%', top: '16.6%', width: '55%', height: '7%' },
        c1: { left: '5%', top: '29.6%', width: '29.4%', height: '68.7%' },
        c2: { left: '35.3%', top: '29.6%', width: '29.4%', height: '68.7%' },
        c3: { left: '65.6%', top: '29.6%', width: '29.4%', height: '68.7%' },
      };
      tl.to(q('.cena__papel'), { opacity: 1, duration: 0.6 }, 1);
      Object.entries(lugar).forEach(([k, v], i) => {
        const f = q(`.fala--${k}`);
        const t = 1.02 + i * 0.05;
        tl.to(f, { ...v, borderRadius: '0.6cqw', duration: 0.8 }, t)
          .to(f.map((x) => x.querySelector('.fala__diz')), { opacity: 0, duration: 0.25 }, t)
          .to(f.map((x) => x.querySelector('.fala__vira')), { opacity: 1, duration: 0.3 }, t + 0.5);
      });
      // 3. A página recebe cor e foto
      const tinta = { r: 0 };
      tl.to(tinta, { r: 1, duration: 0.95, onUpdate: () => esfuma(q('.cena__foto')[0], tinta.r) }, 2.15)
        .to(q('.cena__estado--a'), { opacity: 0, duration: 0.2 }, 2.85)
        .to(q('.cena__estado--b'), { opacity: 1, duration: 0.2 }, 3)
        .to({}, { duration: 0.35 }, 3.2);
      esfuma(q('.cena__foto')[0], 0);
    }, el);
    return () => ctx.revert();
  }, [calma]);

  const fala = (k, diz, vira) => (
    <div className={`fala fala--${k}`} key={k}>
      <span className="fala__diz">{diz}</span>
      <span className="fala__vira">{vira}</span>
    </div>
  );

  return (
    <section ref={raiz} id="processo" className="processo" data-calma={calma || undefined}>
      <div className="processo__fixo">
        <div className="processo__miolo">
          <div className="processo__texto">
            <Titulo className="processo__titulo font-display">O que você conta na conversa vira o seu site.</Titulo>
            <div className="processo__trilho">
            <span className="processo__fio" aria-hidden="true"><i /></span>
            <ol className="processo__etapas">
              {etapas.map((e, i) => (
                <li key={e.title} data-vez={i === ativo || calma || undefined}>
                  <h3 className="font-display">{e.title}</h3>
                  <div><div>
                    <p>{e.description}</p>
                    <p className="processo__sai">{e.deliverable}</p>
                  </div></div>
                </li>
              ))}
            </ol>
            </div>
          </div>

          <figure className="processo__cena" data-noar={ativo === etapas.length - 1 || calma || undefined} aria-label="Exemplo: uma conversa sobre uma barbearia se transforma na página da Cedro Barbearia.">
            <span className="processo__brilho" aria-hidden="true" />
            <div className="janela">
              <div className="janela__barra"><i /><i /><i />
                <span>Cedro Barbearia</span>
                <b className="cena__estado cena__estado--a">Em criação</b><b className="cena__estado cena__estado--b">No ar</b>
              </div>
              <div className="janela__tela cena" aria-hidden="true">
                <div className="cena__papel" />
                {fala('a', 'Tenho uma barbearia e quero que o cliente escolha o horário pelo site.', 'Reservar')}
                {fala('b', 'E o que ele precisa ver primeiro?', 'O que você quer fazer hoje?')}
                {fala('c1', 'O corte', 'Corte')}
                {fala('c2', 'A barba', 'Barba')}
                {fala('c3', 'E os dois juntos', 'Corte e barba')}
                <img className="cena__foto" src={BASE + 'cena/cedro-pc-2.webp'} alt="" decoding="async" />
              </div>
            </div>
            <figcaption>Conversa de exemplo. A Cedro é uma barbearia fictícia do portfólio.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
