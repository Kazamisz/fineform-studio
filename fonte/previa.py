#!/usr/bin/env python3
"""Gera uma prévia em um HTML (imagens embutidas), para aprovar antes de publicar.
Os vídeos da vitrine e as fotos do orçamento vão ao lado, em videos/ e orcamento/.
Uso: python3 fonte/previa.py saida.html   (precisa do Pillow)"""
import base64, io, json, pathlib, re, shutil, subprocess, sys, tempfile
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://kazamisz.github.io/fineform-studio/'
x = (R / 'index.html').read_text(encoding='utf8')
js = re.search(r'src="/fineform-studio/(assets/index-[^"]+)"', x)[1]
css = ''.join((R / c).read_text(encoding='utf8') for c in re.findall(r'<link rel="stylesheet" crossorigin href="/fineform-studio/([^"]+)"', x))
fonte = base64.b64encode((R / 'fineform/germania-one.ttf').read_bytes()).decode()
css = css.replace('/fineform-studio/fineform/germania-one.ttf', 'data:font/ttf;base64,' + fonte)
with tempfile.TemporaryDirectory() as t:
    subprocess.run([str(R / 'fonte/node_modules/.bin/esbuild'), str(R / js), '--bundle', '--minify', '--format=esm', '--charset=utf8', f'--outfile={t}/a.js', '--log-level=error'], check=True)
    codigo = pathlib.Path(t, 'a.js').read_text(encoding='utf8')
codigo = codigo.replace('/fineform-studio/sites/', SITE + 'sites/').replace('</script', '<\\/script')
codigo = re.sub(r'(?:\w+\+)?[`"](?:\$\{\w+\})?(?:/fineform-studio/fineform/)?agenda-pet\.html[`"]', lambda m: '`' + SITE + 'fineform/agenda-pet.html`', codigo)
codigo, trocas = re.subn(r'\w+\+([`"\'])orcamento/\1', '`orcamento/`', codigo)
assert trocas == 1, 'caminho das fotos do orçamento'
mapa = {}
for f in sorted((R / 'fineform').rglob('*.webp')):
    rel = str(f.relative_to(R))
    if re.search(r'fineform/(0\d-|orcamento/)', rel): continue
    b = f.read_bytes()
    if '/projetos/' in rel:
        im = Image.open(f).convert('RGB'); im.thumbnail((1100, 1100)); o = io.BytesIO(); im.save(o, 'webp', quality=66); b = o.getvalue()
    mapa['/fineform-studio/' + rel] = 'data:image/webp;base64,' + base64.b64encode(b).decode()
x = re.sub(r'\n *<(?:script type="module"|link rel="(?:stylesheet|modulepreload)" crossorigin)[^>]*>(?:</script>)?', '', x)
x = x.replace('/fineform-studio/fineform/monograma.webp', mapa['/fineform-studio/fineform/monograma.webp']).replace('content="index, follow"', 'content="noindex"')
x = x.replace('</title>', '</title>\n<meta name="claude:search" content="Prévia do portfólio da Fineform Studio com animações de rolagem: monograma em quadradinhos que vira um site, vitrine por tipo de negócio, processo animado e perguntas frequentes.">', 1)
troca = '''<script>{const M=%s;const p=HTMLImageElement.prototype,s=p.setAttribute,d=Object.getOwnPropertyDescriptor(p,'src');
p.setAttribute=function(k,v){return s.call(this,k,k==='src'&&M[v]||v)};Object.defineProperty(p,'src',{...d,set(v){d.set.call(this,M[v]||v)}});
const v=HTMLVideoElement.prototype,a=v.setAttribute;v.setAttribute=function(k,x){return a.call(this,k,k==='src'?'videos/'+x.split('/').pop():x)}}</script>''' % json.dumps(mapa)
x = x.replace('</head>', '<style>' + css + '</style></head>').replace('<div id="root"></div>', '<div id="root"></div>' + troca + '<script type="module">' + codigo + '</script>')
pathlib.Path(sys.argv[1]).write_text(x, encoding='utf8')
print(len(x) / 1e6, 'MB,', len(mapa), 'imagens')
pasta = pathlib.Path(sys.argv[1]).parent / 'videos'; pasta.mkdir(exist_ok=True)
for f in (R / 'fineform/cena').glob('*.mp4'): shutil.copy(f, pasta / f.name)
shutil.copytree(R / 'fineform/orcamento', pasta.parent / 'orcamento', dirs_exist_ok=True)
