// Aparece depois da abertura e sai de cena quando o contato já está na tela.
// No celular também se esconde nas cenas fixas, para não cobrir o texto.
import { React, h } from './react.js';

export function ZapFlutuante({ href, icone }) {
  const [mostra, muda] = React.useState(false);
  React.useEffect(() => {
    const vistos = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)));
      muda(vistos.size === 0);
    });
    document.querySelectorAll('#inicio, #contato, .studio-footer' + (innerWidth < 1024 ? ', #vitrine, #processo' : '')).forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <a href={href} target="_blank" rel="noreferrer" className="zap-flutuante btn-premium-primary" data-mostra={mostra || undefined} tabIndex={mostra ? 0 : -1} aria-hidden={!mostra} aria-label="Fechar projeto no WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icone} /></svg>
    </a>
  );
}
