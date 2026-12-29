import './cena.css';
import { usarReact } from './react.js';
import { Palco } from './Palco.jsx';
import { Vitrine } from './Vitrine.jsx';
import { Processo } from './Processo.jsx';
import { Titulo } from './Titulo.jsx';
import { Perguntas } from './Perguntas.jsx';
import { Assinatura } from './Assinatura.jsx';
import { Orcamento } from './Orcamento.jsx';
import { ligaRolagem, rola } from './rolagem.js';
import { ZapFlutuante } from './ZapFlutuante.jsx';

/** O index-*.js chama montar(React) uma vez e recebe os componentes prontos. */
export function montar(React) {
  usarReact(React);
  ligaRolagem();
  return { Palco, Vitrine, Processo, Titulo, Perguntas, Assinatura, ZapFlutuante, Orcamento, rola };
}
