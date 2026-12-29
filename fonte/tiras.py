#!/usr/bin/env python3
"""Monta as tiras longas da vitrine a partir de capturas de página inteira.
Uso: python3 fonte/tiras.py PASTA   (PASTA tem f-pc-ID.png e f-cel-ID.png)
CORTES: trechos da página que entram, em frações da largura; cada corte procura a linha mais lisa por perto."""
import json, pathlib, sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
P = pathlib.Path(sys.argv[1]); R = pathlib.Path(__file__).resolve().parent.parent
FIM = 99999
CORTES = {  # medidas numa miniatura de 228 (pc) ou 89 (cel) de largura
 'pc': (228, 1040, {
  'bacia': [(0, FIM)], 'arranque': [(0, 387), (638, 1146), (1498, FIM)],
  'forbs': [(0, 562), (578, 767), (1085, 1200), (1350, 1500)],
  'bola-7': [(0, 380), (402, 590), (882, 1002), (1012, 1255)],
  'pink-belly': [(0, 140), (237, 690), (787, 1020), (1645, FIM)]}),
 'cel': (89, 500, {
  'bacia': [(0, FIM)], 'arranque': [(0, 512), (785, 1605)],
  'forbs': [(0, 575), (592, 870), (1110, 1508)],
  'bola-7': [(0, 655), (680, 1345)],
  'pink-belly': [(0, 235), (350, 1100), (1175, 1232), (1350, 1615)]}),
}
medidas = {}
for tipo, (mini, larg, sites) in CORTES.items():
    for id_, trechos in sites.items():
        im = Image.open(P / f'f-{tipo}-{id_}.png').convert('RGB')
        if id_ == 'bola-7':  # a barra de categorias só aparece na captura por tela
            v = 900 if tipo == 'pc' else im.width * 844 / 390
            for k in (1, 2):
                t = Image.open(P / f'{tipo}-{id_}-{k}.jpg'); im.paste(t, (0, round(k * v)))
        a = np.asarray(im.convert('L'), dtype=float); e = im.width / mini
        def liso(y):
            if y == 0 or y >= FIM: return min(y, im.height)
            c = round(y * e); f = round(5 * e); s = a[c - f:c + f].std(axis=1)
            return c - f + int(np.argmin(s + np.abs(np.arange(len(s)) - f) * .02))
        partes = [im.crop((0, liso(i), im.width, liso(j))) for i, j in trechos]
        S = Image.new('RGB', (im.width, sum(p.height for p in partes))); y = 0
        for p in partes: S.paste(p, (0, y)); y += p.height
        S = S.resize((larg, round(S.height * larg / S.width)), Image.LANCZOS)
        arq = R / f'fineform/cena/{id_}-{tipo}.webp'; S.save(arq, 'webp', quality=72, method=6)
        medidas[f'{id_}-{tipo}'] = [S.width, S.height]; print(arq.name, S.size, arq.stat().st_size // 1024, 'KB')
(R / 'fonte/cena/telas.json').write_text(json.dumps(medidas, indent=1) + '\n')
