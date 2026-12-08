// COBERTURA · 4 opciones para Paula (vista previa ?cobertura=a|b|c|d; sin parámetro = la sección de hoy)
(function(){
  // Elegida por Paula (2026-12-05): B · «¿Cuándo te llega?». ?cobertura=actual muestra la sección vieja; a|c|d las otras opciones.
  let op = new URLSearchParams(location.search).get('cobertura');
  if(op === 'actual') return;
  if(['a','b','c','d'].indexOf(op) < 0) op = 'b';
  const vieja = document.getElementById('mapa'), nueva = document.querySelector('.cob2[data-cob="'+op+'"]');
  if(!vieja || !nueva) return;
  vieja.id = 'mapa-viejo'; vieja.style.display = 'none';
  nueva.hidden = false; nueva.id = 'mapa';
  // D cierra la página: reemplaza también el bloque azul «¿Listo para regalar un órgano?»
  if(op === 'd'){ const cta = document.querySelector('.cta-final'); if(cta) cta.style.display = 'none'; }

  // Las 21 ciudades a las que ya enviamos (las mismas del mapa de hoy)
  const CIUDADES = [
    ['Bogotá',4.711,-74.072,1],['Medellín',6.2518,-75.5636,1],['Cali',3.4516,-76.5319,1],['Barranquilla',10.9685,-74.7813,1],
    ['Bucaramanga',7.1193,-73.1227,1],['Cartagena',10.391,-75.4794,1],['Envigado',6.1751,-75.5924],['Villavicencio',4.142,-73.626],
    ['Bello',6.3367,-75.5583],['Armenia',4.5339,-75.6811],['Pasto',1.2136,-77.2811],['Manizales',5.0703,-75.5138],
    ['Pereira',4.8133,-75.6961],['Ibagué',4.4389,-75.2322],['Floridablanca',7.065,-73.0904],['Tunja',5.5353,-73.3678],
    ['Neiva',2.9273,-75.2819],['Cúcuta',7.8939,-72.5078],['Santa Marta',11.2408,-74.199],['Valledupar',10.4631,-73.2532],['Popayán',2.4419,-76.6069]
  ];

  // Mapa (A claro y D oscuro)
  const svgs = nueva.querySelectorAll('svg.cob2-mapa');
  if(svgs.length && window.d3 && window.topojson){
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json').then(w=>{
      const col = topojson.feature(w, w.objects.countries).features.find(f=>+f.id===170); if(!col) return;
      svgs.forEach(el=>{
        const claro = el.dataset.estilo === 'claro', W = 320, H = 400;
        const svg = d3.select(el).attr('viewBox', `0 0 ${W} ${H}`);
        const proj = d3.geoMercator().fitExtent([[8,8],[W-8,H-8]], col), path = d3.geoPath(proj);
        svg.append('path').datum(col).attr('d', path)
          .style('fill', claro ? 'var(--navy)' : 'color-mix(in srgb,var(--white) 8%,transparent)')
          .style('stroke', claro ? 'var(--navy)' : 'color-mix(in srgb,var(--white) 30%,transparent)').attr('stroke-width', 1).attr('stroke-linejoin','round');
        const g = svg.append('g');
        CIUDADES.forEach(([n,lat,lng,grande])=>{
          const [x,y] = proj([lng,lat]);
          if(grande) g.append('circle').attr('cx',x).attr('cy',y).attr('r',11).style('fill','var(--green)').attr('opacity',.22);
          g.append('circle').attr('cx',x).attr('cy',y).attr('r', grande?5:3.2)
            .style('fill', grande ? 'var(--green)' : (claro ? 'var(--white)' : 'color-mix(in srgb,var(--white) 80%,transparent)'))
            .style('stroke', claro ? 'var(--navy)' : 'var(--navy)').attr('stroke-width', grande?2:1.2);
          if(grande){
            const izq = ['Cali','Medellín','Cartagena'].indexOf(n) > -1;
            // nombre en una pastilla blanca: se lee igual sobre el mapa y fuera de él
            const p = g.append('g').attr('class','ciudad-pill');
            const t = p.append('text').attr('class','ciudad-lbl').attr('x', x + (izq?-12:12)).attr('y', y + 3.5)
              .attr('text-anchor', izq?'end':'start').style('fill','var(--navy)').text(n);
            const b = t.node().getBBox();
            p.insert('rect','text').attr('x', b.x-6).attr('y', b.y-3).attr('width', b.width+12).attr('height', b.height+6).attr('rx', (b.height+6)/2)
              .style('fill','var(--white)').style('filter','drop-shadow(0 1px 3px color-mix(in srgb,var(--navy) 25%,transparent))');
          }
        });
      });
    });
  }

  // B · calcula tu entrega
  if(op === 'b'){
    // Fecha estimada = despacho 1–2 días hábiles (Paula) + días de transporte de Coordinadora desde Barranquilla
    // (prueba/tiempos-coordinadora.js). Sin sábados, domingos ni festivos de Colombia.
    const inp = document.getElementById('cob2Ciudad'), sug = document.getElementById('cob2Sug');
    const MUN = (typeof MUNICIPIOS_DEP !== 'undefined') ? MUNICIPIOS_DEP : {};
    const TC = (typeof TIEMPOS_COORD !== 'undefined') ? TIEMPOS_COORD : {};
    const FESTIVOS = ['2026-01-01','2026-01-12','2026-03-23','2026-04-02','2026-04-03','2026-05-01','2026-05-18','2026-06-08','2026-06-15','2026-06-29','2026-07-20','2026-08-07','2026-08-17','2026-10-12','2026-11-02','2026-11-16','2026-12-08','2026-12-25',
      '2027-01-01','2027-01-11','2027-03-22','2027-03-25','2027-03-26','2027-05-01','2027-05-10','2027-05-31','2027-06-07','2027-07-05','2027-07-20','2027-08-07','2027-08-16','2027-10-18','2027-11-01','2027-11-15','2027-12-08','2027-12-25'];
    const iso = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    const esHabil = d => d.getDay()!==0 && d.getDay()!==6 && FESTIVOS.indexOf(iso(d))<0;
    const habil = (d,n)=>{ d = new Date(d); while(n>0){ d.setDate(d.getDate()+1); if(esHabil(d)) n--; } return d; };
    const f = d => d.toLocaleDateString('es-CO',{weekday:'long', day:'numeric', month:'long'});
    const corto = d => d.toLocaleDateString('es-CO',{weekday:'long', day:'numeric', month:'short'}).replace('.','');
    const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/[^A-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
    // índices: por municipio solo, y el máximo por departamento (para los pocos que no se encuentren tal cual)
    const porMuni = {}, porDep = {};
    Object.entries(TC).forEach(([k,d])=>{ const [m,dp]=k.split('|'); (porMuni[m]=porMuni[m]||[]).push(d); porDep[dp]=Math.max(porDep[dp]||0,d); });
    const diasA = clave => {
      const dep = norm(MUN[clave]||''), muni = norm(clave.replace(/\s*\(.*\)$/,'').replace(/D\.C\./,''));
      const k = (dep==='BOGOTA D C') ? 'BOGOTA|CUNDINAMARCA' : muni+'|'+dep;
      if(TC[k]) return TC[k];
      if(porMuni[muni] && porMuni[muni].length===1) return porMuni[muni][0];
      // nombres escritos distinto en Coordinadora («Carmen de Viboral» = «EL CARMEN DE VIBORAL», «Ansermanuevo» = «ANSERMA NUEVO»…)
      const pega = x => x.replace(/^(EL|LA|LOS|LAS) /,'').replace(/ /g,''), yo = pega(muni);
      // letras distintas (Leiva/Leyva): hasta 2 letras de diferencia en nombres largos
      const dif = (a,b)=>{ if(Math.abs(a.length-b.length)>2) return 9; let p=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ const c=[i]; for(let j=1;j<=b.length;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[b.length]; };
      const enDep = Object.keys(TC).filter(k=>k.split('|')[1]===dep);
      // también si un nombre está dentro del otro («Isnos» = «San José de Isnos», «Leguízamo» = «Puerto Leguízamo»)
      const parecido = enDep.find(k=>{ const o=pega(k.split('|')[0]); return o===yo || (yo.length>4 && (o.indexOf(yo)===0 || yo.indexOf(o)===0)); })
                    || (yo.length>=5 && enDep.find(k=>{ const o=pega(k.split('|')[0]); return o.length>=5 && (o.indexOf(yo)>-1 || yo.indexOf(o)>-1); }))
                    || (yo.length>6 && enDep.find(k=>dif(pega(k.split('|')[0]), yo) <= 2));
      if(parecido) return TC[parecido];
      // municipios que Coordinadora llama por el nombre de su cabecera
      const ALIAS = { 'VALLE DEL GUAMUEZ|PUTUMAYO':'LA HORMIGA VALLE GUAMUEZ|PUTUMAYO', 'ZONA BANANERA|MAGDALENA':'PRADO SEVILLA|MAGDALENA', 'SANTACRUZ|NARINO':'GUACHAVEZ SAN CRUZ|NARINO' };
      if(ALIAS[k] && TC[ALIAS[k]]) return TC[ALIAS[k]];
      return null;   // Coordinadora no lo tiene: «Por ahora no tenemos envío disponible» (Paula, 2026-12-07)
    };
    // Lugares que tiene Coordinadora y no están en la lista de municipios de la tienda (Leticia, San Andrés isla, corregimientos…)
    const titulo = x => x.toLowerCase().replace(/(^|[ (-])([a-zñ])/g,(m,p,c)=>p+c.toUpperCase()).replace(/ (Y|De|Del|La|Las|Los|El) /g,(m,w)=>' '+w.toLowerCase()+' ');
    const deMun = {}; Object.keys(MUN).forEach(c=>{ const dep=norm(MUN[c]); deMun[(dep==='BOGOTA D C'?'BOGOTA|CUNDINAMARCA':norm(c.replace(/\s*\(.*\)$/,'').replace(/D\.C\./,''))+'|'+dep)] = 1; });
    // departamentos con sus tildes (tomados de la lista de la tienda) y unos pocos nombres que se ven mucho
    const depBonito = { 'SAN ANDRES Y PROVIDENCIA':'San Andrés y Providencia' }; Object.values(MUN).forEach(d=>{ depBonito[norm(d)] = depBonito[norm(d)] || d; });
    const muniBonito = { 'SAN ANDRES ISLA':'San Andrés (isla)', 'PUERTO BOGOTA':'Puerto Bogotá' };
    const EXTRA = {}; Object.keys(TC).forEach(k=>{ if(deMun[k]) return; const [m,dp]=k.split('|'); EXTRA[(muniBonito[m]||titulo(m))+' ('+(depBonito[dp]||titulo(dp))+')'] = k; });
    const hoy = new Date();
    document.getElementById('cob2F0').textContent = f(hoy);
    document.getElementById('cob2F1').textContent = corto(habil(hoy,1)) + ' o ' + corto(habil(hoy,2));
    const res = document.getElementById('cob2Res'), wa = document.getElementById('cob2Wa');
    const sinEnvio = (lugar, aviso) => {
      res.classList.add('sin-envio');
      document.getElementById('cob2Destino').innerHTML = 'Por ahora no tenemos envío disponible a <b>' + lugar + '</b>';
      document.getElementById('cob2Aviso').textContent = aviso || '';
      wa.href = 'https://wa.me/573004067138?text=' + encodeURIComponent('Hola, vengo del sitio web. ¿Hacen envíos a ' + lugar + '?');
    };
    const pinta = (lugar, t) => {
      if(!t) return sinEnvio(lugar);
      res.classList.remove('sin-envio');
      document.getElementById('cob2Destino').innerHTML = 'Envío a <b>' + lugar + '</b>';
      if(t){
        document.getElementById('cob2F2').textContent = 'Entre el ' + corto(habil(hoy,1+t)) + ' y el ' + corto(habil(hoy,2+t));
        document.getElementById('cob2Trans').textContent = (1+t) + ' a ' + (2+t) + ' días hábiles';
      } else {
        document.getElementById('cob2F2').textContent = 'Te confirmamos la fecha por WhatsApp';
        document.getElementById('cob2Trans').textContent = 'Te lo confirmamos por WhatsApp';
      }
    };
    const deLaTienda = clave => { const dep = MUN[clave]; return (dep === clave || clave.indexOf(dep) === 0) ? clave : clave.replace(/ \(.*\)$/,'') + ', ' + dep; };
    // Todos los lugares que se pueden elegir: los municipios de la tienda + los que solo tiene Coordinadora
    const sinDC = x => x.replace(/D\.C\./,'').replace(/\s*\(.*\)$/,'');
    const LUGARES = Object.keys(MUN).map(c=>({ etq: deLaTienda(c), muni: norm(sinDC(c)), dias: ()=>diasA(c) }))
      .concat(Object.keys(EXTRA).map(e=>({ etq: e.replace(/ \(([^()]*)\)$/,', $1'), muni: EXTRA[e].split('|')[0], dias: ()=>TC[EXTRA[e]] })));
    LUGARES.forEach(l=>{ l.q = norm(l.etq); });
    const elegido = l => { inp.value = l.etq; sug.hidden = true; pinta(l.etq, l.dias()); };
    pinta('Bogotá D.C.', diasA('Bogotá D.C.'));
    // Mientras escribe: sugerencias debajo (no hace falta escribir el nombre exacto, ni con tildes)
    let lista = [];
    const sugerir = () => {
      const q = norm(inp.value);
      if(q.length < 2){ sug.hidden = true; return; }
      const exactos = LUGARES.filter(l=>l.muni === q || l.q === q);
      lista = exactos.concat(
        LUGARES.filter(l=>l.muni !== q && l.q !== q && l.muni.indexOf(q) === 0),
        LUGARES.filter(l=>l.muni.indexOf(q) !== 0 && (l.q.indexOf(' '+q) > -1))
      ).slice(0, 7);
      if(!lista.length){
        sug.hidden = true;
        sinEnvio(inp.value.trim(), 'Revisa que esté bien escrito. Si está bien, pregúntanos y miramos otra opción.');
        return;
      }
      res.classList.remove('sin-envio');
      sug.innerHTML = lista.map((l,i)=>`<button type="button" role="option" data-i="${i}">${l.etq.replace(/, (.*)$/,'<span>, $1</span>')}</button>`).join('');
      sug.hidden = false;
      // si el nombre que escribió es uno solo (ej. «bogota», «medellin»), ya muestra la fecha;
      // si hay varios con ese nombre («San Andrés», «Albania»), pide elegir; si va a mitad de palabra, espera.
      const otros = LUGARES.some(l=>exactos.indexOf(l) < 0 && l.muni.indexOf(q + ' ') === 0);
      if(exactos.length === 1 && !otros){ pinta(exactos[0].etq, exactos[0].dias()); if(lista.length === 1) sug.hidden = true; }
      else {
        document.getElementById('cob2Destino').innerHTML = exactos.length ? 'Hay varios lugares llamados <b>' + inp.value.trim() + '</b>: elige el tuyo' : 'Elige tu ciudad en la lista';
        document.getElementById('cob2F2').textContent = '—'; document.getElementById('cob2Trans').textContent = '—';
      }
    };
    sug.addEventListener('mousedown', e=>{ const b = e.target.closest('button'); if(b){ e.preventDefault(); elegido(lista[+b.dataset.i]); } });
    inp.addEventListener('input', sugerir);
    inp.addEventListener('focus', sugerir);
    inp.addEventListener('keydown', e=>{ if(e.key === 'Enter' && lista.length && !sug.hidden){ e.preventDefault(); elegido(lista[0]); } if(e.key === 'Escape') sug.hidden = true; });
    inp.addEventListener('blur', ()=>setTimeout(()=>{ sug.hidden = true; }, 150));
  }

  // C · ciudades que pasan solas (se pausan fuera de pantalla)
  if(op === 'c'){
    const fila = (lst)=>{ const h = lst.map(c=>`<span>${c[0]}</span>`).join(''); return h + h; };
    nueva.querySelector('[data-ciudades="1"]').innerHTML = fila(CIUDADES.slice(0,11));
    nueva.querySelector('[data-ciudades="2"]').innerHTML = fila(CIUDADES.slice(11).concat([['y más municipios']]));
    const pistas = nueva.querySelectorAll('.cob2-pista');
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>es.forEach(e=>pistas.forEach(p=>p.style.animationPlayState = e.isIntersecting ? '' : 'paused'))).observe(nueva);
    }
  }
})();
