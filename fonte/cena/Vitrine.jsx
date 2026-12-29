// Vitrine: a janela fica presa e a rolagem troca de site. Cada site aparece em movimento,
// com as animações originais, em um vídeo leve e sem controles (gravado por fonte/gravar.js).
// Quando o vídeo termina, a página rola sozinha até o próximo projeto. Rolar também troca,
// a qualquer hora, e adianta o vídeo; só o site que está na tela toca.
import { React, h } from './react.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { rola } from './rolagem.js';
import { BASE, limita, usaCalma, usaMidia } from './util.js';

const SITES = '/fineform-studio/sites/';
// ramo é a palavra grande do título; em é a largura dela (em "em"), para cada uma encher a coluna.
const LISTA = [
  { id: 'bacia', ramo: 'pet shop', em: 3.8, nome: 'Bacia', faz: 'O dono escolhe banho, tosa ou escovação, e o pedido segue pronto para o WhatsApp.', nota: 'Demonstração', cor: '#3f8cff' },
  { id: 'bola-7', ramo: 'restaurante', em: 5.08, nome: 'Restaurante Bola 7', faz: 'O cardápio fica à mão no celular e a reserva de mesa vai pelo WhatsApp.', nota: 'Reservas', cor: '#3fae7c' },
  { id: 'arranque', ramo: 'academia', a: true, em: 4.26, nome: 'Arranque Academia', faz: 'Quem nunca treinou encontra a modalidade e pede uma visita.', nota: 'Demonstração', cor: '#ffc31a' },
  { id: 'vaidosa', ramo: 'loja de roupas', a: true, em: 5.95, nome: 'Vaidosa Plus Size', faz: 'O cliente busca a peça por categoria, vê as fotos e chama a loja no WhatsApp.', nota: 'Catálogo', cor: '#d6407f' },
  { id: 'forbs', ramo: 'marcenaria', a: true, em: 4.96, nome: 'Forbs Móveis Planejados', faz: 'Os ambientes aparecem por tipo, perto do pedido de orçamento.', nota: 'Institucional', cor: '#a35cf5' },
];
const N = LISTA.length;
const EMENDA = 0.7; // os últimos instantes de cada vídeo voltam ao começo dele (só servem para repetir)

export function Vitrine() {
  const raiz = React.useRef(null);
  const [ativo, mudaAtivo] = React.useState(0);
  const calma = usaCalma();
  // No celular o computador é só um fundo: ali fica a imagem parada, sem gastar vídeo.
  const largo = usaMidia('(min-width: 640px)');
  const st = React.useRef(null);
  const vaiRef = React.useRef(null);
  const aoCarregar = React.useRef(null);
  // Os vídeos só baixam quando precisam: o primeiro ao chegar perto e, depois, sempre uma adiante.
  const [perto, mudaPerto] = React.useState(-1);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mudaPerto((v) => Math.max(v, 1)); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => { mudaPerto((v) => (v < 0 ? v : Math.max(v, ativo + 1))); }, [ativo]);
  // Quando um vídeo novo entra na página, confere se já é hora de tocar.
  React.useEffect(() => { aoCarregar.current?.(); }, [perto, largo]);

  React.useEffect(() => {
    if (calma) return;
    const el = raiz.current;
    const q = gsap.utils.selector(el);
    const fio = q('.vitrine__fio i');
    const telas = q('.vitrine__telas').map((g) => [...g.children].map((f) => ({ f, get filme() { return f.querySelector('video'); }, sombra: f.lastElementChild })));
    const pos = telas.map(() => ({ v: 0 })); // onde cada tela está: 0 = primeiro projeto, 1 = segundo...
    let atual = 0, naTela = false, ritmo = 1;
    // Um vídeo acabou quando chega na emenda. O último projeto não acaba: fica repetindo.
    const parte = (filme) => (filme?.duration ? limita(filme.currentTime / (filme.duration - EMENDA)) : 0);
    const acabou = (filme, k) => k < N - 1 && parte(filme) >= 1;
    const toca = (filme, ve, k) => {
      if (!filme?.src) return;
      if (ve && naTela && !acabou(filme, k)) { if (filme.paused) filme.play().catch(() => {}); }
      else if (!filme.paused) filme.pause();
      if (!ve && filme.currentTime > 0) filme.currentTime = 0;
    };
    const pinta = () => {
      telas.forEach((folhas, g) => {
        const { v } = pos[g];
        folhas.forEach(({ f, filme, sombra }, k) => {
          const entra = k === 0 ? 1 : limita(v - k + 1);
          const sai = k === N - 1 ? 0 : limita(v - k);
          const ve = entra > 0 && sai < 1;
          f.style.visibility = ve ? 'visible' : 'hidden';
          toca(filme, ve, k);
          if (!ve) return;
          f.style.transform = `translate3d(0,${(1 - entra) * 101 - sai * 22}%,0)`;
          sombra.style.opacity = sai * 0.55;
        });
      });
    };
    // A rolagem só decide qual projeto é a vez. A troca é uma animação própria, que
    // começa e termina sozinha: nunca fica parada no meio, mesmo se a pessoa parar de rolar.
    const escolhe = (p) => {
      const i = limita(p >= atual ? Math.floor(p) : Math.floor(p + 0.06), 0, N - 1);
      if (i === atual) return;
      atual = i;
      mudaAtivo(i);
      pos.forEach((o, g) => {
        const andando = Math.abs(o.v - Math.round(o.v)) > 0.001;
        gsap.to(o, { v: i, duration: 1.15, delay: g * 0.07, ease: andando ? 'power2.out' : 'power2.inOut', overwrite: true, onUpdate: pinta });
      });
    };
    // Passa para o próximo quando o vídeo termina, se a pessoa não estiver mexendo na página.
    let mexeu = 0, passando = 0;
    const mexe = () => { mexeu = performance.now(); };
    const gestos = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'];
    gestos.forEach((n) => addEventListener(n, mexe, { passive: true }));
    const confere = () => {
      const filmes = telas.map((folhas) => folhas[atual].filme).filter((f) => f?.src);
      const quanto = filmes.length ? Math.min(...filmes.map(parte)) : 0;
      fio.forEach((f, k) => { f.style.transform = `scaleX(${k < atual ? 1 : k === atual ? quanto : 0})`; });
      filmes.forEach((f) => { if (!f.paused && acabou(f, atual)) f.pause(); });
      const t = performance.now();
      if (quanto < 1 || atual === N - 1 || !st.current?.isActive || t - mexeu < 900 || t - passando < 2600) return;
      if (el.querySelector('.vitrine__abrir:is(:hover, :focus-visible)') || document.querySelector('dialog[open], [role=dialog]')) return;
      passando = t;
      vaiRef.current(atual + 1);
    };
    const io = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; pinta(); }, { rootMargin: '10%' });
    io.observe(el);
    // Quem rola mais rápido vê o site passar mais rápido, sem solavanco.
    let quadros = 0;
    const acelera = () => {
      if (!naTela || !st.current) return;
      // De tempos em tempos confere os vídeos: se o navegador pausou algum, ele volta a tocar.
      if (++quadros % 20 === 0) pinta();
      confere();
      const quer = performance.now() - passando < 2600 ? 1 : limita(1 + Math.abs(st.current.getVelocity()) / 900, 1, 2.6);
      ritmo += (quer - ritmo) * 0.05;
      const r = Math.round(ritmo * 10) / 10;
      telas.forEach((folhas) => folhas.forEach(({ filme }) => { if (filme && !filme.paused && filme.playbackRate !== r) filme.playbackRate = r; }));
    };
    gsap.ticker.add(acelera);
    aoCarregar.current = pinta;
    const gatilho = ScrollTrigger.create({ trigger: el, start: 'top 64px', end: 'bottom bottom', onUpdate: (t) => escolhe(t.progress * N), onRefresh: (t) => escolhe(t.progress * N) });
    st.current = gatilho;
    pinta();
    return () => { st.current = null; aoCarregar.current = null; io.disconnect(); gsap.ticker.remove(acelera); gatilho.kill(); gsap.killTweensOf(pos); gestos.forEach((n) => removeEventListener(n, mexe)); };
  }, [calma]);

  const vai = (i) => {
    if (!st.current) return mudaAtivo(i);
    const { start, end } = st.current;
    rola(start + ((i + 0.25) / N) * (end - start));
  };
  vaiRef.current = vai;
  const s = LISTA[ativo];

  const telas = (tipo) => (
    <div className="vitrine__telas" data-de={tipo}>
      {LISTA.map((x, i) => {
        const base = `${BASE}cena/${x.id}-${tipo}`;
        const roda = !calma && (tipo === 'cel' || largo);
        return (
          <div key={x.id} className="vitrine__folha" data-vez={(calma && i === ativo) || undefined}>
            <img src={i <= perto ? `${base}.webp` : undefined} alt={i === ativo && tipo === 'pc' ? `Abertura do site ${x.nome}` : ''} decoding="async" />
            {roda && <video src={i <= perto ? `${base}.mp4` : undefined} muted loop playsInline preload="auto" disablePictureInPicture tabIndex={-1} aria-hidden="true" />}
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
            <span aria-hidden="true">Se você tem um<i className="vitrine__a" data-tem={s.a || undefined}>a</i></span>
            <span aria-hidden="true" className="vitrine__roda" style={{ '--em': s.em }}>
              {LISTA.map((x, i) => (
                <span key={x.id} data-pos={i === ativo ? 'agora' : i < ativo ? 'antes' : 'depois'} style={{ '--em': x.em }}>
                  {[...`${x.ramo},`].map((c, k) => <b key={k} style={{ '--k': k }}>{c}</b>)}
                </span>
              ))}
            </span>
            <span aria-hidden="true">seu site pode <br />ser assim.</span>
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
