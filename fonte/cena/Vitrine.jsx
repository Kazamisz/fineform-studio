// Vitrine: a janela fica presa e troca de projeto conforme a rolagem.
import { React, h } from './react.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { BASE, limita, trecho, usaCalma } from './util.js';

const SITES = '/fineform-studio/sites/';
const LISTA = [
  { id: 'cedro', ramo: 'uma barbearia', nome: 'Cedro Barbearia', faz: 'O cliente escolhe o serviço, o dia e o horário. O pedido segue pronto para o WhatsApp.', nota: 'Demonstração', cor: '#d9a066' },
  { id: 'bola-7', ramo: 'um restaurante', nome: 'Restaurante Bola 7', faz: 'O cardápio fica à mão no celular e a reserva de mesa vai pelo WhatsApp.', nota: 'Reservas', cor: '#3fae7c' },
  { id: 'arranque', ramo: 'uma academia', nome: 'Arranque Academia', faz: 'Quem nunca treinou encontra a modalidade e pede uma visita.', nota: 'Demonstração', cor: '#ffc31a' },
  { id: 'pink-belly', ramo: 'uma loja de roupas', nome: 'Pink Belly Store', faz: 'As coleções viram um catálogo com fotos, e a página mostra como chegar à loja.', nota: 'Catálogo', cor: '#f0559b' },
  { id: 'forbs', ramo: 'uma marcenaria', nome: 'Forbs Móveis Planejados', faz: 'Os ambientes aparecem por tipo, perto do pedido de orçamento.', nota: 'Institucional', cor: '#a35cf5' },
];
const N = LISTA.length;
const COLS = 16;

/** Cobre a tela com quadradinhos fora de ordem. c: 0 = nada, 1 = tudo. */
function cobre(canvas, c, cor, semente) {
  const w = canvas.clientWidth, a = canvas.clientHeight;
  if (canvas.width !== w || canvas.height !== a) { canvas.width = w; canvas.height = a; }
  const x = canvas.getContext('2d');
  x.clearRect(0, 0, w, a);
  if (c <= 0) return;
  const cols = w < 420 ? 9 : COLS;
  const l = w / cols, lins = Math.ceil(a / l);
  const tons = ['#fff0', '#0000001f', '#00000038', '#ffffff24'];
  for (let j = 0; j < lins; j++) for (let i = 0; i < cols; i++) {
    const r = Math.sin((i * 12.9898 + j * 78.233 + semente) * 1.7) * 43758.5453;
    const v = (r - Math.floor(r)) * 0.55 + (j / lins) * 0.3;
    const k = limita((c - v * 0.85) / 0.2);
    if (k > 0) { const s = l * k + 0.7; const q = [i * l + (l - s) / 2, j * l + (l - s) / 2, s, s]; x.fillStyle = cor; x.fillRect(...q); x.fillStyle = tons[Math.floor(Math.abs(r)) % 4]; x.fillRect(...q); }
  }
}

export function Vitrine() {
  const raiz = React.useRef(null);
  const [ativo, mudaAtivo] = React.useState(0);
  const calma = usaCalma();
  const st = React.useRef(null);

  React.useEffect(() => {
    if (calma) return;
    const el = raiz.current;
    const q = gsap.utils.selector(el);
    const telas = q('.vitrine__pixels');
    const fio = q('.vitrine__fio i');
    const segundas = [...Array(N)].map((_, i) => q(`[data-i="${i}"].segunda`));
    const est = { p: 0 };
    let atual = 0, cobria = false;
    const pinta = () => {
      const p = Math.min(est.p, N - 0.0001);
      const i = Math.floor(p), t = p - i;
      if (i !== atual) { atual = i; mudaAtivo(i); }
      // Dentro de um projeto: a segunda tela sobe por cima da primeira.
      segundas.forEach((par, k) => {
        const v = k < i ? 1 : k > i ? 0 : 0;
        par.forEach((im, m) => {
          const s = k === i ? trecho(t, 0.36 + m * 0.05, 0.62 + m * 0.05) : v;
          im.style.clipPath = `inset(${(1 - s) * 100}% 0 0 0)`;
          im.style.transform = `translateY(${(1 - s) * 7}%)`;
        });
      });
      // Entre projetos: os quadradinhos cobrem, a imagem troca, eles saem.
      const j = Math.round(p);
      const c = j >= 1 && j <= N - 1 ? 1 - Math.abs(p - j) / 0.17 : 0;
      if (c > 0 || cobria) telas.forEach((x, m) => cobre(x, c * 1.12, LISTA[j]?.cor ?? '#000', j * 9 + m));
      cobria = c > 0;
      fio.forEach((f, k) => { f.style.transform = `scaleX(${limita(p - k)})`; });
    };
    const a = gsap.to(est, { p: N, ease: 'none', onUpdate: pinta, scrollTrigger: { trigger: el, start: 'top 64px', end: 'bottom bottom', scrub: 0.45 } });
    st.current = a.scrollTrigger;
    pinta();
    return () => { st.current = null; a.scrollTrigger.kill(); a.kill(); };
  }, [calma]);

  const vai = (i) => {
    if (!st.current) return mudaAtivo(i);
    const { start, end } = st.current;
    scrollTo({ top: start + ((i + 0.24) / N) * (end - start), behavior: 'smooth' });
  };
  const s = LISTA[ativo];

  const imagens = (tipo) => LISTA.map((x, i) => (
    <React.Fragment key={x.id}>
      <img src={`${BASE}cena/${x.id}-${tipo}-1.webp`} alt={i === ativo && tipo === 'pc' ? `Abertura do site ${x.nome}` : ''} data-vez={i === ativo || undefined} decoding="async" />
      <img src={`${BASE}cena/${x.id}-${tipo}-2.webp`} alt="" className="segunda" data-i={i} data-vez={i === ativo || undefined} decoding="async" />
    </React.Fragment>
  ));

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
              <div className="janela__barra"><i /><i /><i /><span>{s.nome}</span></div>
              <div className="janela__tela">{imagens('pc')}<canvas className="vitrine__pixels" aria-hidden="true" /></div>
            </div>
            <div className="celular vitrine__cel">
              <div className="celular__tela">{imagens('cel')}<canvas className="vitrine__pixels" aria-hidden="true" /></div>
            </div>
          </div>

          <div className="vitrine__lado">
            <div className="vitrine__ficha" key={s.id} aria-live="polite">
              <h3 className="font-display">{s.nome}</h3>
              <p>{s.faz}</p>
              <a href={`${SITES}${s.id}/`} target="_blank" rel="noopener noreferrer" className="btn-premium-secondary vitrine__abrir">Abrir este site</a>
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
