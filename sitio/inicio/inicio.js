/* Opciones de inicio para Sustancia P Merch: A · Dos colecciones, B · Cinemático, C · Vitrina */
(function(){
  // En la página de opciones no se cobra ni se envían pedidos
  window.pagarWompi = window.pedirContraentrega = function(){
    alert('Página de opciones: aquí no se cobra ni se envían pedidos.');
  };
  const $ = (s,c=document)=>c.querySelector(s), $$ = (s,c=document)=>[...c.querySelectorAll(s)];
  const root = document.documentElement;
  const OP = (['a','b','c'].includes(new URLSearchParams(location.search).get('op')) ? new URLSearchParams(location.search).get('op') : 'a');
  root.classList.add('op-'+OP);

  // Selector para comparar
  document.body.insertAdjacentHTML('beforeend','<nav class="op-sw" aria-label="Opciones de inicio">'+
    [['a','Dos colecciones'],['b','Cinemático'],['c','Vitrina']].map(([k,t])=>`<a href="?op=${k}" class="${k===OP?'on':''}"${k===OP?' aria-current="page"':''}>${k.toUpperCase()}<span class="op-nom"> · ${t}</span></a>`).join('')+'</nav>');

  // Botones que llevan a una pestaña del catálogo
  window.irA = function(cat){
    const b = cat && $('.filt[data-cat="'+cat+'"]');
    if(b) doFilter(cat,b);
    $('#catalogo').scrollIntoView({behavior:'smooth'});
  };

  const hh = ()=> innerWidth>1024 ? $('.top-bar').offsetHeight + $('header').offsetHeight : $('header').offsetHeight;
  const setHH = ()=>{ root.style.setProperty('--hh', hh()+'px'); root.style.setProperty('--tb', (innerWidth>1024?0:$('.top-bar').offsetHeight)+'px'); };
  setHH(); addEventListener('resize', setHH);

  // Piezas: órganos (fotos) y pijamas (dibujos de la tienda)
  const org = n => `<img class="ih-img" src="prueba/img/${n}-ia.avif" alt="">`;
  const pij = id => { const p = PIJ.find(x=>x.id===id); return `<div class="ih-pij">${pijSvg(p,200)}</div>`; };
  const poner = (cont, lista) => { cont.innerHTML = lista.map(([html,l,t,w,r])=>`<div class="ia-it ib-it-x" style="left:${l}%;top:${t}%;width:${w}%;transform:rotate(${r}deg)">${html}</div>`).join(''); };

  // A
  poner($('.ia-org .ia-items'), [[org('corazon'),6,4,24,-8],[org('cerebro'),38,26,30,6],[org('pulmones'),70,2,24,9],[org('ojo'),10,52,26,-10]]);
  poner($('.ia-pij .ia-items'), [[pij(101),8,4,30,-8],[pij(202),48,16,30,6],[pij(103),26,52,26,10]]);
  // B
  const anillo = [[org('corazon'),5,8,10,-10],[pij(102),84,6,9,8],[org('ojo'),3,60,11,-6],[pij(201),87,56,9,10],[org('cerebro'),18,80,11,6],[org('pulmones'),70,80,10,-8],[org('utero'),36,2,9,8],[pij(103),60,3,8,-6],[org('higado'),12,34,8,10],[pij(203),79,32,8,-10]];
  $('.ih-b').insertAdjacentHTML('afterbegin', anillo.map(([html,l,t,w,r],i)=>`<div class="ib-it" data-i="${i}" style="left:${l}%;top:${t}%;width:${w}vw;transform:rotate(${r}deg)">${html}</div>`).join(''));
  // C
  const tiles = [['org',org('corazon')],['pij',pij(101)],['org',org('cerebro')],['pij',pij(202)],['org',org('ojo')],['pij',pij(103)],['org',org('pulmones')],['pij',pij(201)],['org',org('utero')],['org',org('higado')]];
  const tHTML = tiles.map(([k,h])=>`<div class="ic-tile ${k}">${h}</div>`).join('');
  $('.ic-track').innerHTML = tHTML + tHTML;

  if(!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  // Flotar suave
  $$('.ih .ia-it > *, .ih .ib-it > *').forEach((el,i)=>gsap.to(el,{y:i%2?12:-14,rotation:i%2?4:-4,duration:2.6+i%4*.5,ease:'sine.inOut',yoyo:true,repeat:-1}));

  if(OP==='a'){
    gsap.from('.ia-head > *',{y:30,opacity:0,duration:.9,ease:'power3.out',stagger:.1});
    gsap.from('.ia-col',{yPercent:12,opacity:0,duration:1,ease:'power3.out',stagger:.12,delay:.15});
    gsap.from('.ia-it',{scale:0,rotation:-40,duration:1.1,ease:'back.out(1.5)',stagger:.07,delay:.35});
    // Al deslizar: cada colección se separa un poco y sus piezas suben
    gsap.to('.ia-items',{yPercent:-18,ease:'none',scrollTrigger:{trigger:'.ih-a',start:'top top',end:'bottom top',scrub:.6}});
  }

  if(OP==='b'){
    gsap.from('.ib-copy > *',{y:40,opacity:0,duration:1,ease:'power3.out',stagger:.1});
    gsap.from('.ib-it',{scale:0,opacity:0,duration:1.2,ease:'back.out(1.4)',stagger:.06,delay:.2});
    const tb = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.ih-b',start:()=>'top '+hh()+'px',end:'+=80%',pin:true,scrub:.6,invalidateOnRefresh:true}});
    $$('.ib-it').forEach(el=>{
      const r=el.getBoundingClientRect(), cx=r.left+r.width/2-innerWidth/2, cy=r.top+r.height/2-innerHeight/2;
      tb.to(el,{x:cx*1.4,y:cy*1.4,scale:2.2,opacity:0,duration:1},0);
    });
    tb.to('.ib-copy',{y:-60,opacity:0,duration:.5},0)
      .set('.ib-final',{visibility:'visible'},.45)
      .fromTo('.ib-final',{y:40,opacity:0},{y:0,opacity:1,duration:.4},.45)
      .to({}, {duration:.2});
    if(matchMedia('(hover:hover)').matches){
      const qs = $$('.ib-it').map((el,i)=>[gsap.quickTo(el,'xPercent',{duration:.8,ease:'power3'}),gsap.quickTo(el,'yPercent',{duration:.8,ease:'power3'}),8+i%4*6]);
      $('.ih-b').addEventListener('mousemove',e=>{ const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5; qs.forEach(([a,b,d])=>{a(-x*d);b(-y*d);}); });
    }
  }

  if(OP==='c'){
    gsap.from('.ic-copy h1 span',{yPercent:60,opacity:0,duration:1.1,ease:'power4.out',stagger:.12});
    gsap.from('.ic-row',{y:30,opacity:0,duration:.9,ease:'power3.out',delay:.3});
    gsap.from('.ic-strip',{y:80,opacity:0,duration:1.1,ease:'power3.out',delay:.4});
    const vitrina = gsap.to('.ic-track',{xPercent:-50,ease:'none',duration:46,repeat:-1});
    // La vitrina acelera mientras la persona desliza
    ScrollTrigger.create({trigger:'.ih-c',start:'top bottom',end:'bottom top',onUpdate:s=>{
      gsap.to(vitrina,{timeScale:1+Math.min(6,Math.abs(s.getVelocity())/300),duration:.2,overwrite:true});
      gsap.to(vitrina,{timeScale:1,duration:1.2,delay:.2});
    }});
  }

  ScrollTrigger.create({trigger:'.ih-'+OP,start:'top top',end:'bottom top',onToggle:s=>$('.op-sw').classList.toggle('fuera',!s.isActive)});
  addEventListener('load',()=>ScrollTrigger.refresh());
})();
