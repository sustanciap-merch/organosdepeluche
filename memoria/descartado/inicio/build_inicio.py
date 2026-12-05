# Arma inicio-opciones.html (propuestas de inicio para Sustancia P Merch) a partir de index.html.
# Uso, desde la carpeta sitio:  python3 inicio/build_inicio.py
# No lleva Tag Manager, no cobra y no se indexa.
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
fuentes = ('https://fonts.googleapis.com/css2?family=Gloock&family=IBM+Plex+Mono:wght@400;600'
           '&family=Anybody:wdth,wght@50..150,400..900&family=Big+Shoulders+Display:wght@500;900'
           '&family=Young+Serif&family=Courier+Prime:wght@400;700&family=Darker+Grotesque:wght@600;900&display=swap')
rep('</head>', '<meta name="robots" content="noindex">\n<link href="' + fuentes + '" rel="stylesheet">\n'
    '<link rel="stylesheet" href="inicio/inicio.css?v=' + ver('inicio/inicio.css') + '">\n</head>')
hero = open('inicio/hero.html', encoding='utf-8').read()
sub(r'<!-- HERO -->\n<section class="hero">.*?</section>\n\n(?=<!-- TRUST BAR -->)', hero + '\n')
# Sin "body fijo" en celular al abrir la ficha: rompe las escenas fijadas al deslizar
rep('if(window.innerWidth <= 640){\n    document.body.style.top', 'if(false){\n    document.body.style.top')
rep('if(window.innerWidth <= 640){\n    const scrollY', 'if(false){\n    const scrollY')
libs = ['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.20.0/matter.min.js',
        'inicio/inicio.js?v=' + ver('inicio/inicio.js')]
rep('</body>', '\n'.join(f'<script src="{u}"></script>' for u in libs) + '\n</body>')
open('inicio-opciones.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
