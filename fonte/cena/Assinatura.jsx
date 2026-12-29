// Rodapé: o nome da Fineform nos mesmos quadradinhos da abertura.
import { React, h } from './react.js';
import { gsap } from './gsap.js';
import { enquantoVisivel, usaCalma } from './util.js';
import { Malha, cores } from './malha.js';

export function Assinatura() {
  const ref = React.useRef(null);
  const calma = usaCalma();
  React.useEffect(() => {
    const cv = ref.current;
    const malha = new Malha(cv);
    const est = { p: calma ? 1 : 0 };
    let vivo = true, limpa = [];
    document.fonts.load('80px "Germania One"').catch(() => {}).then(() => {
      if (!vivo) return;
      const monta = () => {
        const w = cv.clientWidth, a = cv.clientHeight;
        malha.mede(w, a);
        malha.prepara({
          area: { x: 0, y: 0, w, h: a }, passo: Math.max(2.6, w / 330),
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
      ro.observe(cv);
      limpa.push(() => ro.disconnect());
      if (calma) return;
      limpa.push(malha.ouveMouse(cv), enquantoVisivel(cv, (t) => malha.pinta({ entrada: est.p, t, ...cores() })));
      const a = gsap.to(est, { p: 1, ease: 'none', scrollTrigger: { trigger: cv, start: 'top 100%', end: 'bottom 98%', scrub: 0.6 } });
      limpa.push(() => { a.scrollTrigger?.kill(); a.kill(); });
    });
    return () => { vivo = false; limpa.forEach((f) => f()); };
  }, [calma]);
  return <canvas ref={ref} className="assinatura" aria-hidden="true" />;
}
