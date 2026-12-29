// O portfólio já carrega o React dentro do index-*.js. Em vez de baixar outra
// cópia, ele entrega a dele aqui (ver "montar" em index.jsx).
export let React;
export const usarReact = (r) => { React = r; };
export const h = (...a) => React.createElement(...a);
