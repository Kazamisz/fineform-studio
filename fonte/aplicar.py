#!/usr/bin/env python3
"""Liga a "cena" (pasta fonte/cena) ao portfólio já montado.

O repositório guarda só o JavaScript montado do portfólio. Este script:
  1. junta os arquivos de fonte/cena em assets/cena-*.js e assets/cena-*.css (esbuild);
  2. parte do index-*.js original (BASE_JS) e troca os trechos que a cena substitui;
  3. aponta o index.html para os arquivos novos e coloca nele a introdução (abertura.html).

Uso (na raiz do repositório):
  cd fonte && npm install && cd .. && python3 fonte/aplicar.py
"""
import base64, hashlib, pathlib, re, subprocess, tempfile

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FONTE = RAIZ / 'fonte'
BASE_JS = RAIZ / 'assets/index-b861630a.js'

def marca(b): return hashlib.sha256(b).hexdigest()[:8]

for velho in (RAIZ / 'assets').glob('cena-*'): velho.unlink()
with tempfile.TemporaryDirectory() as t:
    subprocess.run([str(FONTE / 'node_modules/.bin/esbuild'), str(FONTE / 'cena/index.jsx'), '--bundle', '--minify', '--format=esm', '--loader:.woff2=dataurl',
                    '--target=es2021,safari16', '--jsx-factory=h', '--jsx-fragment=React.Fragment', '--charset=utf8', f'--outfile={t}/cena.js'], check=True)
    js, css = pathlib.Path(t, 'cena.js').read_bytes(), pathlib.Path(t, 'cena.css').read_bytes()
nome_js, nome_css = f'cena-{marca(js)}.js', f'cena-{marca(css)}.css'
(RAIZ / 'assets' / nome_js).write_bytes(js)
(RAIZ / 'assets' / nome_css).write_bytes(css)

s = BASE_JS.read_text(encoding='utf8')
def troca(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)

# A cena recebe o React do portfólio e devolve os componentes.
s = f'import{{montar as montarCena}}from"./{nome_js}";' + s
troca('var H=x();function Pc(', 'var H=x(),Cena=montarCena(S);function Pc(')

# Abertura: o cartão da Forbs vira o palco do monograma.
i = s.index('(0,H.jsxs)(gu.button,{type:`button`,"aria-label":`Ver o projeto Forbs')
fim = '` Forbs Móveis Planejados`]})})]})'
j = s.index(fim, i) + len(fim)
s = s[:i] + '(0,H.jsx)(`div`,{className:`palco-coluna lg:col-span-6`,children:(0,H.jsx)(Cena.Palco,{onOpen:n})})' + s[j:]

# Vitrine antes da lista, processo novo, perguntas antes do contato.
troca('(0,H.jsx)(K,{projects:p', '(0,H.jsx)(Cena.Vitrine,{}),(0,H.jsx)(K,{projects:p')
troca('(0,H.jsx)(X,{}),', '(0,H.jsx)(Cena.Processo,{etapas:Y}),(0,H.jsx)(Cena.Perguntas,{}),')

# Coleção: os cards nascem com a rolagem, no lugar da entrada rápida que surgia de repente.
troca('(0,H.jsx)(`div`,{"data-testid":`portfolio-bento-grid`', '(0,H.jsx)(Cena.Colecao,{"data-testid":`portfolio-bento-grid`')
troca('(gu.article,{layout:!0,initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.12},transition:{duration:.35,delay:Math.min(t*.05,.2),ease:[.16,1,.3,1]}', '(gu.article,{layout:`position`,transition:{duration:.6,ease:[.16,1,.3,1]}')

# Títulos que entram em foco.
for t in ('Sites para negócios de diferentes segmentos.',):
    s, n = re.subn(r'\(0,H\.jsx\)\(`h2`,(\{className:`[^`]*`,children:`' + re.escape(t) + '`)', r'(0,H.jsx)(Cena.Titulo,\1', s)
    assert n == 1, t

# Navegação com a rolagem macia e orçamento interativo.
troca('t.scrollIntoView({behavior:n?`instant`:`smooth`,block:`start`})', 'Cena.rola(t,n)')
icone = re.search(r'd:`(M17\.472[^`]+)`', s)[1]
troca('(0,H.jsx)(Bu,{interestedIn:', '(0,H.jsx)(Cena.Orcamento,{zap:zapFineform,direct:zu,icone:`%s`,interestedIn:' % icone)

# Rodapé e botão flutuante.
troca('(0,H.jsxs)(`div`,{className:`footer-base', '(0,H.jsx)(Cena.Assinatura,{}),(0,H.jsxs)(`div`,{className:`footer-base')
msg = 'Oi, Cauan! Vi o portfólio da Fineform e gostaria de um orçamento para o site do meu negócio. Como podemos começar?'
troca('s&&(0,H.jsx)(ed,{project:s', '(0,H.jsx)(Cena.ZapFlutuante,{icone:`%s`,href:zapFineform+`?text=`+encodeURIComponent(`%s`)}),s&&(0,H.jsx)(ed,{project:s' % (icone, msg))

# A Fineform atende sem limite de cidade ou região (pedido do Cauan, 30/12/2026).
troca('children:[`Araçatuba, SP e região `,(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),` `,(0,H.jsx)', 'children:[(0,H.jsx)')
troca('Sites, catálogos e agendamentos para negócios de Araçatuba e região.', 'Sites, catálogos e agendamentos para negócios locais.')

nome = f'index-{marca(s.encode())}.js'
(RAIZ / 'assets' / nome).write_text(s, encoding='utf8')

x = (RAIZ / 'index.html').read_text(encoding='utf8')
antigo = re.search(r'assets/(index-[\w-]+\.js)', x)[1]
x = x.replace(antigo, nome)
x = re.sub(r'\n *<link rel="(?:stylesheet|modulepreload)" crossorigin href="/fineform-studio/assets/cena-[^>]+>', '', x)
x = x.replace('\n  </head>', f'\n    <link rel="modulepreload" crossorigin href="/fineform-studio/assets/{nome_js}">\n    <link rel="stylesheet" crossorigin href="/fineform-studio/assets/{nome_css}">\n  </head>')
# Introdução: vai direto no HTML, para o fundo dela ser a primeira coisa pintada.
x = re.sub(r'\n *<!-- Introdução .*?<!-- fim da introdução -->', '', x, flags=re.S)
mono = 'data:image/webp;base64,' + base64.b64encode((RAIZ / 'fineform/cena/monograma-liso.webp').read_bytes()).decode()
x = x.replace('\n    <div id="root">', '\n' + (FONTE / 'abertura.html').read_text(encoding='utf8').rstrip().replace('url(MONOGRAMA)', 'var(--mono)').replace('#abertura { --f', '#abertura { --mono: url(' + mono + '); --f', 1) + '\n    <div id="root">')
assert 'id="abertura"' in x
(RAIZ / 'index.html').write_text(x, encoding='utf8')
if antigo not in (nome, BASE_JS.name) and (RAIZ / 'assets' / antigo).exists(): (RAIZ / 'assets' / antigo).unlink()
print(nome, nome_js, len(js), nome_css, len(css))
