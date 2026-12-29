import { React, h } from './react.js';
import { Titulo } from './Titulo.jsx';

// Só entra aqui o que já faz parte da oferta da Fineform.
const LISTA = [
  ['Quanto custa um site?', 'O site essencial começa em R$ 250 e o personalizado, em R$ 500. O valor fechado sai depois da conversa, quando já dá para saber o que a página precisa ter.'],
  ['Em quanto tempo fica pronto?', 'O prazo é combinado antes de começar, junto com o escopo e o investimento. Ele depende do tamanho do site e do material que você já tem.'],
  ['Preciso ter textos e fotos prontos?', 'No site essencial, a página usa o material que você já tem. No personalizado, o trabalho de texto e a organização visual entram no projeto.'],
  ['Preciso comprar um domínio?', 'Para começar, não. Se você já tem um domínio, ele pode ser usado no projeto.'],
  ['Dá para receber agendamentos pelo site?', 'Dá. A página pode enviar o pedido para o seu WhatsApp ou abrir a agenda que você já usa. Uma agenda própria é orçada à parte.'],
  ['O que entra nos R$ 50 por mês?', 'Hospedagem, acompanhamento e pequenos ajustes, conforme o plano combinado.'],
];

export function Perguntas() {
  const [aberta, abre] = React.useState(0);
  return (
    <section id="perguntas" className="perguntas">
      <div className="perguntas__miolo">
        <Titulo className="perguntas__titulo font-display">O que costumam perguntar antes de começar</Titulo>
        <div className="perguntas__lista">
          {LISTA.map(([p, r], i) => (
            <div key={p} className="pergunta" data-aberta={aberta === i || undefined}>
              <h3><button type="button" id={`pergunta-${i}`} aria-expanded={aberta === i} aria-controls={`resposta-${i}`} onClick={() => abre(aberta === i ? -1 : i)}>
                <span>{p}</span><i aria-hidden="true" />
              </button></h3>
              <div id={`resposta-${i}`} role="region" aria-labelledby={`pergunta-${i}`} className="pergunta__resposta" inert={aberta !== i}><div><p>{r}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
