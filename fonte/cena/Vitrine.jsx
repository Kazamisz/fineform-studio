// Vitrine: a janela fica presa e a rolagem troca de site. Cada site aparece em movimento,
// com as animações originais, em um vídeo leve e sem controles (gravado por fonte/gravar.js).
// Rolar a página adianta o vídeo; só o site que está na tela toca.
import { React, h } from './react.js';
import { gsap } from './gsap.js';
import { rola } from './rolagem.js';
import { BASE, limita, trecho, usaCalma, usaMidia } from './util.js';

const SITES = '/fineform-studio/sites/';
const LISTA = [
  { id: 'bacia', ramo: 'um pet shop', nome: 'Bacia', faz: 'O dono escolhe banho, tosa ou escovação, e o pedido segue pronto para o WhatsApp.', nota: 'Demonstração', cor: '#3f8cff' },
  { id: 'bola-7', ramo: 'um restaurante', nome: 'Restaurante Bola 7', faz: 'O cardápio fica à mão no celular e a reserva de mesa vai pelo WhatsApp.', nota: 'Reservas', cor: '#3fae7c' },
  { id: 'arranque', ramo: 'uma academia', nome: 'Arranque Academia', faz: 'Quem nunca treinou encontra a modalidade e pede uma visita.', nota: 'Demonstração', cor: '#ffc31a' },
  { id: 'vaidosa', ramo: 'uma loja de roupas', nome: 'Vaidosa Plus Size', faz: 'O cliente busca a peça por categoria, vê as fotos e chama a loja no WhatsApp.', nota: 'Catálogo', cor: '#d6407f' },
  { id: 'forbs', ramo: 'uma marcenaria', nome: 'Forbs Móveis Planejados', faz: 'Os ambientes aparecem por tipo, perto do pedido de orçamento.', nota: 'Institucional', cor: '#a35cf5' },
];
const N = LISTA.length;

export function Vitrine() {
  const raiz = React.useRef(null);
  const [ativo, mudaAtivo] = React.useState(0);
  const calma = usaCalma();
  // No celular o computador é só um fundo: ali fica a imagem parada, sem gastar vídeo.
  const largo = usaMidia('(min-width: 1024px)');
  const st = React.useRef(null);
  const aoCarregar = React.useRef(null);
  // Os vídeos só baixam quando precisam: o primeiro ao chegar perto e, depois, sempre uma adiante.
  const [perto, mudaPerto] = React.useState(-1);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mudaPerto((v) => Math.max(v, 1)); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => { mudaPerto((v) => (v < 0 ? v : Math.max(v, ativo + 1))); }, [ativo]);

  React.useEffect(() => {
    if (calma) return;
    const el = raiz.current;
    const q = gsap.utils.selector(el);
    const fio = q('.vitrine__fio i');
    const telas = q('.vitrine__telas').map((g) => [...g.children].map((f) => ({ f, filme: f.querySelector('video'), sombra: f.lastElementChild })));
    const est = { p: 0 };
    let atual = 0, naTela = false, ritmo = 1;
    const toca = (filme, ve) => {
      if (!filme?.src) return;
      if (ve && naTela) { if (filme.paused) filme.play().catch(() => {}); }
      else if (!filme.paused) filme.pause();
      if (!ve && filme.currentTime > 0) filme.currentTime = 0;
    };
    const pinta = () => {
      const p = est.p;
      const i = limita(Math.floor(p + 0.16), 0, N - 1);
      if (i !== atual) { atual = i; mudaAtivo(i); }
      telas.forEach((folhas, g) => {
        // O celular vem um instante depois do computador, para os dois não andarem colados.
        const q = p - g * 0.02;
        folhas.forEach(({ f, filme, sombra }, k) => {
          const entra = k === 0 ? 1 : trecho(q, k - 0.34, k + 0.02);
          const sai = k === N - 1 ? 0 : trecho(q, k + 0.66, k + 1.02);
          const ve = entra > 0 && sai < 1;
          f.style.visibility = ve ? 'visible' : 'hidden';
          toca(filme, ve);
          if (!ve) return;
          f.style.transform = `translate3d(0,${(1 - entra) * 101 - sai * 22}%,0)`;
          sombra.style.opacity = sai * 0.55;
        });
      });
      fio.forEach((f, k) => { f.style.transform = `scaleX(${limita(p - k)})`; });
    };
    const io = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; pinta(); }, { rootMargin: '10%' });
    io.observe(el);
    // Quem rola mais rápido vê o site passar mais rápido, sem solavanco.
    const acelera = () => {
      if (!naTela || !st.current) return;
      const quer = limita(1 + Math.abs(st.current.getVelocity()) / 900, 1, 2.6);
      ritmo += (quer - ritmo) * 0.05;
      const r = Math.round(ritmo * 10) / 10;
      telas.forEach((folhas) => folhas.forEach(({ filme }) => { if (filme && !filme.paused && filme.playbackRate !== r) filme.playbackRate = r; }));
    };
    gsap.ticker.add(acelera);
    aoCarregar.current = pinta;
    const a = gsap.to(est, { p: N, ease: 'none', onUpdate: pinta, scrollTrigger: { trigger: el, start: 'top 64px', end: 'bottom bottom', scrub: 1 } });
    st.current = a.scrollTrigger;
    pinta();
    return () => { st.current = null; aoCarregar.current = null; io.disconnect(); gsap.ticker.remove(acelera); a.scrollTrigger.kill(); a.kill(); };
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
