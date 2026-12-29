// Um desenho liso com luz azul correndo por dentro, que sabe se desfazer em
// quadradinhos e virar uma imagem. Os quadradinhos só existem durante a troca.
import { limita, suave, trecho } from './util.js';

const novo = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const FUNDO = 44; // largura, em pontos, do campo de luz (é ampliado com suavização)

export class Malha {
  constructor(canvas, sobra = 0) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sobra = sobra;
    this.pts = [];
    this.mouse = { x: 0, y: 0, ax: 0, ay: 0, forca: 0, alvo: 0 };
  }

  mede(w, h) {
    const dpr = this.dpr = Math.min(devicePixelRatio || 1, 2);
    const s = this.sobra;
    this.w = w; this.h = h;
    this.canvas.width = (w + s * 2) * dpr;
    this.canvas.height = (h + s * 2) * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, s * dpr, s * dpr);
  }

  /** desenha(ctx, w, h) pinta a forma; area é o lugar dela; destino = {img,x,y,w,h,colunas}. */
  prepara({ desenha, area, destino, passo = 6 }) {
    const { dpr } = this;
    this.area = area;
    this.passo = passo;
    this.molde = novo(area.w * dpr, area.h * dpr);
    desenha(this.molde.getContext('2d'), this.molde.width, this.molde.height);
    this.folha = novo(this.molde.width, this.molde.height);
    this.campo = novo(FUNDO, FUNDO * area.h / area.w);
    this.luz = this.campo.getContext('2d').createImageData(this.campo.width, this.campo.height);
    this.pts = [];
    if (!destino) return;

    // Forma A: as células acesas do desenho.
    const c = novo(area.w / passo, area.h / passo);
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(this.molde, 0, 0, c.width, c.height);
    let d = x.getImageData(0, 0, c.width, c.height).data;
    const a = [];
    for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) {
      if (d[(j * c.width + i) * 4 + 3] > 100) a.push([area.x + (i + 0.5) * passo, area.y + (j + 0.5) * passo]);
    }
    // Forma B: a imagem em grade.
    const cols = destino.colunas, lado = destino.w / cols, lins = Math.ceil(destino.h / lado);
    const c2 = novo(cols, lins);
    const x2 = c2.getContext('2d', { willReadFrequently: true });
    x2.imageSmoothingQuality = 'high';
    x2.drawImage(destino.img, 0, 0, cols, lins);
    d = x2.getImageData(0, 0, cols, lins).data;
    const b = [];
    for (let j = 0; j < lins; j++) for (let i = 0; i < cols; i++) {
      const k = (j * cols + i) * 4;
      b.push([destino.x + (i + 0.5) * lado, destino.y + (j + 0.5) * lado, d[k], d[k + 1], d[k + 2]]);
    }
    // Mesma ordem diagonal nas duas: vizinhos continuam vizinhos no voo.
    const ordem = (p) => p[0] + p[1] * 0.35;
    a.sort((p, q) => ordem(p) - ordem(q));
    b.sort((p, q) => ordem(p) - ordem(q));
    const n = Math.max(a.length, b.length);
    this.lado = lado + 0.6;
    for (let i = 0; i < n; i++) {
      const p = a[Math.floor(i * a.length / n)];
      const s = Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1;
      const s2 = Math.abs(Math.sin(i * 311.7) * 24634.6345) % 1;
      const vez = ((p[1] - area.y) / area.h) * 0.3 + s * 0.16;
      this.pts.push({ ax: p[0], ay: p[1], b: b[Math.floor(i * b.length / n)], s, s2, vez });
    }
  }

  /** Quanto de azul há em um ponto, de 0 a 1. */
  onda(x, y, t) {
    const a = Math.sin(t * 0.0009 + x * 0.013 - y * 0.008);
    const b = Math.sin(t * 0.0006 - x * 0.006 - y * 0.012 + 1.7);
    let v = limita((a - 0.35) * 1.5) + limita((b - 0.62) * 2);
    const m = this.mouse;
    if (m.forca > 0.01) v += m.forca * Math.exp(-((x - m.x) ** 2 + (y - m.y) ** 2) / 9800);
    return limita(v);
  }

  /** p: 0 = desenho liso, 1 = imagem. entrada: 0 = escondido, 1 = inteiro. */
  pinta({ p = 0, entrada = 1, t = 0, tinta, brilho, alfa = 1 }) {
    const { ctx, sobra: so, area, passo, folha, dpr } = this;
    ctx.clearRect(-so, -so, this.w + so * 2, this.h + so * 2);
    if (alfa <= 0 || !area) return;
    const m = this.mouse;
    m.x += (m.ax - m.x) * 0.09; m.y += (m.ay - m.y) * 0.09; m.forca += (m.alvo - m.forca) * 0.05;

    const liso = 1 - trecho(p, 0.2, 0.5);
    if (liso > 0) {
      const f = folha.getContext('2d');
      f.setTransform(1, 0, 0, 1, 0, 0);
      f.globalCompositeOperation = 'copy';
      f.drawImage(this.molde, 0, 0);
      f.globalCompositeOperation = 'source-in';
      f.fillStyle = `rgb(${tinta})`;
      f.fillRect(0, 0, folha.width, folha.height);
      // Luz azul
      const { campo, luz } = this, d = luz.data;
      for (let j = 0, k = 0; j < campo.height; j++) for (let i = 0; i < campo.width; i++, k += 4) {
        d[k] = brilho[0]; d[k + 1] = brilho[1]; d[k + 2] = brilho[2];
        d[k + 3] = 255 * this.onda(area.x + (i / campo.width) * area.w, area.y + (j / campo.height) * area.h, t);
      }
      campo.getContext('2d').putImageData(luz, 0, 0);
      f.globalCompositeOperation = 'source-atop';
      f.imageSmoothingQuality = 'high';
      f.drawImage(campo, 0, 0, folha.width, folha.height);
      // Entrada: sobe com a borda esfumada
      if (entrada < 1) {
        const g = f.createLinearGradient(0, folha.height, 0, 0);
        g.addColorStop(limita(entrada * 1.4 - 0.4), '#000');
        g.addColorStop(limita(entrada * 1.4), 'transparent');
        f.globalCompositeOperation = 'destination-in';
        f.fillStyle = g;
        f.fillRect(0, 0, folha.width, folha.height);
      }
      // Os pedaços que já se soltaram deixam o lugar vazio
      f.globalCompositeOperation = 'source-over';
      if (p > 0) for (const q of this.pts) {
        if (p * 1.46 > q.vez) f.clearRect((q.ax - area.x - passo / 2) * dpr, (q.ay - area.y - passo / 2) * dpr, passo * dpr, passo * dpr);
      }
      ctx.globalAlpha = alfa * liso;
      ctx.drawImage(folha, area.x, area.y, area.w, area.h);
    }

    if (p <= 0) { ctx.globalAlpha = 1; return; }
    ctx.globalAlpha = alfa;
    for (const q of this.pts) {
      const bruto = p * 1.46 - q.vez;
      if (bruto <= 0) continue;
      const k = suave(limita(bruto));
      const arco = Math.sin(k * Math.PI);
      const az = k < 1 ? this.onda(q.ax, q.ay, t) * (1 - k) : 0;
      const x = q.ax + (q.b[0] - q.ax) * k + arco * (q.s - 0.5) * 80;
      const y = q.ay + (q.b[1] - q.ay) * k - arco * (8 + q.s2 * 44);
      const lado = (passo + 0.5 + (this.lado - passo - 0.5) * k) * (1 - arco * 0.42);
      const cor = (i) => { const c = tinta[i] + (brilho[i] - tinta[i]) * az; return (c + (q.b[i + 2] - c) * k) | 0; };
      ctx.fillStyle = `rgb(${cor(0)},${cor(1)},${cor(2)})`;
      ctx.fillRect(x - lado / 2, y - lado / 2, lado, lado);
    }
    ctx.globalAlpha = 1;
  }

  ouveMouse(alvo) {
    const m = this.mouse;
    const mexe = (e) => {
      if (e.pointerType === 'touch') return;
      const r = this.canvas.getBoundingClientRect();
      m.ax = e.clientX - r.left - this.sobra;
      m.ay = e.clientY - r.top - this.sobra;
      if (m.forca < 0.02) { m.x = m.ax; m.y = m.ay; }
      m.alvo = 1;
    };
    const sai = () => { m.alvo = 0; };
    alvo.addEventListener('pointermove', mexe, { passive: true });
    alvo.addEventListener('pointerleave', sai);
    return () => { alvo.removeEventListener('pointermove', mexe); alvo.removeEventListener('pointerleave', sai); };
  }
}

export const cores = () => {
  const escuro = document.documentElement.classList.contains('dark');
  return { tinta: escuro ? [246, 246, 248] : [20, 20, 24], brilho: escuro ? [47, 116, 246] : [37, 99, 235] };
};
