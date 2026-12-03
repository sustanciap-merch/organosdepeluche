# Arma prueba-cinematica.html a partir de index.html.
# Uso, desde la carpeta organosdepeluche:  python3 prueba/build.py
import os
import re
s=open('index.html',encoding='utf-8',newline='').read().replace('\r\n','\n')
def sub(a,b,flags=re.S):
    global s
    n=len(re.findall(a,s,flags)); assert n==1,(n,a[:60]); s=re.sub(a,lambda m:b,s,flags=flags)
def rep(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a); s=s.replace(a,b)
sub(r'<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->\n','')
sub(r'<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->\n','')
ver=lambda f:str(int(os.path.getmtime(f)))
rep('</head>','<meta name="robots" content="noindex">\n<link rel="stylesheet" href="prueba/cine.css?v='+ver('prueba/cine.css')+'">\n</head>')
sub(r'<title>.*?</title>','<title>Prueba cinemática · Órganos de Peluche</title>')
fl=lambda c,i:f'<div class="fl {c}" aria-hidden="true"><div class="fl-m"><img class="i-{i}" src="prueba/img/{i}.avif" alt=""></div></div>'
hero='''<!-- PORTADA CINEMÁTICA -->
<section class="cine cine-full ch">
  <div class="ch-night"></div>
  '''+fl('f1','corazon-ia')+fl('f2','utero-ia')+fl('f3','pulmones-ia')+'''
  <div class="ch-frame"><div class="ch-plate"></div><div class="ch-who"><img src="prueba/img/chica-color.avif" alt="Mujer abrazando un corazón y un cerebro de peluche"></div></div>
  '''+fl('f4','ojo-ia')+fl('f5','higado-ia')+fl('f6','cerebro-ia')+'''
  <div class="ch-copy">
    <div class="section-tag"><span class="section-tag-dot"></span> Colección 2026 · Anatomía</div>
    <h1><span>El regalo que</span><span>ningún médico</span><span>esperaba</span></h1>
    <p>Órganos de peluche con rigor científico y ternura máxima. Relleno hipoalergénico y bordados a detalle. Para médicos, enfermeras, odontólogos, estudiantes de ciencias de la salud y cualquier curioso del cuerpo humano.</p>
    <div class="ch-btns"><a href="#catalogo" class="btn btn-green">Ver todos los órganos →</a><a href="#testimonios" class="btn ghost">Ver reseñas ★ 4.7</a></div>
    <div class="hero-metrics">
      <div class="metric"><div class="metric-val">3.200+</div><div class="metric-label">Enviados</div></div>
      <div class="metric"><div class="metric-val">4.7 ★</div><div class="metric-label">Calificación</div></div>
      <div class="metric"><div class="metric-val">1 día</div><div class="metric-label">Despacho</div></div>
      <div class="metric"><div class="metric-val">12</div><div class="metric-label">Modelos</div></div>
    </div>
  </div>
  <div class="ch-line">Rigor científico.<br>Ternura máxima.</div>
</section>

'''
sub(r'<!-- HERO -->\n<section class="hero">.*?</section>\n\n(?=<!-- TRUST BAR -->)',hero)
# sin body fijo en celular: rompe los pins
rep('if(window.innerWidth <= 640){\n    document.body.style.top','if(false){\n    document.body.style.top')
rep('if(window.innerWidth <= 640){\n    const scrollY','if(false){\n    const scrollY')
js='\n'.join(f'<script src="{u}"></script>' for u in ['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js','https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js','https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js','https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js','prueba/cine.js?v='+ver('prueba/cine.js')])
rep('</body>',js+'\n</body>')
open('prueba-cinematica.html','w',encoding='utf-8').write(s); print(len(s))
