// Orçamento: a pessoa monta o site com escolhas simples, vê a página se
// formar ao lado e sai com a mensagem pronta. Preços e regras são os da oferta.
import { React, h } from './react.js';
import { Titulo } from './Titulo.jsx';

const RAMOS = [
  { nome: 'Barbearia', tem: 'uma barbearia', sua: 'Sua barbearia', cor: '#a8672f', itens: ['Corte', 'Barba', 'Corte e barba'] },
  { nome: 'Pet shop', tem: 'um pet shop', sua: 'Seu pet shop', cor: '#0f7f78', itens: ['Banho', 'Tosa', 'Banho e tosa'] },
  { nome: 'Academia', tem: 'uma academia', sua: 'Sua academia', cor: '#1f3fd0', itens: ['Musculação', 'Funcional', 'Dança'] },
  { nome: 'Restaurante', tem: 'um restaurante', sua: 'Seu restaurante', cor: '#1d6b46', itens: ['Almoço', 'Porções', 'Bebidas'] },
  { nome: 'Loja', tem: 'uma loja', sua: 'Sua loja', cor: '#b8286f', itens: ['Novidades', 'Mais pedidos', 'Coleções'] },
  { nome: 'Clínica', tem: 'uma clínica', sua: 'Sua clínica', cor: '#24709e', itens: ['Consulta', 'Avaliação', 'Retorno'] },
  { nome: 'Outro', tem: 'um negócio', sua: 'Seu negócio', cor: '#2563eb', itens: ['Serviço um', 'Serviço dois', 'Serviço três'] },
];
const PARTES = [
  { id: 'servicos', nome: 'Serviços', diz: 'mostre meus serviços' },
  { id: 'mapa', nome: 'Endereço e mapa', diz: 'tenha o endereço com mapa' },
  { id: 'zap', nome: 'Contato pelo WhatsApp', diz: 'leve o cliente para o meu WhatsApp' },
  { id: 'catalogo', nome: 'Catálogo', diz: 'tenha um catálogo', mais: true },
  { id: 'agenda', nome: 'Pedido de horário', diz: 'receba pedidos de horário', mais: true },
  { id: 'textos', nome: 'Ajuda com os textos', diz: 'tenha ajuda com os textos', mais: true },
];

const lista = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a.at(-1));

function escreve(ramo, partes, plano, gostei) {
  const pede = PARTES.filter((p) => partes.includes(p.id)).map((p) => p.diz);
  return ['Oi, Cauan!', gostei && `Gostei do projeto ${gostei}.`,
    `Tenho ${ramo.tem} e quero um site${pede.length ? ' que ' + lista(pede) : ''}.`,
    plano && 'Também quero a hospedagem com manutenção.', 'Podemos conversar sobre o orçamento?'].filter(Boolean).join(' ');
}

const Parte = ({ mostra, className, children }) => (
  <div className="maquete__parte" data-mostra={mostra || undefined}><div><div className={className}>{children}</div></div></div>
);

export function Orcamento({ interestedIn, zap, direct, icone }) {
  const [r, mudaRamo] = React.useState(0);
  const [partes, mudaPartes] = React.useState(['servicos', 'mapa', 'zap']);
  const [plano, mudaPlano] = React.useState(false);
  const [propria, mudaPropria] = React.useState(null); // texto editado à mão
  const [falhou, mudaFalhou] = React.useState(false);
  const campo = React.useRef(null);
  const ramo = RAMOS[r];
  const tem = (id) => partes.includes(id);
  const maior = PARTES.some((p) => p.mais && tem(p.id));
  const texto = propria ?? escreve(ramo, partes, plano, interestedIn);
  const troca = (id) => mudaPartes((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  async function abreDirect(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || falhou) return;
    e.preventDefault();
    if (!texto.trim()) return campo.current.focus();
    try { await navigator.clipboard.writeText(texto); window.location.assign(direct); }
    catch { mudaFalhou(true); campo.current.focus(); campo.current.select(); }
  }

  return (
    <section id="contato" className="orcamento" style={{ '--ramo': ramo.cor }}>
      <div className="orcamento__miolo">
        <header className="orcamento__topo">
          <Titulo className="orcamento__titulo font-display">Como seria o site do seu negócio?</Titulo>
          <p>Sou o Cauan, da Fineform Studio. Escolha as partes e veja a página se formar. No fim, a mensagem já sai pronta para a gente conversar.</p>
        </header>

        <div className="orcamento__escolhas">
          <fieldset>
            <legend className="font-display">Eu tenho</legend>
            <div className="orcamento__fichas">
              {RAMOS.map((x, i) => <button key={x.nome} type="button" className="ficha" aria-pressed={i === r} onClick={() => mudaRamo(i)}>{x.nome === 'Outro' ? 'Outro negócio' : x.nome}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display">Meu site precisa de</legend>
            <div className="orcamento__fichas">
              {PARTES.map((x) => <button key={x.id} type="button" className="ficha ficha--parte" aria-pressed={tem(x.id)} onClick={() => troca(x.id)}><i aria-hidden="true" />{x.nome}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display">Depois de publicado</legend>
            <button type="button" role="switch" aria-checked={plano} className="chave" onClick={() => mudaPlano(!plano)}>
              <i aria-hidden="true" />
              <span><b>Hospedagem e manutenção por <span style={{ whiteSpace: 'nowrap' }}>R$ 50/mês</span></b><small>Inclui acompanhamento e pequenos ajustes, conforme o plano combinado.</small></span>
            </button>
          </fieldset>
        </div>

        <div className="orcamento__lado">
          <div className="maquete" aria-hidden="true">
            <div className="maquete__capa">
              <span className="maquete__menu"><i /><i /><i /></span>
              {RAMOS.map((x, i) => <strong key={x.nome} className="font-display" data-vez={i === r || undefined}>{x.sua}</strong>)}
              <Parte mostra={tem('textos')} className="maquete__textos"><i /><i /></Parte>
            </div>
            <Parte mostra={tem('servicos')} className="maquete__servicos">{ramo.itens.map((x, i) => <span key={i}>{x}</span>)}</Parte>
            <Parte mostra={tem('catalogo')} className="maquete__catalogo"><i /><i /><i /><i /></Parte>
            <Parte mostra={tem('agenda')} className="maquete__agenda">{[...Array(14)].map((_, i) => <i key={i} data-on={i === 9 || undefined} />)}</Parte>
            <Parte mostra={tem('mapa')} className="maquete__mapa">
              <svg viewBox="0 0 300 74" preserveAspectRatio="xMidYMid slice"><path d="M-5 52 90 30 190 46 310 12M60-5 84 80M150-5 138 80M236-5 250 80" /><circle cx="143" cy="38" r="8" /></svg>
            </Parte>
            <Parte mostra={tem('zap')} className="maquete__zap"><span><svg viewBox="0 0 24 24"><path d={icone} /></svg>Chamar no WhatsApp</span></Parte>
          </div>
          <div className="orcamento__preco" aria-live="polite" aria-atomic="true">
            <span className="sr-only">A partir de R$ {maior ? 500 : 250}{plano ? ', mais R$ 50 por mês' : ''}.</span>
            <div aria-hidden="true">
              <span>A partir de</span>
              <strong className="font-display">R$ <span className="rolo" data-maior={maior || undefined}><i>250</i><i>500</i></span></strong>
              <span className="orcamento__mes" data-mostra={plano || undefined}>+ R$ 50/mês</span>
            </div>
            <p>{maior ? 'Site personalizado. Catálogo e agenda são combinados conforme o projeto.' : 'Site essencial: uma página com o material que você já tem.'}</p>
          </div>
        </div>

        <div className="orcamento__mensagem">
          <label htmlFor="quote-message" className="font-display">Sua mensagem</label>
          <div className="orcamento__balao">
            <textarea ref={campo} id="quote-message" rows={3} value={texto} onChange={(e) => { mudaPropria(e.target.value); mudaFalhou(false); }} />
          </div>
          <div className="orcamento__envia">
            <a href={zap + (texto.trim() ? '?text=' + encodeURIComponent(texto.trim()) : '')} target="_blank" rel="noreferrer" className="btn-premium-primary orcamento__botao">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icone} /></svg>Fechar projeto no WhatsApp
            </a>
            <a href={direct} onClick={abreDirect} className="btn-premium-secondary orcamento__botao orcamento__botao--dois">{falhou ? 'Abrir o Direct' : 'Copiar e abrir o Direct'}</a>
            {propria !== null && <button type="button" className="orcamento__refaz" onClick={() => mudaPropria(null)}>Refazer com as minhas escolhas</button>}
          </div>
          <p role="status">{falhou ? 'Copie o texto selecionado e abra o Direct para colar a mensagem.' : 'Você pode editar o texto. O valor final sai depois da conversa.'}</p>
        </div>
      </div>
    </section>
  );
}
