/* Inicio Sustancia P Merch: hero cinemático (copia del de órganos, celular en versión B · Portada)
   Versiones para comparar: A (chica en pijama), B (día y noche), C (pareja) */
(function(){
  // En la prueba no se cobra ni se envían pedidos
  window.pagarWompi = window.pedirContraentrega = function(){
    alert('Página de prueba: aquí no se cobra ni se envían pedidos.');
  };

  const $ = (s,c=document)=>c.querySelector(s), $$ = (s,c=document)=>[...c.querySelectorAll(s)];
  const root = document.documentElement;
  if(!window.gsap || !window.ScrollTrigger || !window.SplitText){ root.classList.add('quieto'); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const hh = ()=> innerWidth>1024 ? $('.top-bar').offsetHeight + $('header').offsetHeight : $('header').offsetHeight;
  const setHH = ()=>{ root.style.setProperty('--hh', hh()+'px'); root.style.setProperty('--tb', (innerWidth>1024?0:$('.top-bar').offsetHeight)+'px'); };
  setHH(); ScrollTrigger.addEventListener('refreshInit', setHH);

  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ root.classList.add('quieto'); return; }
  // Con animación activa, el celular usa el hero de una pantalla (sin JS queda apilado y legible)
  root.classList.add('cine-on');

  // En celular se usa la versión elegida para órganos: B · Portada
  // ?flotantes=e: la foto en tarjeta con los peluches alrededor, como en computador (A · tarjeta)
  const MV = document.body.classList.contains('fm-e') ? 'a' : 'b';
  // Efecto al deslizar: 1 = paralaje suave (el elegido). Guardados: 0 = se amplía, 2 = abrazo, 3 = noche sin ampliar
  const pEF=new URLSearchParams(location.search).get('efecto'), dEF=($('.ch')&&$('.ch').dataset.efecto)||'1';
  const EF = ['0','1','2','3'].includes(pEF) ? pEF : dEF;
  root.classList.add('ef-'+EF);
  root.classList.add('mv-'+MV);
  // Día y noche: la foto de día en celular es la ampliada a los lados (como en órganos)
  const dia = $('.ch-who img.dia');
  // En celular, las fotos que tienen versión ampliada a los lados la usan
  if(matchMedia('(max-width:768px)').matches) $$('.ch-who img[data-movil]').forEach(im=>{ im.src=im.dataset.movil; });

  // Scroll normal del navegador (sin Lenis): con el scroll «suavizado» la página se trababa al deslizar (Paula, 2026-12-05).
  // Mientras el carrito, la ficha o el formulario están abiertos, la página de atrás no se mueve.
  const capas = ['ov','coOv','cpanel'].map(id=>document.getElementById(id)).filter(Boolean);
  const check = ()=> root.classList.toggle('sin-scroll', capas.some(c=>c.classList.contains('on')));
  capas.forEach(c=> new MutationObserver(check).observe(c,{attributes:true,attributeFilter:['class']}));

  document.fonts.ready.then(()=>{
    gsap.matchMedia().add({ pc:'(min-width:769px)', cel:'(max-width:768px)' }, ctx=>{
      const pc = ctx.conditions.pc;

      // Entrada
      // En celular la descripción y las métricas esperan al scroll (aparecen en la segunda escena)
      const entra = pc ? '.ch-copy .section-tag,.ch-copy p,.ch-btns,.ch-copy .hero-metrics' : '.ch-copy .section-tag,.ch-btns';
      gsap.from('.ch-copy h1 > span',{yPercent:60,opacity:0,duration:1.1,ease:'power4.out',stagger:.12});
      gsap.fromTo(entra,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,ease:'power3.out',delay:.45,stagger:.12});
      if(!pc) gsap.set('.ch-copy p,.ch-copy .hero-metrics',{autoAlpha:0,y:40});
      gsap.from('.ch-who img',{yPercent:22,duration:1.3,ease:'power4.out',delay:.15});
      gsap.from('.ch .fl-m',{scale:0,rotation:-50,duration:1.2,ease:'back.out(1.5)',delay:.3,stagger:.09});
      const flotan = $$('.fl img').map((im,i)=>gsap.to(im,{y:i%2?14:-16,rotation:i%2?5:-5,duration:2.8+i%4*.5,ease:'sine.inOut',yoyo:true,repeat:-1}));
      // los peluches solo flotan mientras el inicio se ve (así no gastan nada al bajar por la tienda)
      ScrollTrigger.create({ trigger:'.ch', start:'top bottom', end:'bottom top', onToggle:s=>flotan.forEach(t=>s.isActive?t.resume():t.pause()) });

      // Día y noche: la foto en pijama arranca escondida
      if(dia) gsap.set('.ch-who img.noche',{autoAlpha:0});
      gsap.set('.ch .fn',{autoAlpha:0});

      let linea = null, apagar = null;
      if(EF==='0'){
        // Al deslizar: los peluches pasan de largo y la foto se mueve. Dura una pantalla; después sigue la tienda normal.
        const vuelo = { '.f1':[-.25,-.9,2.4,-40],'.f2':[-.5,-.6,1.8,30],'.f3':[.5,-.75,2.1,40],'.f4':[-.55,.65,2.6,-35],'.f5':[.6,.55,2.8,45],'.f6':[-.8,.35,2,-60] };
        const th = gsap.timeline({ defaults:{ease:'none'}, scrollTrigger:{ trigger:'.ch', start:()=>'top '+hh()+'px', end:'+=100%', pin:true, scrub:.6, invalidateOnRefresh:true } });
        const orbita = !pc && MV==='c';
        if(!orbita) Object.entries(vuelo).forEach(([s,[x,y,sc,r]])=>th.to(s,{x:()=>x*innerWidth,y:()=>y*innerHeight,scale:sc,rotation:r,duration:1},0));
        // Celular: la foto termina justo encima de la descripción, con espacio para la cabeza que sobresale
        const geoCel = ()=>{
          const f=$('.ch-frame'), p=$('.ch-copy p');
          const s=Math.min(.72,(p.offsetTop-16-24)/(f.offsetHeight*1.17));
          const cy=p.offsetTop-16-f.offsetHeight*s/2;
          return { s, y: cy-(f.offsetTop+f.offsetHeight/2) };
        };
        if(pc){
          // Computador: la foto va al centro y aparece la frase
          th.to('.ch-copy h1 > span',{x:i=>-innerWidth*(.62+i*.14),duration:.6,ease:'power1.in'},0)
            .fromTo('.ch-copy .section-tag,.ch-copy p,.ch-btns,.ch-copy .hero-metrics',{y:0,autoAlpha:1},{y:-70,autoAlpha:0,duration:.35,immediateRender:false},0)
            .to('.ch-frame',{ x:()=>{ const f=$('.ch-frame'); return innerWidth/2-(f.offsetLeft+f.offsetWidth/2); }, y:0, scale:1.16, duration:.85, ease:'power1.inOut' },.1)
            .fromTo('.ch-who img',{scale:1},{scale:1.1,duration:.9},.1)
            .to('.ch-night',{opacity:1,duration:.7},.2);
          if(dia) th.to('.ch-who img.dia',{autoAlpha:0,duration:.3},.3).to('.ch-who img.noche',{autoAlpha:1,duration:.3},.3);
          linea = new SplitText('.ch-line',{type:'words,chars'});
          th.set('.ch-line',{visibility:'visible'},.5)
            .from(linea.chars,{yPercent:110,opacity:0,rotationX:-70,stagger:.012,duration:.28,ease:'power2.out'},.5)
            .to({}, {duration:.12});
        } else {
          // Celular, común a las tres versiones: el título sale y al final aparecen la descripción y las métricas
          th.to('.ch-copy h1 > span',{x:i=>(i%2?1:-1)*innerWidth*1.2,duration:.5,ease:'power1.in'},0)
            .to('.ch-copy .section-tag',{y:-40,autoAlpha:0,duration:.3},0)
            .to('.ch-night',{opacity:1,duration:.6},.1)
            .to('.ch-who img.dia',{autoAlpha:0,duration:.25},.2)
            .to('.ch-who img.noche',{autoAlpha:1,duration:.25},.2)
            .fromTo('.ch-copy p,.ch-copy .hero-metrics',{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:.35,stagger:.1,ease:'power2.out',immediateRender:false},.45)
            .to({}, {duration:.15},.8);
          if(MV==='b'){
            // B · Portada: la cámara se acerca a la cara y la foto se oscurece para leer el texto
            // Las fotos de pijama llegan hasta el borde de arriba: se acercan desde arriba para no cortar la cabeza
            $$('.ch-who img').forEach(im=>th.fromTo(im,{scale:1,filter:'brightness(1)'},{scale:1.32,filter:'brightness(.34)',transformOrigin:im.classList.contains('dia')?'50% 22%':'50% 0%',duration:.75,ease:'power1.inOut',immediateRender:false},.05));
          } else {
            // A y C: la foto sube y se achica hasta quedar encima del texto
            th.to('.ch-frame',{ y:()=>geoCel().y, scale:()=>geoCel().s, duration:.7, ease:'power1.inOut' },.05);
          }
          if(orbita){
            // C · Órbita: los seis peluches giran alrededor de la chica; al deslizar la órbita se cierra hacia ella
            const fls=$$('.ch .fl'), o={a:0,extra:0,r:1,s:1};
            const giro=gsap.to(o,{a:360,duration:38,ease:'none',repeat:-1});
            const poner=()=>{
              const ch=$('.ch').getBoundingClientRect(), fr=$('.ch-frame').getBoundingClientRect();
              const cx=fr.left-ch.left+fr.width/2, cy=fr.top-ch.top+fr.height*.42;
              const rx=innerWidth*.44*o.r, ry=fr.height*.62*o.r;
              fls.forEach((el,i)=>{
                const t=(o.a+o.extra+i*60)*Math.PI/180, frente=Math.sin(t)>0;
                gsap.set(el,{x:cx+Math.cos(t)*rx-el.offsetWidth/2, y:cy+Math.sin(t)*ry-el.offsetHeight/2, scale:o.s*(.78+.32*(Math.sin(t)+1)/2), autoAlpha:o.s>.02?1:0, zIndex:frente?4:2});
              });
            };
            gsap.ticker.add(poner);
            th.to(o,{extra:200,r:.08,s:0,duration:.65,ease:'power2.in'},0);
            apagar=()=>{ gsap.ticker.remove(poner); giro.kill(); };
          }
        }
      } else {
        const H = ()=>innerHeight;
        if(EF==='1'){
          // 1 · Paralaje suave: nada se fija ni se amplía. El texto sube y se desvanece,
          // la foto baja un poco más lento y cada peluche sube a su propia velocidad.
          const tp = gsap.timeline({ defaults:{ease:'none'}, scrollTrigger:{ trigger:'.ch', start:()=>'top '+hh()+'px', end:'bottom top', scrub:true, invalidateOnRefresh:true } });
          // fromTo con el punto de partida fijo (visible y en su sitio): si la clienta empieza a bajar antes de que termine
          // la entrada del inicio, al volver arriba el texto y los botones reaparecen (antes se quedaban invisibles). Paula, 2026-12-07.
          // En celular la descripción y las cifras van escondidas en este efecto, así que no se tocan.
          const textos = pc ? '.ch-copy > :not(.hero-metrics)' : '.ch-copy > :not(.hero-metrics):not(p)';
          tp.fromTo(textos,{y:0,autoAlpha:1},{y:()=>-H()*.18,autoAlpha:0,immediateRender:false},0)  // solo el texto y los botones; la sombra de fondo (celular) se queda quieta
            .fromTo('.ch-copy .hero-metrics',{y:0},{y:()=>-H()*.18,immediateRender:false},0)  // la tarjeta de cifras sube pero NO se vuelve transparente (Paula, 2026-12-05)
            .to('.ch-frame',{y:()=>H()*.14},0);
          const vel={'.f1':[-.55,25],'.f2':[-.35,-20],'.f3':[-.7,30],'.f4':[-.9,-25],'.f5':[-1.05,35],'.f6':[-.45,-30]};
          // En celular los peluches se abren hacia los lados al bajar (no pasan por encima de la chica). Paula, 2026-12-07.
          Object.entries(vel).forEach(([s,[v,r]])=>{
            if(pc) return tp.to(s,{y:()=>v*H(),rotation:r},0);
            const el=$(s); if(!el) return;
            tp.to(s,{x:()=>{ const b=el.getBoundingClientRect(); return (b.left+b.width/2 < innerWidth/2 ? -1 : 1)*innerWidth*.22; }, y:()=>v*.3*H(), rotation:r},0);
          });
        } else {
          // 2 · Abrazo y 3 · Noche: el hero se queda quieto un momento, la foto NO se amplía
          const th = gsap.timeline({ defaults:{ease:'none'}, scrollTrigger:{ trigger:'.ch', start:()=>'top '+hh()+'px', end:'+=70%', pin:true, scrub:.6, invalidateOnRefresh:true } });
          if(EF==='2'){
            // los peluches vuelan hacia los brazos de la chica y se esconden en el marco
            $$('.ch .fl').forEach((el,k)=>th.to(el,{
              x:()=>{ const f=$('.ch-frame').getBoundingClientRect(), e=el.getBoundingClientRect(); return (f.left+f.width/2)-(e.left+e.width/2); },
              y:()=>{ const f=$('.ch-frame').getBoundingClientRect(), e=el.getBoundingClientRect(); return (f.top+f.height*.6)-(e.top+e.height/2); },
              scale:.15, rotation:k%2?160:-160, autoAlpha:0, duration:.6, ease:'power2.in' }, k*.04));
            th.to('.ch-frame',{scale:1.04,duration:.12,ease:'power1.out'},.55).to('.ch-frame',{scale:1,duration:.18,ease:'power1.inOut'},.67);
          } else {
            // los peluches se van, cae la noche
            const vuelo = { '.f1':[-.25,-.9,2.4,-40],'.f2':[-.5,-.6,1.8,30],'.f3':[.5,-.75,2.1,40],'.f4':[-.55,.65,2.6,-35],'.f5':[.6,.55,2.8,45],'.f6':[-.8,.35,2,-60] };
            Object.entries(vuelo).forEach(([s,[x,y,sc,r]])=>th.to(s,{x:()=>x*innerWidth,y:()=>y*innerHeight,scale:sc,rotation:r,duration:.8},0));
            // con foto de noche: entran flotando las pañoletas y la pijama alrededor de la nueva foto
            if(dia && pc && $('.ch .fn')) th.fromTo('.ch .fn',{autoAlpha:0,scale:.35,y:120,rotation:i=>i%2?-35:35},{autoAlpha:1,scale:1,y:0,rotation:0,duration:.45,stagger:.06,ease:'back.out(1.4)',immediateRender:false},.3);
            th.to('.ch-night',{opacity:1,duration:.6},.1);
            // si hay foto de noche, cambia la foto del marco cuando cae la noche
            if(dia) th.to('.ch-who img.dia',{autoAlpha:0,duration:.3},.25).to('.ch-who img.noche',{autoAlpha:1,duration:.3},.25);
          }
          if(pc){
            // el título sale y en su lugar aparece la frase grande (al lado de la foto, no encima)
            th.to('.ch-copy h1 > span',{x:i=>-innerWidth*(.5+i*.12),duration:.5,ease:'power1.in'},0)
              .to('.ch-copy .section-tag,.ch-copy p,.ch-btns,.ch-copy .hero-metrics',{y:-50,autoAlpha:0,duration:.3},0);
            linea = new SplitText('.ch-line',{type:'words,chars'});
            th.set('.ch-line',{visibility:'visible'},.45)
              .from(linea.chars,{yPercent:110,opacity:0,rotationX:-70,stagger:.012,duration:.28,ease:'power2.out'},.45)
              .to({}, {duration:.15});
          } else {
            // celular: el título sale y aparecen la descripción y las métricas; la foto solo se oscurece un poco
            th.to('.ch-copy h1 > span',{x:i=>(i%2?1:-1)*innerWidth*1.2,duration:.5,ease:'power1.in'},0)
              .to('.ch-copy .section-tag',{y:-40,autoAlpha:0,duration:.3},0)
              .fromTo('.ch-who img',{filter:'brightness(1)'},{filter:'brightness(.45)',duration:.5,immediateRender:false},.15)
              .fromTo('.ch-copy p,.ch-copy .hero-metrics',{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:.35,stagger:.1,ease:'power2.out',immediateRender:false},.45)
              .to({}, {duration:.15},.8);
          }
        }
      }

      // Paralaje con el mouse
      let off = null;
      if(matchMedia('(hover:hover)').matches){
        const ms = $$('.ch .fl-m').map((el,i)=>{ const d=[26,12,18,46,54,14][i]||20; return [gsap.quickTo(el,'x',{duration:.9,ease:'power3'}),gsap.quickTo(el,'y',{duration:.9,ease:'power3'}),d]; });
        const mv = e=>{ const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5; ms.forEach(([a,c,d])=>{a(-x*d*2);c(-y*d*2);}); };
        $('.ch').addEventListener('mousemove',mv); off=()=>$('.ch').removeEventListener('mousemove',mv);
      }
      return ()=>{ off&&off(); apagar&&apagar(); linea&&linea.revert(); };
    });
        window.addEventListener('load',()=>ScrollTrigger.refresh());
    if(document.readyState==='complete') ScrollTrigger.refresh();
  });
})();
