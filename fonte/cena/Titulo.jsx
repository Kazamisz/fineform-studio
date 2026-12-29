// Título que entra em foco, palavra por palavra, conforme aparece na tela.
import { React, h } from './react.js';
import { gsap } from './gsap.js';
import { usaCalma } from './util.js';

export function Titulo({ children, className, as = 'h2' }) {
  const ref = React.useRef(null);
  const calma = usaCalma();
  React.useEffect(() => {
    if (calma) return;
    const a = gsap.fromTo(ref.current.querySelectorAll('.foco'),
      { opacity: 0.08, filter: 'blur(12px)', y: 14 },
      { opacity: 1, filter: 'blur(0px)', y: 0, stagger: 0.12, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 92%', end: 'top 52%', scrub: 1.1 } });
    return () => { a.scrollTrigger?.kill(); a.revert(); };
  }, [calma]);
  const texto = String(children);
  const p = texto.split(' ');
  return h(as, { ref, className }, <span className="sr-only">{texto}</span>,
    <span aria-hidden="true">{p.map((x, i) => <React.Fragment key={i}><span className="foco" style={{ '--i': i }}>{x}</span>{i < p.length - 1 ? ' ' : ''}</React.Fragment>)}</span>);
}
