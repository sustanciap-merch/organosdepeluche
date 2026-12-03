/* Prueba cinemática del hero: GSAP + ScrollTrigger + SplitText + Lenis */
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

  // Versiones del hero en celular para comparar: ?movil=a (marco), b (portada, la elegida), c (órbita)
  const MV = (['a','b','c'].includes(new URLSearchParams(location.search).get('movil')) ? new URLSearchParams(location.search).get('movil') : 'b');
  root.classList.add('mv-'+MV);
  // La portada (B) usa la foto ampliada a los lados, con el corazón y el cerebro completos
  if(MV==='b' && matchMedia('(max-width:768px)').matches) $('.ch-who img').src='prueba/img/chica-ancha.avif';
  document.body.insertAdjacentHTML('beforeend',
    '<nav class="mv-sw" aria-label="Versiones del hero en celular">' +
    [['a','Marco'],['b','Portada'],['c','Órbita']].map(([k,t])=>`<a href="?movil=${k}" title="${k.toUpperCase()} · ${t}" aria-label="Versión ${k.toUpperCase()}: ${t}" class="${k===MV?'on':''}"${k===MV?' aria-current="page"':''}>${k.toUpperCase()}</a>`).join('') +
    '</nav>');

  // Scroll suave; se detiene mientras haya carrito, ficha o formulario abiertos
  if(window.Lenis){
    const lenis = new Lenis({ lerp:.1, anchors:{ offset:-hh() } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    const capas = ['ov','coOv','cpanel'].map(id=>document.getElementById(id));
    const check = ()=> capas.some(c=>c.classList.contains('on')) ? lenis.stop() : lenis.start();
    capas.forEach(c=>{ c.setAttribute('data-lenis-prevent',''); new MutationObserver(check).observe(c,{attributes:true,attributeFilter:['class']}); });
  }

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
      $$('.fl img').forEach((im,i)=>gsap.to(im,{y:i%2?14:-16,rotation:i%2?5:-5,duration:2.8+i%4*.5,ease:'sine.inOut',yoyo:true,repeat:-1}));

      // Al deslizar: los peluches pasan de largo y la foto se mueve. Dura una pantalla; después sigue la tienda normal.
      const vuelo = { '.f1':[-.25,-.9,2.4,-40],'.f2':[-.5,-.6,1.8,30],'.f3':[.5,-.75,2.1,40],'.f4':[-.55,.65,2.6,-35],'.f5':[.6,.55,2.8,45],'.f6':[-.8,.35,2,-60] };
      const th = gsap.timeline({ defaults:{ease:'none'}, scrollTrigger:{ trigger:'.ch', start:()=>'top '+hh()+'px', end:'+=100%', pin:true, scrub:.6, invalidateOnRefresh:true } });
      const orbita = !pc && MV==='c';
      if(!orbita) Object.entries(vuelo).forEach(([s,[x,y,sc,r]])=>th.to(s,{x:()=>x*innerWidth,y:()=>y*innerHeight,scale:sc,rotation:r,duration:1},0));
      let linea = null, apagar = null;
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
        linea = new SplitText('.ch-line',{type:'words,chars'});
        th.set('.ch-line',{visibility:'visible'},.5)
          .from(linea.chars,{yPercent:110,opacity:0,rotationX:-70,stagger:.012,duration:.28,ease:'power2.out'},.5)
          .to({}, {duration:.12});
      } else {
        // Celular, común a las tres versiones: el título sale y al final aparecen la descripción y las métricas
        th.to('.ch-copy h1 > span',{x:i=>(i%2?1:-1)*innerWidth*1.2,duration:.5,ease:'power1.in'},0)
          .to('.ch-copy .section-tag',{y:-40,autoAlpha:0,duration:.3},0)
          .to('.ch-night',{opacity:1,duration:.6},.1)
          .fromTo('.ch-copy p,.ch-copy .hero-metrics',{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:.35,stagger:.1,ease:'power2.out',immediateRender:false},.45)
          .to({}, {duration:.15},.8);
        if(MV==='b'){
          // B · Portada: la cámara se acerca a la cara y la foto se oscurece para leer el texto
          th.fromTo('.ch-who img',{scale:1,filter:'brightness(1)'},{scale:1.32,filter:'brightness(.34)',transformOrigin:'50% 22%',duration:.75,ease:'power1.inOut',immediateRender:false},.05);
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

      // Paralaje con el mouse
      let off = null;
      if(matchMedia('(hover:hover)').matches){
        const ms = $$('.ch .fl-m').map((el,i)=>{ const d=[26,12,18,46,54,14][i]||20; return [gsap.quickTo(el,'x',{duration:.9,ease:'power3'}),gsap.quickTo(el,'y',{duration:.9,ease:'power3'}),d]; });
        const mv = e=>{ const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5; ms.forEach(([a,c,d])=>{a(-x*d*2);c(-y*d*2);}); };
        $('.ch').addEventListener('mousemove',mv); off=()=>$('.ch').removeEventListener('mousemove',mv);
      }
      return ()=>{ off&&off(); apagar&&apagar(); linea&&linea.revert(); };
    });
    // El selector de versiones se esconde al salir del hero
    ScrollTrigger.create({trigger:'.ch',start:'top top',end:'bottom top',onToggle:s=>$('.mv-sw').classList.toggle('fuera',!s.isActive)});
    window.addEventListener('load',()=>ScrollTrigger.refresh());
    if(document.readyState==='complete') ScrollTrigger.refresh();
  });
})();
