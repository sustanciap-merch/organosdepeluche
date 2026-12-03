# Arma inicio-opciones.html (3 propuestas de inicio para Sustancia P Merch) a partir de index.html.
# Uso, desde la carpeta sitio:  python3 inicio/build_inicio.py
import os, re
s = open('index.html', encoding='utf-8').read()
def sub(a, b):
    global s
    assert len(re.findall(a, s, flags=re.S)) == 1, a[:60]
    s = re.sub(a, lambda _: b, s, flags=re.S)
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
ver = lambda f: str(int(os.path.getmtime(f)))
sub(r'<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->\n', '')
sub(r'<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->\n', '')
sub(r'<title>.*?</title>', '<title>Opciones de inicio · Sustancia P Merch</title>')
rep('</head>', '<meta name="robots" content="noindex">\n<link rel="stylesheet" href="inicio/inicio.css?v=' + ver('inicio/inicio.css') + '">\n</head>')
hero = '''<!-- INICIO · OPCIONES -->
<section class="ih ih-a" aria-label="Opción A">
  <div class="ia-head"><span class="ih-tag"><i></i>Sustancia P Merch</span><h1>Para quienes viven la medicina</h1></div>
  <div class="ia-col ia-org"><div class="ia-items"></div>
    <span class="ih-tag"><i></i>Órganos de peluche</span><h2>Para regalar</h2>
    <p>Anatomía bordada a detalle y abrazable. 2 por $125.000 con envío gratis.</p>
    <a href="#catalogo" class="btn btn-green" onclick="irA('organos');return false;">Ver órganos →</a></div>
  <div class="ia-col ia-pij"><div class="ia-items"></div>
    <span class="ih-tag"><i></i>Pijamas · Guardia Nocturna</span><h2>Para la guardia</h2>
    <p>Elige camiseta, pantalón y talla. Pijama completa $99.900 con envío.</p>
    <a href="#catalogo" class="btn btn-green" onclick="irA('pijamas');return false;">Ver pijamas →</a></div>
</section>
<section class="ih ih-b" aria-label="Opción B">
  <div class="ib-copy"><span class="ih-tag"><i></i>Sustancia P Merch</span>
    <h1>Vístete y abraza<br><em>tu vocación</em></h1>
    <p>Órganos de peluche para regalar y pijamas para la guardia. Envío a toda Colombia y pago contraentrega.</p>
    <div class="ib-btns"><a href="#catalogo" class="btn btn-green" onclick="irA('todo');return false;">Ver la tienda →</a><a href="#testimonios" class="btn ghost">Ver reseñas ★ 4.7</a></div></div>
  <div class="ib-final">Para regalar. Para la guardia.</div>
</section>
<section class="ih ih-c" aria-label="Opción C">
  <div class="ic-copy"><span class="ih-tag"><i></i>Colección 2026</span>
    <h1><span>Sustancia P</span><span class="ic-out">Merch</span></h1>
    <div class="ic-row"><p>Regalos y pijamas para el mundo de la salud. Envío a toda Colombia, pago con Wompi o contraentrega.</p>
      <div class="ic-pills"><a href="#catalogo" class="ic-pill org" onclick="irA('organos');return false;">🫀 Órganos de peluche</a><a href="#catalogo" class="ic-pill pij" onclick="irA('pijamas');return false;">🌙 Pijamas</a></div></div></div>
  <div class="ic-strip"><div class="ic-track"></div></div>
</section>

'''
sub(r'<!-- HERO -->\n<section class="hero">.*?</section>\n\n(?=<!-- TRUST BAR -->)', hero)
js = '\n'.join(f'<script src="{u}"></script>' for u in ['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js','https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js','inicio/inicio.js?v=' + ver('inicio/inicio.js')])
rep('</body>', js + '\n</body>')
open('inicio-opciones.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
