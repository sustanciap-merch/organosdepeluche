# Arma inicio-merch.html (inicio elegido) y guardado-inicio-chico-pijamas.html (para después) de Sustancia P Merch) a partir de index.html.
# Uso, desde la carpeta sitio:  python3 prueba/build_merch.py
# Sin Tag Manager, sin cobros y sin indexar. No toca index.html.
import os
import re
s=open('index.html',encoding='utf-8',newline='').read().replace('\r\n','\n')
def sub(a,b,flags=re.S):
    global s
    n=len(re.findall(a,s,flags)); assert n==1,(n,a[:60]); s=re.sub(a,lambda m:b,s,flags=flags)
def rep(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a); s=s.replace(a,b)
ver=lambda f:str(int(os.path.getmtime(f)))

sub(r'<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->\n','')
sub(r'<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->\n','')
rep('</head>','<meta name="robots" content="noindex">\n<link rel="stylesheet" href="prueba/cine.css?v='+ver('prueba/cine.css')+'">\n<link rel="stylesheet" href="prueba/merch.css?v='+ver('prueba/merch.css')+'">\n</head>')
sub(r'<title>.*?</title>','<title>Vista previa · Inicio Sustancia P Merch</title>')
rep('<a href="#catalogo">Catálogo</a>','<a href="#colecciones">Colecciones</a>\n    <a href="#catalogo">Catálogo</a>')
# Paula (2026-12-05): menú como antes (Colecciones · Reseñas · Dónde llegamos · Contacto); inicio Colecciones → Reseñas → Mapa.
sub(r'<div class="nav-row">.*?</div>','<div class="nav-row">\n    <a href="#colecciones">Colecciones</a>\n    <a href="#testimonios">Reseñas</a>\n    <a href="#mapa">Dónde llegamos</a>\n    <a href="https://wa.me/573004067138?text=Hola%2C%20vengo%20del%20sitio%20web%20y%20tengo%20una%20pregunta%20sobre%20los%20%C3%B3rganos%20de%20peluche" target="_blank" rel="noopener">Contacto</a>\n  </div>')
rep('<a href="#catalogo">Ver colección →</a>','<a href="#colecciones">Ver colecciones →</a>')
rep('<a href="#catalogo" class="btn-hdr-green">Comprar ahora →</a>','<a href="#colecciones" class="btn-hdr-green">Comprar ahora →</a>')

CANDADO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
PIN='''<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="56" r="42" fill="var(--white)"/><circle cx="60" cy="56" r="34" fill="var(--blue-pale)"/><path d="M60 78 38 57a12 12 0 0 1 22-15 12 12 0 0 1 22 15Z" fill="var(--navy)"/><rect x="56" y="96" width="8" height="18" rx="3" fill="var(--white)"/></svg>'''

def tarjeta_activa(cat,nombre,img,alt,desc,cta):
    return f'''    <a class="col-card" href="#c-{cat}" data-ir-cat="{cat}">
      <div class="col-vis"><span class="col-pill"><i></i>Disponible</span><img src="{img}" alt="{alt}" loading="lazy"><span class="col-name">{nombre}</span></div>
      <div class="col-body"><p class="col-desc">{desc}</p><span class="col-cta">{cta} →</span></div>
    </a>
'''

# ── Hero cinemático (como el de órganos) con pijamas + peluches. Tres versiones para comparar ──
fl=lambda c,i:f'<div class="fl {c}" aria-hidden="true"><div class="fl-m"><img class="i-{i}" src="prueba/img/{i}.avif" alt=""></div></div>'
OPS={
 'd':('Hero de órganos',
      '<img src="prueba/img/chica-color.avif" data-movil="prueba/img/chica-ancha.avif" alt="Mujer abrazando un corazón y un cerebro de peluche">',
      'Rigor científico.<br>Ternura máxima.'),
 'f':('Día y noche · hombre y perrito',
      '<img class="dia" src="prueba/img/chica-color.avif" data-movil="prueba/img/chica-ancha.avif" alt="Mujer abrazando un corazón y un cerebro de peluche"><img class="noche" src="prueba/img/hombre-estudio.avif" alt="Hombre con la pijama Cardio abrazando a su perrito con pañoleta Cardio (foto de ejemplo)">',
      'Para regalar.<br>Para descansar.'),
 'e':('Dueña y perrito',
      '<img src="prueba/img/duena-perrito.avif" alt="Mujer con la pijama Cardio abrazando a su perrito con pañoleta Cardio (foto de ejemplo)">',
      'Rigor científico.<br>Ternura máxima.'),
 'a':('Chica en pijama',
      '<img src="prueba/img/pij-chica-cocina.avif" alt="Chica con la pijama Cardio tomando café">',
      'Ciencia de día.<br>Ternura de noche.'),
 'b':('Día y noche',
      '<img class="dia" src="prueba/img/chica-color.avif" data-movil="prueba/img/chica-ancha.avif" alt="Mujer abrazando un corazón y un cerebro de peluche"><img class="noche" src="prueba/img/pij-chica-cocina.avif" alt="Chica con la pijama Cardio tomando café">',
      'Para regalar.<br>Para descansar.'),
 'c':('Pareja',
      '<img src="prueba/img/pij-pareja.avif" alt="Pareja con la pijama Cardio brindando con café">',
      'Rigor científico.<br>Ternura máxima.'),
}
def hero(op):
    nombre,fotos,linea=OPS[op]
    sw=''
    ef='3' if op=='f' else '1'
    return f'''<!-- HERO · SUSTANCIA P MERCH (versión {op.upper()} · {nombre}) -->
<section class="cine cine-full ch op-{op}" data-efecto="{ef}">
  <div class="ch-night"></div>
  '''+fl('f1','corazon-ia')+fl('f2','utero-ia')+fl('f3','pulmones-ia')+f'''
  <div class="ch-frame"><div class="ch-plate"></div><div class="ch-who">{fotos}</div></div>
  '''+fl('f4','ojo-ia')+fl('f5','higado-ia')+fl('f6','cerebro-ia')+f'''
  '''+(fl('fn g1','flota-panoleta-negra')+fl('fn g2','flota-panoleta-morada')+fl('fn g3','flota-pantalon')+fl('fn g4','flota-camiseta') if op=='f' else '')+f'''
  <div class="ch-copy">
    <div class="section-tag"><span class="section-tag-dot"></span> Sustancia P Merch · 2026</div>
    <h1><span>Merch para</span><span>quienes viven</span><span>la medicina</span></h1>
    <p>Órganos de peluche para regalar y pijamas para descansar después del turno. Con rigor científico, ternura máxima y envío a toda Colombia.</p>
    <div class="ch-btns"><a href="#colecciones" class="btn btn-green">Ver colecciones <span class="btn-flecha">→</span></a><a href="#c-organos" class="btn ghost">Ver órganos</a></div>
    <div class="hero-metrics">
      <div class="metric"><div class="metric-val">3.200+</div><div class="metric-label">Enviados</div></div>
      <div class="metric"><div class="metric-val">4.7 ★</div><div class="metric-label">Calificación</div></div>
      <div class="metric"><div class="metric-val">1–2 días</div><div class="metric-label">Despacho</div></div>
      <div class="metric"><div class="metric-val">3</div><div class="metric-label">Colecciones</div></div>
    </div>
  </div>
  <div class="ch-line">{linea}</div>
</section>
{sw}

'''

colecciones='''<!-- COLECCIONES -->
<section class="col-section" id="colecciones">
  <div class="col-inner">
  <div class="col-hdr">
    <div class="section-tag"><span class="section-tag-dot"></span> Nuestras colecciones</div>
    <h2>Elige por dónde empezar</h2>
    <p>Todo se compra en un solo carrito y se paga una sola vez.</p>
  </div>
  <div class="col-grid">
'''+tarjeta_activa('organos','Órganos de peluche','prueba/img/chica-color.avif','Mujer abrazando un corazón y un cerebro de peluche','10 modelos anatómicos con relleno hipoalergénico. 2 por $125.000 y envío gratis.','Ver órganos')+tarjeta_activa('pijamas','Pijamas de dormir','prueba/img/pij-estudiando-blanco.avif','Pareja con la pijama Neuro estudiando','Suéter bordado 100% algodón y pantalón elástico que no destiñe. Tallas S a XL.','Ver pijamas')+f'''    <a class="col-card col-maya" href="#c-maya" aria-label="Mascotas, disponible">
      <div class="col-vis"><span class="col-pill"><i></i>Disponible</span><span class="col-100">100 %<small>para los perritos</small></span><img src="fotos/maya/neuro-blanca.avif" alt="Perrita sonriendo con la pañoleta Neuro blanca" loading="lazy"><span class="col-name">Mascotas</span></div>
      <div class="col-body"><p class="col-desc">Pañoletas para perritos a $25.000. Adentro está la Colección Maya: el 100 % de las ganancias va a esterilizar y alimentar perritos.</p><span class="col-cta">Ver colección →</span></div>
    </a>
  </div>
  </div>
</section>

'''

# ── Colección Maya: pañoletas para perritos ($25.000). El 100 % de las ganancias va a esterilizar y alimentar perritos.
# Diseño elegido por Paula: «Historia» (foto grande + la tela). 2026-12-08: solo la Neuro blanca (Paula quitó la Cardio negra). Las otras dos opciones quedan solo como fotos en
# memoria/material-ia/perrito-real/opciones-seccion-maya/. El botón usa addMaya() de index.html (carrito real).
HISTORIA='Esta colección lleva el nombre de Maya, una perrita que la fundadora rescató de la calle y que nos dejó este año.'
op1=f'''<div class="m1">
  <div class="m1-foto"><span class="m-sello"><b>100 %</b>para los<br>perritos</span><img id="m1Img" src="fotos/maya/neuro-blanca.avif" alt="Perrita sonriendo con la pañoleta Neuro blanca"></div>
  <div class="m1-txt">
    <div class="m-tag"><i></i>Colección Maya · Disponible</div>
    <h2>Cada pañoleta ayuda a un perrito de la calle</h2>
    <p class="m-lead">{HISTORIA}</p>
    <div class="m1-impacto"><b>100 %</b><span>de las ganancias va a una fundación para <strong>esterilizar y alimentar</strong> perritos.</span></div>
    <div class="m1-elige" role="group" aria-label="Tela de la pañoleta">
      <button class="on" aria-pressed="true" data-i="401" data-k="neuro-blanca" data-n="Neuro blanca"><img src="fotos/maya/neuro-blanca.avif" alt="">Neuro blanca</button>
    </div>
    <div class="m1-talla" id="m1Talla">
      <div class="m1-talla-lbl">Talla según el cuello <button type="button" class="m1-guia-btn" id="m1GuiaBtn" aria-expanded="false" aria-controls="m1Guia">¿Qué talla es mi perrito?</button></div>
      <div class="m1-tallas" id="m1Tallas" role="group" aria-label="Talla de la pañoleta"></div>
    </div>
    <div class="m1-guia" id="m1Guia" hidden>
      <img src="fotos/maya/como-medir.jpg?v=4" alt="Dibujo de un perrito con un metro de costura que le da la vuelta completa a la base del cuello; en el detalle, dos dedos entre el metro y el cuello" loading="lazy">
      <div class="m1-guia-txt">
        <h3>Cómo medir el cuello</h3>
        <ol>
          <li>Con un metro de costura, mide la base del cuello, donde va el collar. Sin metro, usa una cuerda y luego mídela con una regla.</li>
          <li>No aprietes: deben caber <b>dos dedos</b> entre el metro y el cuello.</li>
          <li>Si tu perrito es muy peludo, súmale 2 a 3 cm.</li>
          <li>Si queda entre dos tallas, escoge la más grande.</li>
        </ol>
        <table class="m1-tabla" id="m1Tabla"><tr><th>Talla</th><th>Cuello</th><th>Por ejemplo</th></tr></table>
      </div>
    </div>
    <div class="m1-buy"><span class="mp-price">$25.000</span><button class="btn btn-green" id="m1Add" data-i="401">Agregar al carrito</button></div>
  </div>
</div>'''

maya=f'''<!-- COLECCIÓN MAYA -->
<section class="maya" id="maya">
  <div class="maya-inner">{op1}</div>
</section>

'''
sub(r'<!-- HERO -->\n<section class="hero">.*?</section>\n\n(?=<!-- TRUST BAR -->)','@@HERO@@')
# sin body fijo en celular: rompe los pins
rep('if(window.innerWidth <= 640){\n    document.body.style.top','if(false){\n    document.body.style.top')
rep('if(window.innerWidth <= 640){\n    const scrollY','if(false){\n    const scrollY')
volver='''<!-- COLECCIÓN ABIERTA: nombre y botón para cerrarla -->
<div class="col-volver" id="colVolver"><span class="col-volver-migas">Colección<b id="colVolverNombre"></b></span><button type="button" class="col-volver-btn" id="colCerrar">Cerrar ✕</button></div>

'''
rep('<!-- CATÁLOGO -->',colecciones+volver+'<!-- CATÁLOGO -->')
# Prueba (2026-12-05): fotos de órganos en estudio azul con el peluche REAL pegado encima (memoria/material-ia/organos-estudio/)
# (2026-12-05) Paula pidió volver a la foto original del corazón; las fotos se trabajan después.
# rep("  1:'fotos/corazon.jpg',","  1:'fotos/nitidas/corazon.avif',")
# Paula: foto hecha por ChatGPT (primera versión de estudio + manos realistas), sin letras: el nombre y las medidas los pone la página.
# Cuatro formas de mostrarlos para elegir: ?medidas=a|b|c|d (por ahora solo el Corazón tiene la foto nueva).
rep('<!-- PÁGINA DEL PRODUCTO',maya+'<!-- PÁGINA DEL PRODUCTO')
# Reseñas reales: ahora van dentro de las columnas de siempre (RESENAS_REALES en index.html). Paula, 2026-12-07.
# Cobertura nacional: 4 opciones para Paula (?cobertura=a|b|c|d). Sin parámetro se ve la sección de hoy.
rep('<!-- FOOTER -->',open('prueba/cobertura.html',encoding='utf-8').read()+'\n<!-- FOOTER -->')
rep('<!-- CTA SECTION — estilo madre -->\n<section style=','<!-- CTA SECTION — estilo madre -->\n<section class="cta-final" style=')
rep('</head>','<link rel="stylesheet" href="prueba/cobertura.css?v='+ver('prueba/cobertura.css')+'">\n<link rel="stylesheet" href="prueba/galeria.css?v='+ver('prueba/galeria.css')+'">\n<link rel="stylesheet" href="prueba/hero-cifras.css?v='+ver('prueba/hero-cifras.css')+'">\n<link rel="stylesheet" href="prueba/flotantes.css?v='+ver('prueba/flotantes.css')+'">\n</head>')

# Paula (2026-12-05): «unifiquemos el contenido de las tarjetas de pijamas y órganos».
# Todas las tarjetas llevan lo mismo y en el mismo orden: sellos y «+» sobre la foto · categoría · nombre y precio · estrellas.
# En pijamas el «+» abre la ficha para elegir la talla (no se puede agregar sin talla).
sub(r"function pijCard\(p,grande\)\{.*?\n\}\n",r"""function pijCard(p,grande){
  const combo=p.tipo==='combo';
  const ahorro=p.o?p.o-p.p:0; // en la tarjeta el sello dice cuánto se ahorra en pesos (Paula, 2026-12-08)
  return `<div class="pcard" role="button" tabindex="0" onclick="openProduct(${p.id})" onkeydown="if(event.key==='Enter')openProduct(${p.id})">
    <div class="pcard-vis"${p.fit?' style="background:var(--white)"':''}>
      ${combo?`<span class="sello sello-pesos" aria-label="Ahorras ${fmt(ahorro)}"><span>AHORRA</span><b>${fmt(ahorro)}</b></span>`:''}
      <img src="${p.foto}" alt="${p.n}" style="object-position:${p.pos};${fitCss(p)}" loading="lazy">
      ${masVend(p)}
      <button class="padd" type="button" aria-label="Elegir talla de ${p.n}" onclick="openProduct(${p.id});event.stopPropagation()">+ Carrito</button>
    </div>
    <div class="pcard-body">
      <div class="pcard-cat">${p.c}</div>
      <div class="pcard-name">${p.n}</div>
      ${estrellas(p)}
      <div class="pcard-foot"><div><span class="pcard-price">${fmt(p.p)}</span>${p.o?`<span class="pcard-old">${fmt(p.o)}</span>`:''}</div></div>
    </div>
  </div>`;
}
""")

js='''<script>
// Vista previa: aquí no se cobra ni se envían pedidos
window.pagarWompi = window.pedirContraentrega = function(){
  alert('Vista previa: aquí no se cobra ni se envían pedidos.');
};
// Vista previa: nombre y medidas encima de la foto del órgano (?medidas=a|b|c|d). Datos tomados de las fotos originales.
const MED_ORG={1:{n:'Corazón',alto:'45 cm',ancho:'28 cm',t:'45 × 28 × 16 cm'}};
// Paula (2026-12-05): por ahora fotos SIN nombre ni medidas; se decide cuando estén todas. Sin ?medidas= no se muestra nada.
const MED_OP=(['a','b','c','d'].indexOf(new URLSearchParams(location.search).get('medidas'))>-1)?new URLSearchParams(location.search).get('medidas'):'';
if(MED_OP) document.body.classList.add('med-'+MED_OP);
function medHTML(id){ const m=MED_ORG[id]; if(!m) return '';
  const regla='<span class="med-regla" aria-hidden="true"></span>';
  if(MED_OP==='a') return `<div class="med med-a"><span class="med-nom">${m.n}<small>de peluche</small></span>${regla}<span class="med-alto">${m.alto}</span><span class="med-tam"><b>Tamaño:</b> ${m.t}<br><b>Material:</b> tela hipoalergénica</span></div>`;
  if(MED_OP==='b') return `<div class="med med-b"><span class="med-et"><b>${m.n}</b><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 17 3l4 4L7 21z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2" stroke="currentColor" stroke-width="2"/></svg>${m.t}</span></span></div>`;
  if(MED_OP==='c') return `<div class="med med-c"><span class="med-nom">${m.n}<small>de peluche</small></span><span class="med-v"><i></i><em>${m.alto}</em></span><span class="med-h"><i></i><em>${m.ancho}</em></span></div>`;
  return '';
}
function medDebajo(id){ const m=MED_ORG[id]; return (m&&MED_OP==='d')?`<div class="med-pill"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 17 3l4 4L7 21z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2" stroke="currentColor" stroke-width="2"/></svg><span><b>Tamaño</b> ${m.t}</span></div>`:''; }
(function(){
  const _rg=renderGrid; renderGrid=function(lista){ _rg(lista);
    document.querySelectorAll('#pgrid .pcard').forEach(function(c,i){ const p=lista[i]; if(!p||!MED_ORG[p.id]) return;
      c.querySelector('.pcard-vis').insertAdjacentHTML('beforeend',medHTML(p.id));
      const nom=c.querySelector('.pcard-name'); if(nom) nom.insertAdjacentHTML('afterend',medDebajo(p.id)); }); };
  const _op=openProduct; openProduct=function(id,sh){ _op(id,sh); if(!MED_ORG[id]) return;
    const g=document.querySelector('#ppage .pp-gal-main'); if(g) g.insertAdjacentHTML('beforeend',medHTML(id));
    const pr=document.querySelector('#ppage .pp-price, #ppage .pp-precio'); const h=document.querySelector('#ppage h1');
    (pr||h)&&(pr||h).insertAdjacentHTML('afterend',medDebajo(id)); };
  const b=document.querySelector('.filt.on'); if(b) doFilter(b.dataset.cat,b);
})();
// Vista previa: estética de las tarjetas de producto (?tarjeta=1..5)
(function(){ var n=new URLSearchParams(location.search).get('tarjeta'); if(['1','2','3','4','5'].indexOf(n)>-1) document.body.classList.add('tj-'+n); })();
(function(){ var q=new URLSearchParams(location.search), v=q.get('v2');
  if(['1','2','3','4','5'].indexOf(v)>-1) document.body.classList.add('tj-2','v2-'+v);
  // Elegida por Paula (2026-12-05): tarjeta 2.5 · Editorial con fondo suave. Es la de siempre si no se pide otra.
  else if(!q.get('tarjeta')) document.body.classList.add('tj-2','v2-5'); })();
// Vista previa: estética del carrito (?carrito=a|b|c). Fotos reales en vez de emojis y textos sin emojis.
(function(){ var q=new URLSearchParams(location.search), h=q.get('cifras'); if(h==='a') return; if(['b','c','d'].indexOf(h)<0) h='b'; document.body.classList.add('hc-'+h); if(q.get('etiqueta-inicio')!=='si') document.body.classList.add('hc-sin-tag'); })();  // Paula eligió B (2026-12-07); ?cifras=a = la de antes
(function(){ var b=new URLSearchParams(location.search).get('botones-inicio'); if(b==='1') return; if(['2','3','4','5'].indexOf(b)<0) b='3'; document.body.classList.add('hb-'+b); })();  // Paula eligió el 3 (2026-12-07): flecha en círculo + enlace; ?botones-inicio=1 = el de antes
(function(){ var f=new URLSearchParams(location.search).get('flotantes'); if(['a','b','c','d','e','f','g','h','i'].indexOf(f)<0) f='c'; document.body.classList.add('fm-'+f); })();  // peluches flotantes en celular: Paula eligió la C (2026-12-07); ?flotantes=a = como estaban
(function(){ var c=new URLSearchParams(location.search).get('carrito');
  // Elegido por Paula (2026-12-05): carrito C · Fondo suave. Es el de siempre si no se pide otro (?carrito=actual muestra el viejo).
  if(c==='actual') return; if(['a','b','c'].indexOf(c)<0) c='c';
  document.body.classList.add('cart-'+c);
  var EMO=/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}\\u{2190}-\\u{21FF}]️?\\s?/gu;
  function sinEmojis(root){ var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), n; while((n=w.nextNode())){ if(EMO.test(n.nodeValue)){ n.nodeValue=n.nodeValue.replace(EMO,''); } EMO.lastIndex=0; } }
  var fotoDe=function(it){ return it.foto || (typeof PIMGS!=='undefined' && PIMGS[it.id]) || ''; };
  var _rc=renderCart; renderCart=function(){ _rc();
    var fichas=document.querySelectorAll('#cpItems .ci');
    cart.forEach(function(it,i){ var f=fotoDe(it), b=fichas[i] && fichas[i].querySelector('.ci-emoji'); if(b && f) b.innerHTML='<img class="ci-foto" src="'+f+'" alt="'+it.n+'">'; });
    sinEmojis(document.getElementById('cpanel')); };
  sinEmojis(document.getElementById('cpanel'));
})();
// Vista previa: estética del botón flotante del carrito (?boton=a|b|c|d)
(function(){ var b=new URLSearchParams(location.search).get('boton');
  // Elegido por Paula (2026-12-05): barra «Ver carrito» (C) en computador y círculo en celular. ?boton=actual muestra el viejo.
  if(b==='actual') return; if(['a','b','c','d'].indexOf(b)<0) b='c';
  document.body.classList.add('bt-'+b);
  var f=document.getElementById('fab'), n=document.getElementById('fabN'), t=document.getElementById('fabT');
  var ico='<svg class="fab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h2.6l2.3 11.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2l1.6-6.7H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>';
  f.innerHTML=ico+'<span class="fab-lbl">'+(b==='c'?'Ver carrito':'Carrito')+'</span>';
  f.appendChild(n); f.appendChild(t); f.setAttribute('aria-label','Abrir el carrito');
})();
// Vista previa: colores del círculo del carrito (?color=1..5). Con color, el botón es el círculo también en computador.
(function(){ var k=new URLSearchParams(location.search).get('color'); if(['1','2','3','4','5'].indexOf(k)<0) return;
  document.body.classList.remove('bt-c'); document.body.classList.add('bt-b','col-'+k); })();
// Carrito en el menú de arriba, al lado de «Comprar ahora» (Paula, 2026-12-05). ?carritomenu=0 vuelve al botón flotante.
(function(){ if(new URLSearchParams(location.search).get('carritomenu')==='0') return;
  document.body.classList.add('cart-menu');
  // Elegido por Paula (2026-12-05): estilo 2 · solo ícono con número verde. ?menu=1|3|4 muestra los otros.
  var mv=new URLSearchParams(location.search).get('menu')||'2'; if(['2','3','4'].indexOf(mv)>-1) document.body.classList.add('menu-'+mv);
  var acc=document.querySelector('header .hdr-actions'); if(!acc) return;
  var b=document.createElement('button'); b.type='button'; b.className='btn-hdr-outline hdr-cart'; b.setAttribute('aria-label','Abrir el carrito');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5h2.6l2.3 11.1a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2l1.6-6.7H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg><span class="hdr-cart-lbl">Carrito</span><span class="hdr-cart-n vacio">0</span><span class="hdr-cart-t"></span>';
  b.addEventListener('click',function(){ toggleCart(); });
  acc.insertBefore(b,acc.firstChild);
  var n=b.querySelector('.hdr-cart-n');
  var t=b.querySelector('.hdr-cart-t');
  function pinta(){ var k=count(); n.textContent=k; n.classList.toggle('vacio',!k); t.textContent=k?fmt(sum()):''; t.classList.toggle('lleno',!!k); }
  var _uf=updateFab; updateFab=function(){ _uf(); pinta(); };
  var _bp=bump; bump=function(){ _bp(); n.classList.add('bump'); setTimeout(function(){ n.classList.remove('bump'); },300); };
  pinta();
})();
// Vista previa: estética de las colecciones (?colecciones=a|b|c|d)
(function(){ var v=new URLSearchParams(location.search).get('colecciones');
  // Elegido por Paula (2026-12-05): A · Fondo suave. ?colecciones=actual muestra el estilo viejo.
  if(v==='actual') return; if(['a','b','c','d'].indexOf(v)<0) v='a';
  var sec=document.getElementById('colecciones'); sec.classList.add('cl-'+v);
  sec.querySelectorAll('.col-card').forEach(function(c){ var n=c.querySelector('.col-name'), b=c.querySelector('.col-body');
    if(n && b){ var t=document.createElement('div'); t.className='col-titulo'; t.textContent=n.textContent; b.insertBefore(t,b.firstChild); } });
})();
// Colección Maya: tallas según el cuello (de TALLAS_PANOLETA en index.html), guía «¿Qué talla es mi perrito?» y botón de agregar
(function(){
  var caja=document.getElementById('m1Tallas'), tabla=document.getElementById('m1Tabla'); if(!caja || typeof TALLAS_PANOLETA==='undefined') return;
  var talla=null;
  TALLAS_PANOLETA.forEach(function(t){
    var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-pressed','false'); b.dataset.t=t[0];
    b.innerHTML='<b>'+t[0]+'</b><small>'+t[1]+'</small>';
    b.addEventListener('click',function(){ talla=t[0]; document.getElementById('m1Talla').classList.remove('falta');
      caja.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on',x===b); x.setAttribute('aria-pressed',x===b); }); });
    caja.appendChild(b);
    var tr=document.createElement('tr'); tr.innerHTML='<td>'+t[0]+'</td><td>'+t[1]+'</td><td>'+t[2]+'</td>'; tabla.appendChild(tr);
  });
  var gb=document.getElementById('m1GuiaBtn'), g=document.getElementById('m1Guia');
  gb.addEventListener('click',function(){ var abrir=g.hidden; g.hidden=!abrir; gb.setAttribute('aria-expanded',abrir); });
  document.getElementById('m1Add').addEventListener('click',function(){
    if(!talla){ var c=document.getElementById('m1Talla'); c.classList.add('falta'); c.scrollIntoView({behavior:'smooth',block:'center'}); showToast('Elige la talla de tu perrito'); return; }
    addMaya(+this.dataset.i, talla);
  });
})();
// Colección Maya: elegir la tela cambia la foto y lo que se agrega al carrito
document.querySelectorAll('.m1-elige button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.m1-elige button').forEach(function(x){ x.classList.toggle('on',x===b); x.setAttribute('aria-pressed',x===b); });
    var im=document.getElementById('m1Img'); im.src='fotos/maya/'+b.dataset.k+'.avif'; im.alt='Perrita sonriendo con la pañoleta '+b.dataset.n;
    document.getElementById('m1Add').dataset.i=b.dataset.i;
  });
});
// Vista previa: estilo de la foto de los chicos estudiando (?pij=0 original, 1 azul, 2 cuarto blanco, 3 estudio liso, 4 azul pastel, 5 solo luz y color)
(function(){ var n=new URLSearchParams(location.search).get('pij'); var im=document.querySelector('[data-ir-cat="pijamas"] img');
  var f={'0':'merch-pij','1':'pij-estudiando-azul','2':'pij-estudiando-blanco','3':'pij-estudiando-liso','4':'pij-estudiando-pastel','5':'pij-estudiando-luz'};
  if(im && f[n]) im.src='prueba/img/'+f[n]+'.avif'; })();
// Vista previa: Pijama Cardio completa sin IA (?cardio=sinia): la foto real solo con más luz, sin cambiar el fondo
(function(){ if(new URLSearchParams(location.search).get('cardio')!=='sinia') return;
  COMBOS[0].foto='fotos/pijamas/cuarto-blanco/pijama-cardio-sinIA.avif'; COMBOS[0].pos='50% 40%';
  var b=document.querySelector('.filt.on'); if(b) doFilter(b.dataset.cat,b); })();
// Colecciones: al tocar una tarjeta se abren sus productos justo debajo, en la misma página (Paula, 2026-12-05).
// Tocar la misma otra vez (o «Cerrar») la cierra. El inicio sigue: colecciones → reseñas → mapa.
var NOMBRE_COL={organos:'Órganos de peluche',pijamas:'Pijamas',maya:'Mascotas'};
function refrescarScroll(){ if(window.ScrollTrigger) setTimeout(function(){ ScrollTrigger.refresh(); },60); }
function irA(el){ var y=el.getBoundingClientRect().top+scrollY-(document.querySelector('header').offsetHeight+16);
  window.scrollTo({top:y,behavior:'smooth'}); }
function abrirColeccion(c){ if(!NOMBRE_COL[c]) return;
  if(document.body.dataset.abierta===c){ cerrarColeccion(); return; }
  document.body.dataset.abierta=c;
  document.getElementById('colVolverNombre').textContent=NOMBRE_COL[c];
  if(c!=='maya' && typeof doFilter==='function') doFilter(c,document.querySelector('.filt[data-cat="'+c+'"]'));
  document.querySelectorAll('#colecciones .col-card').forEach(function(k){ k.classList.toggle('abierta',k.getAttribute('href')==='#c-'+c); });
  refrescarScroll(); setTimeout(function(){ irA(document.getElementById('colVolver')); },80); }
function cerrarColeccion(){ delete document.body.dataset.abierta;
  document.querySelectorAll('#colecciones .col-card').forEach(function(k){ k.classList.remove('abierta'); });
  refrescarScroll(); setTimeout(function(){ irA(document.getElementById('colecciones')); },80); }
document.getElementById('colCerrar').addEventListener('click',cerrarColeccion);
document.addEventListener('click',function(e){ var a=e.target.closest('a[href^="#c-"]'); if(!a) return; e.preventDefault(); abrirColeccion(a.getAttribute('href').slice(3)); });
// Enlaces que llegan con una colección (?cat=pijamas, #c-organos): la abre al entrar.
// organosdepeluche.sustanciap.com y pijamas.sustanciap.com redirigen aquí (sitio/vercel.json). Paula, 2026-12-08.
(function(){ var c=new URLSearchParams(location.search).get('cat')||(location.hash.indexOf('#c-')===0?location.hash.slice(3):'');
  if(!NOMBRE_COL[c]) return;
  // Espera a que la página termine de cargar (las animaciones recalculan y la devolvían arriba)
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  var ir=function(){ setTimeout(function(){ abrirColeccion(c); },300); };
  if(document.readyState==='complete') ir(); else window.addEventListener('load',ir,{once:true}); })();
</script>'''
js+='\n'+'\n'.join(f'<script src="{u}"></script>' for u in ['https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js','https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js','https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js','prueba/merch-cine.js?v='+ver('prueba/merch-cine.js'),'prueba/tiempos-coordinadora.js?v='+ver('prueba/tiempos-coordinadora.js'),'prueba/cobertura.js?v='+ver('prueba/cobertura.js'),'prueba/galeria.js?v='+ver('prueba/galeria.js')])
rep('</body>',js+'\n</body>')
# Elegido: hero de órganos (D) con paralaje suave. Guardado para después: chico con su perrito y pijamas (F).
SALIDAS={'inicio-merch.html':'d','guardado-inicio-chico-pijamas.html':'f'}
for nombre,op in SALIDAS.items():
    open(nombre,'w',encoding='utf-8').write(s.replace('@@HERO@@',hero(op))); print(nombre)
for viejo in [f'inicio-merch-{k}.html' for k in 'abcdef']:
    if os.path.exists(viejo): os.remove(viejo)  # vistas previas de comparación ya decididas

# ── TIENDA (lo que se publica en merch.sustanciap.com) — 2026-12-08, Paula: «poner todo a funcionar con la landing nueva» ──
# Es la vista previa elegida (hero D) pero con todo lo que la hace funcionar: Tag Manager, cobros (Wompi y contraentrega),
# título real y sin «noindex». Vercel la sirve en «/» (sitio/vercel.json). index.html sigue siendo la base que se edita.
base=open('index.html',encoding='utf-8',newline='').read().replace('\r\n','\n')
t=s.replace('@@HERO@@',hero('d'))
def quita(a,b,k=1):
    global t
    assert t.count(a)==k,(t.count(a),a[:70]); t=t.replace(a,b)
gtm_head=re.search(r'<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->\n',base,re.S).group(0)
gtm_body=re.search(r'<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->\n',base,re.S).group(0)
titulo=re.search(r'<title>.*?</title>',base,re.S).group(0)
quita('<meta name="robots" content="noindex">\n','')
quita('<title>Vista previa · Inicio Sustancia P Merch</title>',titulo)
quita("// Vista previa: aquí no se cobra ni se envían pedidos\nwindow.pagarWompi = window.pedirContraentrega = function(){\n  alert('Vista previa: aquí no se cobra ni se envían pedidos.');\n};\n",'')
# Tag Manager en el mismo lugar que en index.html
assert base.count(gtm_head+'</head>\n<body>\n'+gtm_body)==1  # en index.html va justo antes de </head> y justo después de <body>
quita('</head>\n<body>\n','\n'+gtm_head+'</head>\n<body>\n'+gtm_body)
assert t.count('GTM-WN76HX43')==2 and 'noindex' not in t and 'Vista previa: aquí no se cobra' not in t
assert t.count('metaEvento(')==base.count('metaEvento(') and t.count('...metaIds()')==2
# Ningún script de la tienda puede bloquear los cobros (merch-cine.js lo hacía y la tienda no dejaba pedir, 2026-12-08)
for src in re.findall(r'<script src="(prueba/[^"?]+)',t):
    assert 'window.pagarWompi' not in open(src,encoding='utf-8').read() and 'pedirContraentrega =' not in open(src,encoding='utf-8').read(), ('bloquea cobros',src)
assert 'no se cobra' not in t
open('tienda.html','w',encoding='utf-8').write(t); print('tienda.html (la que se publica)')
