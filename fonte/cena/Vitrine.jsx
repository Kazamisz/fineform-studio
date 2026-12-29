// Vitrine: a janela fica presa e, conforme a rolagem, cada site é percorrido quase inteiro
// antes de o próximo subir por cima. As tiras longas vêm de fonte/tiras.py.
import { React, h } from './react.js';
import { gsap } from './gsap.js';
import { rola } from './rolagem.js';
import { BASE, limita, trecho, usaCalma } from './util.js';
import medidas from './telas.json';

const SITES = '/fineform-studio/sites/';
const LISTA = [
  { id: 'bacia', ramo: 'um pet shop', nome: 'Bacia', faz: 'O dono escolhe banho, tosa ou escovação, e o pedido segue pronto para o WhatsApp.', nota: 'Demonstração', cor: '#3f8cff' },
  { id: 'bola-7', ramo: 'um restaurante', nome: 'Restaurante Bola 7', faz: 'O cardápio fica à mão no celular e a reserva de mesa vai pelo WhatsApp.', nota: 'Reservas', cor: '#3fae7c' },
  { id: 'arranque', ramo: 'uma academia', nome: 'Arranque Academia', faz: 'Quem nunca treinou encontra a modalidade e pede uma visita.', nota: 'Demonstração', cor: '#ffc31a' },
  { id: 'pink-belly', ramo: 'uma loja de roupas', nome: 'Pink Belly Store', faz: 'As coleções viram um catálogo com fotos, e a página mostra como chegar à loja.', nota: 'Catálogo', cor: '#f0559b' },
  { id: 'forbs', ramo: 'uma marcenaria', nome: 'Forbs Móveis Planejados', faz: 'Os ambientes aparecem por tipo, perto do pedido de orçamento.', nota: 'Institucional', cor: '#a35cf5' },
];
const N = LISTA.length;

/** Passo da página dentro da janela: sai devagar, anda constante e chega devagar. */
function passo(t, m = 0.16) {
  t = limita(t);
  const v = 1 / (1 - m);
  if (t < m) return (v * t * t) / (2 * m);
  if (t > 1 - m) return 1 - (v * (1 - t) ** 2) / (2 * m);
  return v * (t - m / 2);
}

export function Vitrine() {
  const raiz = React.useRef(null);
  const [ativo, mudaAtivo] = React.useState(0);
  const calma = usaCalma();
  const st = React.useRef(null);
  // As tiras são grandes: carrega a primeira ao chegar perto e, depois, sempre uma adiante.
  const [perto, mudaPerto] = React.useState(-1);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mudaPerto((v) => Math.max(v, 1)); io.disconnect(); } }, { rootMargin: '1200px' });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => { mudaPerto((v) => (v < 0 ? v : Math.max(v, ativo + 1))); }, [ativo]);

  React.useEffect(() => {
    if (calma) return;
    const el = raiz.current;
    const q = gsap.utils.selector(el);
    const fio = q('.vitrine__fio i');
    const telas = q('.vitrine__telas').map((g) => ({
      g, alto: 1,
      folhas: [...g.children].map((f) => ({ f, img: f.firstElementChild, sombra: f.lastElementChild, h: 1 })),
    }));
    const est = { p: 0 };
    let atual = 0;
    const pinta = () => {
      const p = est.p;
      const i = limita(Math.floor(p + 0.12), 0, N - 1);
      if (i !== atual) { atual = i; mudaAtivo(i); }
      telas.forEach(({ alto, folhas }, g) => {
        // O celular vem um instante depois do computador, para os dois não andarem colados.
        const q = p - g * 0.02;
        folhas.forEach(({ f, img, sombra, h: altura }, k) => {
          const entra = k === 0 ? 1 : trecho(q, k - 0.24, k + 0.02);
          const sai = k === N - 1 ? 0 : trecho(q, k + 0.76, k + 1.02);
          const ve = entra > 0 && sai < 1;
          f.style.visibility = ve ? 'visible' : 'hidden';
          if (!ve) return;
          f.style.transform = `translate3d(0,${(1 - entra) * 101 - sai * 22}%,0)`;
          sombra.style.opacity = sai * 0.55;
          const anda = passo((q - k - 0.03) / (k === N - 1 ? 0.9 : 0.72));
          img.style.transform = `translate3d(0,${-anda * Math.max(0, altura - alto)}px,0)`;
        });
      });
      fio.forEach((f, k) => { f.style.transform = `scaleX(${limita(p - k)})`; });
    };
    const mede = () => {
      telas.forEach((t) => {
        t.alto = t.g.clientHeight;
        t.folhas.forEach((x) => { x.h = x.img.offsetHeight; });
      });
      pinta();
    };
    const ro = new ResizeObserver(mede);
    telas.forEach((t) => ro.observe(t.g));
    const a = gsap.to(est, { p: N, ease: 'none', onUpdate: pinta, scrollTrigger: { trigger: el, start: 'top 64px', end: 'bottom bottom', scrub: 1 } });
    st.current = a.scrollTrigger;
    mede();
    return () => { st.current = null; ro.disconnect(); a.scrollTrigger.kill(); a.kill(); };
  }, [calma]);

  const vai = (i) => {
    if (!st.current) return mudaAtivo(i);
    const { start, end } = st.current;
    rola(start + ((i + 0.04) / N) * (end - start));
  };
  const s = LISTA[ativo];

  const telas = (tipo) => (
    <div className="vitrine__telas" data-de={tipo}>
      {LISTA.map((x, i) => {
        const [w, a] = medidas[`${x.id}-${tipo}`];
        return (
          <div key={x.id} className="vitrine__folha" data-vez={(calma && i === ativo) || undefined}>
            <img src={i <= perto ? `${BASE}cena/${x.id}-${tipo}.webp` : undefined} width={w} height={a}
              alt={i === ativo && tipo === 'pc' ? `Página do site ${x.nome}` : ''} decoding="async" />
            <i aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );

  return (
    <section ref={raiz} id="vitrine" className="vitrine" data-calma={calma || undefined} style={{ '--cor': s.cor, '--n': N }} aria-label="Exemplos por tipo de negócio">
      <div className="vitrine__fixo">
        <div className="vitrine__luz" aria-hidden="true" />
        <div className="vitrine__miolo">
          <h2 className="vitrine__titulo font-display">
            <span className="sr-only">Se você tem um negócio local, seu site pode ser assim.</span>
            <span aria-hidden="true">Se você tem</span>
            <span aria-hidden="true" className="vitrine__roda">
              {LISTA.map((x, i) => <span key={x.id} data-pos={i === ativo ? 'agora' : i < ativo ? 'antes' : 'depois'}>{x.ramo},</span>)}
            </span>
            <span aria-hidden="true">seu site pode ser assim.</span>
          </h2>

          <div className="vitrine__cena">
            <div className="janela vitrine__pc">
              <div className="janela__barra"><i /><i /><i />{LISTA.map((x, i) => <span key={x.id} data-vez={i === ativo || undefined}>{x.nome}</span>)}</div>
              <div className="janela__tela">{telas('pc')}</div>
            </div>
            <div className="celular vitrine__cel">
              <div className="celular__tela">{telas('cel')}</div>
            </div>
          </div>

          <div className="vitrine__lado">
            <div className="vitrine__fichas">
              {LISTA.map((x, i) => (
                <div key={x.id} className="vitrine__ficha" data-pos={i === ativo ? 'agora' : i < ativo ? 'antes' : 'depois'} inert={i !== ativo}>
                  <h3 className="font-display">{x.nome}</h3>
                  <p>{x.faz}</p>
                  <a href={`${SITES}${x.id}/`} target="_blank" rel="noopener noreferrer" className="btn-premium-secondary vitrine__abrir">Abrir este site</a>
                </div>
              ))}
            </div>
            <div className="vitrine__fio" role="group" aria-label="Escolher o exemplo">
              {LISTA.map((x, i) => (
                <button key={x.id} type="button" aria-pressed={i === ativo} aria-label={x.nome} onClick={() => vai(i)}><span><i /></span></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
