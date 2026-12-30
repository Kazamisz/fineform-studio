// Os textos da página não podem ser selecionados. Imagens e cards continuam livres, e os campos
// de digitar também. O CSS (cena.css, "Seleção") já bloqueia; aqui é o reforço para o que escapar.
const LIVRE = 'input, textarea, [contenteditable=true], img, video, canvas';
const livre = (alvo) => !!(alvo?.nodeType === 1 ? alvo : alvo?.parentElement)?.closest(LIVRE);

export function travaSelecao() {
  addEventListener('selectstart', (e) => { if (!livre(e.target)) e.preventDefault(); }, { capture: true });
  document.addEventListener('selectionchange', () => {
    const s = getSelection();
    if (s && !s.isCollapsed && s.toString().trim() && !livre(document.activeElement)) s.removeAllRanges();
  });
}
