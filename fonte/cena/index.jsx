import './cena.css';
import { usarReact } from './react.js';
import { Palco } from './Palco.jsx';
import { Vitrine } from './Vitrine.jsx';
import { Colecao } from './Colecao.jsx';
import { Processo } from './Processo.jsx';
import { Titulo } from './Titulo.jsx';
import { Perguntas } from './Perguntas.jsx';
import { Assinatura } from './Assinatura.jsx';
import { Orcamento } from './Orcamento.jsx';
import { ligaRolagem, rola, trava, solta } from './rolagem.js';
import { iniciaAbertura } from './abertura.js';
import { travaSelecao } from './selecao.js';
import { ZapFlutuante } from './ZapFlutuante.jsx';

/** O index-*.js chama montar(React) uma vez e recebe os componentes prontos. */
export function montar(React) {
  usarReact(React);
  travaSelecao();
  ligaRolagem();
  iniciaAbertura(trava, solta);
  return { Palco, Vitrine, Colecao, Processo, Titulo, Perguntas, Assinatura, ZapFlutuante, Orcamento, rola };
}
