// Rodapé: o nome da Fineform com a mesma luz azul da logo na abertura.
// As letras são lisas; onde o cursor passa, elas se despedaçam e depois se refazem.
import { React, h } from './react.js';
import { gsap } from './gsap.js';
import { enquantoVisivel, usaCalma } from './util.js';
import { Malha, cores } from './malha.js';

const SOBRA = 70;

export function Assinatura() {
  const ref = React.useRef(null);
  const calma = usaCalma();
  React.useEffect(() => {
    const cv = ref.current, caixa = cv.parentElement;
    const malha = new Malha(cv, SOBRA);
    const est = { p: calma ? 1 : 0 };
    let vivo = true, limpa = [];
    document.fonts.load('80px "Germania One"').catch(() => {}).then(() => {
      if (!vivo) return;
      const monta = () => {
        const w = caixa.clientWidth, a = caixa.clientHeight;
        malha.mede(w, a);
        malha.prepara({
          quebra: !calma, passo: Math.max(5, a / 34),
          area: { x: 0, y: 0, w, h: a },
          desenha: (x, cw, ch) => {
            x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
            x.font = '100px "Germania One"';
            const m = x.measureText('Fineform');
            const k = Math.min((cw * 0.985) / m.width, (ch * 0.96) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
            x.font = `${100 * k}px "Germania One"`;
            const n = x.measureText('Fineform');
            x.fillText('Fineform', cw / 2, (ch + n.actualBoundingBoxAscent - n.actualBoundingBoxDescent) / 2);
          },
        });
        if (calma) malha.pinta({ entrada: 1, ...cores() });
      };
      monta();
      const ro = new ResizeObserver(monta);
      ro.observe(caixa);
      limpa.push(() => ro.disconnect());
      if (calma) return;
      limpa.push(malha.ouveMouse(caixa, true), enquantoVisivel(caixa, (t) => malha.pinta({ entrada: est.p, t, ...cores() })));
      const a = gsap.to(est, { p: 1, ease: 'none', scrollTrigger: { trigger: caixa, start: 'top 100%', end: 'bottom 98%', scrub: 1.2 } });
      limpa.push(() => { a.scrollTrigger?.kill(); a.kill(); });
    });
    return () => { vivo = false; limpa.forEach((f) => f()); };
  }, [calma]);
  return (
    <div className="assinatura" aria-hidden="true">
      <canvas ref={ref} style={{ inset: -SOBRA, width: `calc(100% + ${SOBRA * 2}px)`, height: `calc(100% + ${SOBRA * 2}px)` }} />
    </div>
  );
}
