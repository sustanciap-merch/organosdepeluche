/* Propuestas de inicio: Atlas · Camilla · Doble turno · Historia clínica.
   Una sola interacción firma por propuesta. Sin cobros en esta página. */
(function(){
  window.pagarWompi = window.pedirContraentrega = function(){ alert('Página de propuestas: aquí no se cobra ni se envían pedidos.'); };
  const $ = (s,c=document)=>c.querySelector(s), $$ = (s,c=document)=>[...c.querySelectorAll(s)];
  const root = document.documentElement;
  const OPS = [['atlas','Atlas'],['camilla','Camilla'],['turno','Doble turno'],['historia','Historia clínica']];
  const pedida = new URLSearchParams(location.search).get('op');
  const OP = OPS.some(o=>o[0]===pedida) ? pedida : 'atlas';
  root.classList.add('op-'+OP);
  document.body.insertAdjacentHTML('beforeend','<nav class="op-sw" aria-label="Propuestas de inicio">'+
    OPS.map(([k,t],i)=>`<a href="?op=${k}" class="${k===OP?'on':''}"${k===OP?' aria-current="page"':''}>${i+1}<span class="op-nom"> · ${t}</span></a>`).join('')+'</nav>');

  window.irA = function(cat){ const b = cat && $('.filt[data-cat="'+cat+'"]'); if(b) doFilter(cat,b); $('#catalogo').scrollIntoView({behavior:'smooth'}); };
  const hh = ()=> innerWidth>1024 ? $('.top-bar').offsetHeight + $('header').offsetHeight : $('header').offsetHeight;
  const setHH = ()=>{ root.style.setProperty('--hh', hh()+'px'); root.style.setProperty('--tb', (innerWidth>1024?0:$('.top-bar').offsetHeight)+'px'); };
  setHH(); addEventListener('resize', setHH);
  const cel = ()=> matchMedia('(max-width:768px)').matches;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap;
  if(window.gsap) gsap.registerPlugin(ScrollTrigger, SplitText);
  const fijar = (sel, largo)=>({trigger:sel, start:()=>'top '+hh()+'px', end:'+='+largo, pin:true, scrub:.6, invalidateOnRefresh:true});

  /* ═══ 1 · ATLAS ═══ */
  const LAMINAS = [
    {img:'prueba/img/corazon-ia.avif', fig:'Fig. 1 — <i>Cor plushus</i>', pie:'Corazón de peluche, 45 cm. Apto para residentes. 2 por $125.000, envío gratis.',
     pts:[[46,7,'Aorta'],[22,21,'Vasos venosos, en azul'],[70,50,'Felpa hipoalergénica'],[54,72,'Ventrículos']]},
    {img:'prueba/img/cerebro-ia.avif', fig:'Fig. 2 — <i>Cerebrum mollis</i>', pie:'Cerebro de peluche con surcos en relieve. Para quien piensa demasiado.',
     pts:[[16,42,'Lóbulo frontal'],[60,31,'Surcos bordados'],[78,67,'Cerebelo'],[50,76,'Tronco encefálico']]},
    {img:'inicio/img/pij-neuro.avif', fig:'Fig. 3 — Lámina nocturna', pie:'Pijama Guardia Nocturna, modelo Neuro (foto de ejemplo). Camiseta + pantalón $99.900 con envío.', noche:true,
     pts:[[30,37,'Neurona estampada'],[22,55,'Bolsillo'],[62,46,'Detalle en el pantalón'],[78,80,'Algodón suave']]}
  ];
  function armarAtlas(){
    const placa = $('.at-placa');
    placa.innerHTML = LAMINAS.map((l,i)=>`<div class="at-capa" data-i="${i}"><div class="at-fondo"></div><img src="${l.img}" alt="">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">${l.pts.map(([x,y])=>{ const lx = x<50?-2:102; return `<line x1="${x}" y1="${y}" x2="${lx}" y2="${y}"/><circle cx="${x}" cy="${y}" r=".9"/>`; }).join('')}</svg>
      ${l.pts.map(([x,y,t],k)=>`<span class="at-lbl ${x<50?'izq':'der'}" style="top:${y}%"><b>${k+1}</b>${t}</span>`).join('')}</div>`).join('');
    const pon = i=>{ $('.at-cap').innerHTML = `<b>${LAMINAS[i].fig}.</b> ${LAMINAS[i].pie}`; $('.at-num b').textContent = String(i+1).padStart(2,'0'); };
    pon(0);
    if(quieto) return;
    gsap.from('.at-tit .ln>span',{yPercent:105,duration:1.1,ease:'power4.out',stagger:.12});
    gsap.from('.at-pie,.at-meta',{opacity:0,y:12,duration:.8,ease:'power2.out',delay:.4,stagger:.1});
    const dibujar = (capa, t)=>{
      $$('line',capa).forEach(l=>{ const len=Math.abs(l.x2.baseVal.value-l.x1.baseVal.value); l.style.strokeDasharray=len; t.fromTo(l,{strokeDashoffset:len},{strokeDashoffset:0,duration:.5,ease:'power2.inOut'},'<.08'); });
      $$('.at-lbl',capa).forEach(lb=>{ const sp=new SplitText(lb,{type:'chars'}); t.from(sp.chars,{opacity:0,duration:.02,stagger:.012},'<.1'); });
    };
    const t0 = gsap.timeline({delay:.6}); dibujar($('.at-capa[data-i="0"]'), t0);
    // Al deslizar: la lámina se queda y pasa a la siguiente figura, como una página
    const tl = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{...fijar('.ih-atlas','180%'), onUpdate:s=>{
      const i = Math.min(2, Math.floor(s.progress*3*.999)); pon(i); $('.ih-atlas').classList.toggle('noche', !!LAMINAS[i].noche);
    }}});
    [1,2].forEach(i=>{
      const capa = $(`.at-capa[data-i="${i}"]`);
      tl.fromTo(capa,{clipPath:'inset(-6% -80% -6% 180%)'},{clipPath:'inset(-6% -80% -6% -80%)',duration:1,ease:'power2.inOut'},i*1.4-.9)
        .to(`.at-capa[data-i="${i-1}"]`,{autoAlpha:0,duration:.15},i*1.4-.9+.55);
    });
    tl.to({}, {duration:.4});
  }

  /* ═══ 2 · CAMILLA (física con Matter.js) ═══ */
  function armarCamilla(){
    const sec = $('.ih-camilla'), mundo = $('.ca-mundo');
    const piezas = [['prueba/img/corazon-ia.avif',.6],['prueba/img/cerebro-ia.avif',1.06],['prueba/img/pulmones-ia.avif',1.04],['prueba/img/ojo-ia.avif',1.27],
                    ['prueba/img/utero-ia.avif',1.41],['prueba/img/higado-ia.avif',.82],['inicio/img/pij-cardio.avif',1.03],['inicio/img/pij-neuro.avif',1.03],['inicio/img/pij-mix.avif',.98]];
    const lista = cel() ? piezas.slice(0,6) : piezas;
    if(quieto || !window.Matter){
      mundo.innerHTML = lista.slice(0,5).map(([src],i)=>`<div class="ca-cuerpo" style="width:16%;left:${8+i*17}%;top:38%;position:absolute"><img src="${src}" alt=""></div>`).join(''); return;
    }
    const {Engine,Bodies,Composite,Body,Mouse,MouseConstraint,Events} = Matter;
    const motor = Engine.create(); motor.gravity.y = 1.1;
    let W=0,H=0,cuerpos=[],paredes=[];
    function montar(){
      Composite.clear(motor.world,false); mundo.innerHTML=''; cuerpos=[];
      W = sec.clientWidth; H = sec.clientHeight;
      const piso = $('.ca-tit').getBoundingClientRect().top - sec.getBoundingClientRect().top + 10;
      paredes = [Bodies.rectangle(W/2,piso+50,W*2,100,{isStatic:true}), Bodies.rectangle(-50,H/2,100,H*3,{isStatic:true}), Bodies.rectangle(W+50,H/2,100,H*3,{isStatic:true})];
      Composite.add(motor.world, paredes);
      const base = Math.min(W/(cel()?3.4:6.5), 230);
      lista.forEach(([src,ratio],i)=>{
        const w = base*(i<6?1:1.15), h = w/ratio;
        const x = (W*.15)+Math.random()*W*.7, y = -h - i*140;
        const b = Bodies.rectangle(x,y,w*.82,h*.82,{chamfer:{radius:Math.min(w,h)*.3},restitution:.45,friction:.3,frictionAir:.012,angle:(Math.random()-.5)*1.2});
        const el = document.createElement('div'); el.className='ca-cuerpo'; el.style.width=w+'px'; el.style.height=h+'px'; el.innerHTML=`<img src="${src}" alt="">`;
        mundo.appendChild(el); cuerpos.push({b,el,w,h}); Composite.add(motor.world,b);
        // Toque: el órgano salta (sirve en celular sin bloquear el scroll)
        el.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'){ Body.setVelocity(b,{x:(Math.random()-.5)*14,y:-16}); Body.setAngularVelocity(b,(Math.random()-.5)*.4); } });
      });
    }
    montar();
    // Con mouse se arrastran y se lanzan (sin capturar la rueda para no frenar el scroll)
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      const mouse = Mouse.create(mundo);
      ['mousewheel','DOMMouseScroll','wheel'].forEach(ev=>mouse.element.removeEventListener(ev,mouse.mousewheel));
      Composite.add(motor.world, MouseConstraint.create(motor,{mouse,constraint:{stiffness:.18,render:{visible:false}}}));
    }
    // Al chocar fuerte, el peluche se aplasta un instante
    Events.on(motor,'collisionStart',ev=>ev.pairs.forEach(p=>[p.bodyA,p.bodyB].forEach(b=>{
      const c=cuerpos.find(x=>x.b===b); if(c && Math.abs(b.velocity.y)>5) gsap.fromTo(c.el.firstChild,{scaleX:1.12,scaleY:.86},{scaleX:1,scaleY:1,duration:.5,ease:'elastic.out(1,.4)'});
    })));
    const vista = ScrollTrigger.create({trigger:sec,start:'top bottom',end:'bottom top'});
    window.__camilla = { pasos:n=>{ for(let k=0;k<n;k++) Engine.update(motor,1000/60); cuerpos.forEach(({b,el,w,h})=>{ el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-h/2}px) rotate(${b.angle}rad)`; }); } }; // para pruebas
    gsap.ticker.add(()=>{ if(!vista.isActive) return; Engine.update(motor,1000/60);
      cuerpos.forEach(({b,el,w,h})=>{ el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-h/2}px) rotate(${b.angle}rad)`; }); });
    let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(montar,300); });
    gsap.from('.ca-tit span',{yPercent:100,duration:1,ease:'power4.out',stagger:.1});
    gsap.from('.ca-ficha',{rotation:-8,y:-30,opacity:0,duration:.8,ease:'back.out(1.6)',delay:.5});
    // Al deslizar se apaga la luz: un círculo de noche se abre y aparecen las pijamas
    gsap.timeline({scrollTrigger:fijar('.ih-camilla','100%')})
      .to('.ca-noche',{clipPath:'circle(75% at 50% 50%)',ease:'power2.in',duration:1})
      .from('.ca-n-txt > *',{y:30,opacity:0,stagger:.08,duration:.4},'-=.35')
      .to({}, {duration:.3});
  }

  /* ═══ 3 · DOBLE TURNO ═══ */
  function armarTurno(){
    if(quieto) return;
    const caps = $$('.dt-cap'), etq = $('.dt-etq');
    const turnos = ['Turno de día','Turno de día','Cambio de turno','Turno de noche'];
    const colores = [['--dt-dia','--dt-tinta'],['--dt-dia','--dt-tinta'],['--dt-noche','--dt-dia'],['--dt-noche','--dt-dia']];
    const css = v=>getComputedStyle(root).getPropertyValue(v).trim();
    gsap.from('.dt-reloj',{yPercent:30,opacity:0,duration:1,ease:'power3.out'});
    gsap.from(caps[0].children,{y:24,opacity:0,stagger:.1,duration:.8,ease:'power3.out',delay:.3});
    const path = $('.dt-ecg path'), L = path.getTotalLength(); path.style.strokeDasharray = L;
    const tl = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{...fijar('.ih-turno','300%'),onUpdate:s=>{ etq.textContent = turnos[Math.min(3,Math.floor(s.progress*4*.999))]; }}});
    tl.fromTo(path,{strokeDashoffset:L},{strokeDashoffset:0,duration:4},0);
    for(let i=1;i<4;i++){
      const at = i-.35;
      tl.to('.dt-tira',{yPercent:-25*i,duration:.35,ease:'back.inOut(1.4)'},at)
        .to(caps[i-1],{clipPath:'inset(0 0 100% 0)',duration:.3,ease:'power2.in'},at)
        .set(caps[i],{visibility:'visible'},at+.2)
        .fromTo(caps[i],{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.35,ease:'power2.out'},at+.2)
        .to('.ih-turno',{'--fondo':css(colores[i][0]),'--texto':css(colores[i][1]),duration:.5},at);
    }
  }

  /* ═══ 4 · HISTORIA CLÍNICA ═══ */
  function armarHistoria(){
    $('.hc-sticker').addEventListener('click',e=>e.currentTarget.classList.toggle('abierto'));
    if(quieto) return;
    const t = gsap.timeline();
    t.from('.hc-tabla',{y:120,rotation:-12,opacity:0,duration:.9,ease:'power3.out'})
     .from('.hc-copy > *',{y:20,opacity:0,stagger:.08,duration:.6,ease:'power2.out'},'-=.6')
     .from('.hc-pol',{y:-260,rotation:i=>i?-30:30,opacity:0,stagger:.15,duration:.8,ease:'back.out(1.2)'},'-=.3');
    const dd = new SplitText('.hc-h1 dd',{type:'chars'});
    t.from(dd.chars,{opacity:0,duration:.01,stagger:.018},'-=.4');
    const firma = $('.hc-firma path'), Lf = firma.getTotalLength(); firma.style.strokeDasharray = Lf;
    t.fromTo(firma,{strokeDashoffset:Lf},{strokeDashoffset:0,duration:.7,ease:'power1.inOut'})
     .fromTo('.hc-sello.s1',{scale:2.4,opacity:0},{scale:1,opacity:.85,duration:.25,ease:'power4.in'})
     .to('.hc-tabla',{x:4,yoyo:true,repeat:3,duration:.04},'<.2')
     .from('.hc-sticker',{scale:0,rotation:-60,duration:.6,ease:'back.out(1.8)'},'-=.1');
    // Al deslizar: se levanta la hoja y aparece la orden de turno nocturno
    gsap.timeline({scrollTrigger:fijar('.ih-historia','110%')})
      .to('.hc-h1',{rotationX:-105,y:-30,duration:1,ease:'power2.in'})
      .set('.hc-h1',{visibility:'hidden'})
      .to('.hc-pol.p1',{y:-40,rotation:14,opacity:.0,duration:.5},'<-.3')
      .to('.hc-pol.p2',{scale:1.15,rotation:-2,duration:.6},'<')
      .set('.hc-sello.s2',{visibility:'visible'})
      .fromTo('.hc-sello.s2',{scale:2.4,opacity:0},{scale:1,opacity:.85,duration:.25,ease:'power4.in'})
      .to({}, {duration:.3});
  }

  document.fonts.ready.then(()=>{
    ({atlas:armarAtlas,camilla:armarCamilla,turno:armarTurno,historia:armarHistoria})[OP]();
    if(window.ScrollTrigger){
      ScrollTrigger.create({trigger:'.ih-'+OP,start:'top top',end:'bottom top',onToggle:s=>$('.op-sw').classList.toggle('fuera',!s.isActive)});
      addEventListener('load',()=>ScrollTrigger.refresh()); ScrollTrigger.refresh();
    }
  });
})();
