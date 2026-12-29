// A maquete do orçamento: um site de verdade, em miniatura, que se monta com as escolhas.
// Cada negócio tem letra, foto e texto próprios. Ao ligar uma parte, a página rola até ela
// e uma moldura de edição mostra o que acabou de entrar. Só para ver: não recebe cliques.
import { React, h } from './react.js';
import { BASE, enquantoVisivel, limita, usaCalma } from './util.js';

const FOTOS = BASE + 'orcamento/';
const NOMES = { textos: 'Textos', servicos: 'Serviços', catalogo: 'Catálogo', agenda: 'Horários', mapa: 'Endereço', zap: 'WhatsApp' };
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function Maquete({ ramos, r, partes, icone }) {
  const quadro = React.useRef(null);
  const pagina = React.useRef(null);
  const caixa = React.useRef(null);
  const calma = usaCalma();
  const ramo = ramos[r];
  const tem = (id) => partes.includes(id);

  // Fotos: só baixam as do negócio escolhido, e só quando a seção está perto.
  const [vistos, mudaVistos] = React.useState([]);
  const [perto, mudaPerto] = React.useState(false);
  React.useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { mudaPerto(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(quadro.current);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => { if (perto) mudaVistos((v) => (v.includes(r) ? v : [...v, r])); }, [r, perto]);

  // Qual parte acabou de entrar?
  const antes = React.useRef(partes);
  const [nova, mudaNova] = React.useState(null);
  const foco = React.useRef(null);
  React.useEffect(() => {
    const id = partes.find((x) => !antes.current.includes(x));
    antes.current = partes;
    if (!id) return;
    foco.current = id;
    mudaNova(id);
    const t = setTimeout(() => mudaNova(null), 2400);
    return () => clearTimeout(t);
  }, [partes]);
  React.useEffect(() => { foco.current = null; }, [r]);

  // A página desliza até a parte em foco, e o card inclina de leve com o mouse.
  React.useEffect(() => {
    const el = quadro.current, pg = pagina.current, cx = caixa.current;
    let y = 0, ix = 0, iy = 0, ax = 0, ay = 0;
    // Se a página ficou maior que o quadro, ela passeia sozinha: tudo o que foi marcado aparece.
    let vez = 0, desde = performance.now(), visto = null;
    const para = enquantoVisivel(cx, () => {
      const agora = performance.now();
      if (foco.current !== visto) { visto = foco.current; desde = agora; vez = 0; }
      else if (agora - desde > 3200 && !calma) { desde = agora; vez = vez === 1 ? 0 : 1; visto = foco.current = null; }
      const alvo = foco.current && foco.current !== 'zap' && pg.querySelector(`[data-parte=${foco.current}]`);
      const max = Math.max(0, pg.offsetHeight - el.clientHeight);
      const quer = alvo ? limita(alvo.offsetTop + alvo.offsetHeight / 2 - el.clientHeight * 0.46, 0, max) : vez * max;
      y += (quer - y) * (calma ? 1 : alvo ? 0.065 : 0.03);
      pg.style.transform = `translate3d(0,${-y.toFixed(2)}px,0)`;
      if (calma) return;
      ix += (ax - ix) * 0.06; iy += (ay - iy) * 0.06;
      cx.style.transform = `perspective(1100px) rotateX(${iy.toFixed(3)}deg) rotateY(${ix.toFixed(3)}deg)`;
    });
    const area = cx.closest('section');
    const mexe = (e) => {
      if (e.pointerType === 'touch') return;
      const b = cx.getBoundingClientRect();
      ax = limita((e.clientX - b.left - b.width / 2) / innerWidth, -1, 1) * 9;
      ay = -limita((e.clientY - b.top - b.height / 2) / innerHeight, -1, 1) * 7;
    };
    const sai = () => { ax = ay = 0; };
    area.addEventListener('pointermove', mexe, { passive: true });
    area.addEventListener('pointerleave', sai);
    return () => { para(); area.removeEventListener('pointermove', mexe); area.removeEventListener('pointerleave', sai); };
  }, [calma]);

  const Selo = ({ id }) => (nova === id ? <span className="mq__selo"><b>{NOMES[id]}</b><i /><i /><i /><i /></span> : null);
  const parte = (id, dentro) => (
    <div className="mq__parte" data-parte={id} data-mostra={tem(id) || undefined}><div>{dentro}</div>{Selo({ id })}</div>
  );
  const troca = (campo) => ramos.map((x, i) => <span key={x.id} data-vez={i === r || undefined}>{x[campo]}</span>);
  const item = (k) => ({ backgroundImage: vistos.includes(r) ? `url(${FOTOS}${ramo.id}-itens.webp)` : undefined, backgroundPosition: `${k * 50}% 30%` });

  return (
    <div className="mq" ref={caixa} aria-hidden="true" data-ramo={ramo.id}>
      <div className="mq__barra">
        <span className="mq__marca">{ramo.sua.split(' ')[1][0].toUpperCase()}</span>
        <span className="mq__nome mq__troca">{troca('sua')}</span>
        <span className="mq__menu"><i /><i /></span>
      </div>
      <div className="mq__quadro" ref={quadro}>
        <div className="mq__pagina" ref={pagina}>
          <div className="mq__capa" data-parte="textos" data-textos={tem('textos') || undefined}>
            {ramos.map((x, i) => vistos.includes(i) && <img key={x.id} src={`${FOTOS}${x.id}.webp`} alt="" data-vez={i === r || undefined} />)}
            <div className="mq__dizeres">
              {ramos.map((x, i) => (
                <div key={x.id} data-vez={i === r || undefined} data-letra={x.id}>
                  <strong className="mq__sem">{x.sua}</strong>
                  <strong className="mq__com">{x.chamada}</strong>
                </div>
              ))}
              <div className="mq__apoio"><p className="mq__troca">{troca('apoio')}</p><span><i /><i /></span></div>
            </div>
            {Selo({ id: 'textos' })}
          </div>
          {parte('servicos', <ul className="mq__servicos">
            {ramo.itens.map((x, k) => <li key={k} style={{ '--k': k }}><i style={item(k)} /><b key={x}>{x}</b><span>Escolher</span></li>)}
          </ul>)}
          {parte('catalogo', <div className="mq__catalogo">
            {[1, 2, 0].map((k, n) => <i key={k} style={{ ...item(k), '--k': n }} />)}
          </div>)}
          {parte('agenda', <div className="mq__agenda">
            <b>Qual dia fica bom?</b>
            <div className="mq__dias">{DIAS.map((d, i) => <span key={d} data-on={i === 3 || undefined}>{d}</span>)}</div>
            <div className="mq__horas">{['Manhã', 'Tarde', 'Fim do dia'].map((x, i) => <span key={x} data-on={i === 1 || undefined}>{x}</span>)}</div>
          </div>)}
          {parte('mapa', <div className="mq__mapa">
            <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice">
              <path className="mq__quadra" d="M0 0h64v40H0zM78 0h92v34H78zM184 0h70v30h-70zM268 0h92v26h-92zM0 54h64v44H0zM184 44h70v46h-70zM268 40h92v44h-92zM0 112h64v38H0zM78 106h92v44H78zM184 104h70v46h-70zM268 98h92v52h-92z" />
              <path className="mq__praca" d="M78 48h92v44H78z" />
              <path className="mq__rota" d="M20 105h51V41h106v56h84" />
              <g className="mq__pino"><circle cx="261" cy="97" r="15" /><circle cx="261" cy="97" r="6" /></g>
            </svg>
            <div><b>Seu endereço</b><span>Como chegar</span></div>
          </div>)}
          <div className="mq__fim" />
        </div>
      </div>
      <div className="mq__zap" data-mostra={tem('zap') || undefined}><div>
        <span><svg viewBox="0 0 24 24"><path d={icone} /></svg>Chamar no WhatsApp</span>
      </div>{Selo({ id: 'zap' })}</div>
    </div>
  );
}
