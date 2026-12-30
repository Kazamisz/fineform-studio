// Coleção de projetos: cada card nasce junto com a rolagem. Enquanto ele sobe pela tela, ganha
// luz, tamanho e lugar aos poucos; não há um momento em que ele "aparece". Se a pessoa volta,
// o movimento volta junto. Usa translate/scale (e não transform) porque o filtro da lista já
// anima o transform de cada card.
import { React, h } from './react.js';
import { enquantoVisivel, limita, usaCalma } from './util.js';

const CAMINHO = 0.4; // quanto da altura da tela o card percorre até ficar pronto

export function Colecao({ children, ...resto }) {
  const ref = React.useRef(null);
  const calma = usaCalma();

  // As fotos carregam antes de a pessoa chegar nelas, para o card nunca subir vazio.
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      ref.current.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; i.decode?.().catch(() => {}); });
    }, { rootMargin: '1800px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  React.useLayoutEffect(() => {
    if (calma) return;
    const grade = ref.current;
    const estado = new WeakMap(); // onde cada card está: 0 = abaixo da tela, 1 = no lugar
    let antes = 0;
    const pinta = (card, x) => {
      const pronto = x > 0.999;
      const y = 1 - (1 - x) ** 2.4;
      const [foto, texto] = card.children;
      const img = foto?.querySelector('img');
      card.style.opacity = pronto ? '' : limita(x / 0.6).toFixed(3);
      card.style.translate = pronto ? '' : `0 ${((1 - y) * 76).toFixed(2)}px`;
      card.style.scale = pronto ? '' : (0.93 + 0.07 * y).toFixed(4);
      if (img) img.style.scale = pronto ? '' : (1.16 - 0.16 * y).toFixed(4);
      if (texto) texto.style.translate = pronto ? '' : `0 ${((1 - y) * 26).toFixed(2)}px`;
    };
    const quadro = (t) => {
      const passo = 1 - Math.exp(-Math.min(64, t - antes || 16) / 85);
      antes = t;
      const topo = grade.getBoundingClientRect().top, H = innerHeight;
      for (const card of grade.children) {
        const coluna = grade.clientWidth > card.offsetWidth * 1.5 ? card.offsetLeft / grade.clientWidth : 0;
        const quer = limita((H - topo - card.offsetTop) / (H * CAMINHO) - coluna * 0.3);
        const era = estado.get(card);
        if (era === quer) continue;
        let x = era === undefined ? 0 : era + (quer - era) * passo;
        if (Math.abs(quer - x) < 0.002) x = quer;
        estado.set(card, x);
        pinta(card, x);
      }
    };
    for (const card of grade.children) { estado.set(card, 0); pinta(card, 0); }
    const para = enquantoVisivel(grade, quadro);
    return () => { para(); for (const card of grade.children) pinta(card, 1); };
  }, [calma]);

  return <div {...resto} ref={ref}>{children}</div>;
}
