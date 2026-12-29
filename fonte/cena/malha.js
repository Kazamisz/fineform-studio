// Malha: um desenho feito de quadradinhos que sabe virar outro desenho.
// Forma A (monograma ou palavra) -> Forma B (as cores de uma imagem em grade).
import { limita, suave } from './util.js';

/** Devolve os centros das células "acesas" de um desenho feito em canvas. */
function celulas(desenha, w, hh, passo) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w / passo));
  c.height = Math.max(1, Math.round(hh / passo));
  const x = c.getContext('2d', { willReadFrequently: true });
  desenha(x, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  const r = [];
  for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) {
    const k = (j * c.width + i) * 4;
    const luz = (d[k] / 255) * (d[k + 3] / 255);
    if (luz > 0.42) r.push([(i + 0.5) * passo, (j + 0.5) * passo]);
  }
  return r;
}

export class Malha {
  constructor(canvas, sobra = 0) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sobra = sobra;
    this.n = 0;
    this.mouse = { x: -1e4, y: -1e4 };
  }

  mede(w, hh) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const s = this.sobra;
    this.w = w; this.h = hh;
    this.canvas.width = (w + s * 2) * dpr;
    this.canvas.height = (hh + s * 2) * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, s * dpr, s * dpr);
  }

  /** area = {x,y,w,h} onde a forma A cabe; destino = {img,x,y,w,h,colunas} opcional */
  prepara({ desenha, area, passo, destino }) {
    let lista = [];
    const a = celulas(desenha, area.w, area.h, passo).map(([x, y]) => [x + area.x, y + area.y]);
    if (destino) {
      const cols = destino.colunas;
      const lado = destino.w / cols;
      const lins = Math.ceil(destino.h / lado);
      const c = document.createElement('canvas');
      c.width = cols; c.height = lins;
      const x = c.getContext('2d', { willReadFrequently: true });
      x.imageSmoothingQuality = 'high';
      x.drawImage(destino.img, 0, 0, cols, lins);
      const d = x.getImageData(0, 0, cols, lins).data;
      const b = [];
      for (let j = 0; j < lins; j++) for (let i = 0; i < cols; i++) {
        const k = (j * cols + i) * 4;
        b.push([destino.x + (i + 0.5) * lado, destino.y + (j + 0.5) * lado, d[k], d[k + 1], d[k + 2]]);
      }
      // As duas listas seguem a mesma ordem diagonal: vizinhos continuam vizinhos no voo.
      const ordem = (p) => p[0] + p[1] * 0.35;
      a.sort((p, q) => ordem(p) - ordem(q));
      b.sort((p, q) => ordem(p) - ordem(q));
      const n = Math.max(a.length, b.length);
      for (let i = 0; i < n; i++) {
        lista.push([a[Math.floor(i * a.length / n)], b[Math.floor(i * b.length / n)]]);
      }
      this.lado = lado + 0.6;
    } else lista = a.map((p) => [p, null]);

    this.passo = passo;
    this.pts = lista.map(([p, q], i) => {
      const r = Math.sin(i * 127.1) * 43758.5453;
      const s = r - Math.floor(r);
      const r2 = Math.sin(i * 311.7) * 24634.6345;
      const s2 = r2 - Math.floor(r2);
      return { ax: p[0], ay: p[1], b: q, s, s2, dx: 0, dy: 0 };
    });
    this.n = this.pts.length;
  }

  /**
   * p: 0 = forma A, 1 = imagem. entrada: 0 = espalhado, 1 = montado.
   * tinta: cor [r,g,b] da forma A. brilho: cor de alguns quadradinhos.
   */
  pinta({ p = 0, entrada = 1, t = 0, tinta, brilho, alfa = 1 }) {
    const { ctx, sobra: so, passo } = this;
    ctx.clearRect(-so, -so, this.w + so * 2, this.h + so * 2);
    if (alfa <= 0 || !this.n) return;
    ctx.globalAlpha = alfa;
    const mx = this.mouse.x, my = this.mouse.y;
    const raio = 74;
    for (const q of this.pts) {
      const at = q.s * 0.45;
      const e = 1 - Math.pow(1 - limita((entrada * 1.45 - at)), 3);
      if (e <= 0) continue;
      const k = q.b ? suave(limita((p * 1.4 - q.s * 0.4))) : 0;
      let x = q.ax + (1 - e) * (q.s - 0.5) * 260;
      let y = q.ay + (1 - e) * (120 + q.s2 * 180);
      let lado = (passo - 0.9) * e;
      let r = tinta[0], g = tinta[1], b = tinta[2];
      // Respingos de azul que passeiam pelo monograma.
      const onda = Math.sin(t * 0.0011 + q.ax * 0.018 - q.ay * 0.011);
      const az = q.s2 > 0.9 ? 1 : onda > 0.86 ? (onda - 0.86) * 7 : 0;
      r += (brilho[0] - r) * az; g += (brilho[1] - g) * az; b += (brilho[2] - b) * az;
      if (k > 0) {
        const arco = Math.sin(k * Math.PI);
        x += (q.b[0] - x) * k + arco * (q.s - 0.5) * 150;
        y += (q.b[1] - y) * k - arco * (30 + q.s2 * 90);
        lado += (this.lado - lado) * k;
        lado *= 1 - arco * 0.35;
        r += (q.b[2] - r) * k; g += (q.b[3] - g) * k; b += (q.b[4] - b) * k;
      }
      // O cursor afasta os quadradinhos; eles voltam com um atraso curto.
      const vx = x - mx, vy = y - my;
      const d2 = vx * vx + vy * vy;
      let fx = 0, fy = 0;
      if (d2 < raio * raio && k < 0.98) {
        const d = Math.sqrt(d2) || 1;
        const f = (1 - d / raio) ** 2 * 46 * (1 - k);
        fx = (vx / d) * f; fy = (vy / d) * f;
      }
      q.dx += (fx - q.dx) * 0.14; q.dy += (fy - q.dy) * 0.14;
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.fillRect(x + q.dx - lado / 2, y + q.dy - lado / 2, lado, lado);
    }
    ctx.globalAlpha = 1;
  }

  ouveMouse(alvo) {
    const mexe = (e) => {
      if (e.pointerType === 'touch') return;
      const r = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - r.left - this.sobra;
      this.mouse.y = e.clientY - r.top - this.sobra;
    };
    const sai = () => { this.mouse.x = this.mouse.y = -1e4; };
    alvo.addEventListener('pointermove', mexe, { passive: true });
    alvo.addEventListener('pointerleave', sai);
    return () => { alvo.removeEventListener('pointermove', mexe); alvo.removeEventListener('pointerleave', sai); };
  }
}

export const cores = () => {
  const escuro = document.documentElement.classList.contains('dark');
  return { tinta: escuro ? [244, 244, 245] : [24, 24, 27], brilho: escuro ? [59, 130, 246] : [37, 99, 235] };
};
