// GALERÍA de la página de cada producto · opciones para Paula (vista previa ?galeria=b|c|d; sin parámetro = A, la de hoy)
// A · foto grande + miniaturas debajo (hoy)
// B · miniaturas en columna al lado de la foto (en celular: se desliza con el dedo + miniaturas debajo)
// C · todas las fotos a la vista en cuadrícula y la info de compra quieta al lado (en celular: se desliza con contador 1/7)
// D · carrusel con flechas, puntos y contador (en celular: se desliza con el dedo)
(function(){
  // Elegida por Paula (2026-12-07): B. ?galeria=a muestra la de antes; c|d las otras opciones.
  let op = new URLSearchParams(location.search).get('galeria');
  if(op === 'a' || typeof openProduct !== 'function') return;
  if(['b','c','d'].indexOf(op) < 0) op = 'b';
  document.body.classList.add('galeria-' + op);   // «galeria-», no «gal-»: .gal-b es la caja de la galería

  // video (pedidos contraentrega): en la foto grande se reproduce solo, sin sonido y en bucle; en la miniatura va su portada con ▶
  const medio = (f, p, k) => f.video ? `<video class="gal-video" src="${f.video}" poster="${f.foto}" muted loop playsinline preload="none" aria-label="Video: ${f.alt || p.n}" style="object-position:${f.pos || '50% 50%'}"></video>` : img(f, p, k);
  // botón de sonido (solo cuando lo que está a la vista es un video). Los videos arrancan en silencio: el navegador no deja que suenen solos.
  const ICO_MUDO = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
  const ICO_SONIDO = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
  const botonSonido = fotos => fotos.some(f => f.video) ? `<button type="button" class="gal-sonido" aria-pressed="false" hidden>${ICO_MUDO}<span>Activar sonido</span></button>` : '';
  const mini = (f, p, k) => img(f, p, k) + (f.video ? '<span class="gal-play" aria-hidden="true">▶</span>' : '');
  const img = (f, p, k) => `<img src="${f.foto}" alt="${p.n}${k ? ' · foto ' + (k + 1) : ''}" style="object-position:${f.pos || '50% 50%'};${fitCss(f)}" ${k ? 'loading="lazy"' : ''}>`;
  const sellos = p => {
    const combo = p.tipo === 'combo', ahorro = p.o ? p.o - p.p : 0;
    return (combo ? `<span class="sello"><b>-${Math.round(ahorro / p.o * 100)}%</b><span>OFERTA</span></span>` : '') + masVend(p);
  };
  // pista que se desliza (celular en B y C; siempre en D)
  const pista = (fotos, p) => `<div class="gal-pista" tabindex="0" aria-label="Fotos de ${p.n}">${fotos.map((f, k) => `<div class="gal-slide">${medio(f, p, k)}</div>`).join('')}</div>`;
  const contador = n => n > 1 ? `<span class="gal-cont"><b>1</b> / ${n}</span>` : '';
  const puntos = n => n > 1 ? `<div class="gal-puntos">${Array.from({length: n}, (_, k) => `<button type="button" class="${k ? '' : 'on'}" aria-label="Foto ${k + 1}"></button>`).join('')}</div>` : '';
  const flechas = n => n > 1 ? `<button type="button" class="gal-fl gal-prev" aria-label="Foto anterior">‹</button><button type="button" class="gal-fl gal-next" aria-label="Foto siguiente">›</button>` : '';
  const minis = (fotos, p) => fotos.length > 1 ? `<div class="gal-minis">${fotos.map((f, k) => `<button type="button" class="${k ? '' : 'on'}" aria-label="${f.video ? 'Video' : 'Foto'} ${k + 1} de ${fotos.length}">${mini(f, p, k)}</button>`).join('')}</div>` : '';

  function armar(){
    if(typeof pp === 'undefined' || !pp || !pp.p) return;
    const p = pp.p, fotos = pp.fotos, n = fotos.length;
    const caja = document.querySelector('#ppage .pp-top > div:first-child'); if(!caja) return;
    let html = '';
    if(op === 'b') html = `<div class="gal gal-b">${minis(fotos, p)}<div class="gal-marco pp-gal-main">${sellos(p)}${contador(n)}${botonSonido(fotos)}${pista(fotos, p)}</div></div>`;
    if(op === 'c') html = `<div class="gal gal-c"><div class="gal-marco pp-gal-main">${sellos(p)}${contador(n)}${botonSonido(fotos)}${pista(fotos, p)}</div>
      <div class="gal-rejilla">${fotos.map((f, k) => `<div class="gal-celda pp-gal-main${k ? '' : ' gal-primera'}">${k ? '' : sellos(p)}${medio(f, p, k)}</div>`).join('')}</div></div>`;
    if(op === 'd') html = `<div class="gal gal-d"><div class="gal-marco pp-gal-main">${sellos(p)}${contador(n)}${botonSonido(fotos)}${flechas(n)}${pista(fotos, p)}</div>${puntos(n)}</div>`;
    caja.innerHTML = html;
    const g = caja.querySelector('.gal'), tr = g.querySelector('.gal-pista');
    const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';   // sin animación si la persona la desactivó
    const ir = k => { k = Math.max(0, Math.min(n - 1, k)); tr.scrollTo({left: k * tr.clientWidth, behavior: suave}); };
    const son = g.querySelector('.gal-sonido');
    let conSonido = false;   // cada producto abre en silencio
    const pintarSonido = () => { if(!son) return;
      son.setAttribute('aria-pressed', conSonido); son.innerHTML = (conSonido ? ICO_SONIDO : ICO_MUDO) + `<span>${conSonido ? 'Silenciar' : 'Activar sonido'}</span>`;
      g.querySelectorAll('.gal-pista .gal-video').forEach(v => { v.muted = !conSonido; }); };
    const marcar = () => {
      const k = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
      const c = g.querySelector('.gal-cont b'); if(c) c.textContent = k + 1;
      g.querySelectorAll('.gal-minis button, .gal-puntos button').forEach((b, i) => b.classList.toggle('on', i === k));
      const a = g.querySelector('.gal-prev'), z = g.querySelector('.gal-next');
      if(a){ a.disabled = k === 0; z.disabled = k === n - 1; }
      // solo se reproduce el video que está a la vista (el resto en pausa); si la persona pidió menos movimiento, no arranca solo y lleva controles
      g.querySelectorAll('.gal-pista .gal-video').forEach(v => {
        const visible = v.closest('.gal-slide') === tr.children[k];
        if(matchMedia('(prefers-reduced-motion: reduce)').matches){ v.controls = true; if(!visible) v.pause(); }
        else if(visible){ v.play().catch(() => {}); } else { v.pause(); }
      });
      if(son) son.hidden = !(tr.children[k] && tr.children[k].querySelector('.gal-video'));
    };
    tr.addEventListener('scroll', () => requestAnimationFrame(marcar), {passive: true});
    if(son) son.addEventListener('click', () => {
      conSonido = !conSonido; pintarSonido();
      const k = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)), v = tr.children[k] && tr.children[k].querySelector('.gal-video');
      if(v && conSonido){ v.play().catch(() => {}); }
    });
    g.querySelectorAll('.gal-minis button, .gal-puntos button').forEach((b, i) => b.addEventListener('click', () => ir(i)));
    const a = g.querySelector('.gal-prev'), z = g.querySelector('.gal-next');
    if(a){ a.addEventListener('click', () => ir(Math.round(tr.scrollLeft / tr.clientWidth) - 1)); z.addEventListener('click', () => ir(Math.round(tr.scrollLeft / tr.clientWidth) + 1)); }
    tr.addEventListener('keydown', e => { if(e.key === 'ArrowRight') ir(Math.round(tr.scrollLeft / tr.clientWidth) + 1); if(e.key === 'ArrowLeft') ir(Math.round(tr.scrollLeft / tr.clientWidth) - 1); });
    marcar();
  }
  const original = openProduct;
  window.openProduct = openProduct = function(){ const r = original.apply(this, arguments); armar(); return r; };
})();
