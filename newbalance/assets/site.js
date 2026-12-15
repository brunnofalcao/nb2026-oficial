/* NB × NB · proposta online. Mesma estrutura de animação do site oficial 2027:
   vídeo das Linhas de Vida ao fundo (com reserva em canvas), entradas ao rolar e contadores.
   Aqui entram também o 3D que segue o cursor, o mapa por atos, o cartão de embarque e os vídeos de conceito. */
(function(){
'use strict';
var d=document,H=d.documentElement;
function $(s,c){return (c||d).querySelector(s);}
function $$(s,c){return [].slice.call((c||d).querySelectorAll(s));}
var still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
var fine=!!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches);

/* Linhas de Vida em canvas: mesma função do site oficial */
function LinhasDeVida(cv,o){
  o=o||{};var ctx=cv.getContext('2d'),W=0,H=0,D=1,t=Math.random()*40,raf=0,last=0,vis=true,mx=0,my=0,tx=0,ty=0,sc=0;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var F=o.campos||[{c:[255,176,123],x:.70,y:.26,s:1.0},{c:[133,206,209],x:.92,y:.70,s:.9},{c:[255,79,163],x:.52,y:.82,s:.8}];
  F.forEach(function(f,i){f.p=[i*2.1+.4,i*1.3+2.2,i*3.7+1.1];});
  function size(){D=Math.min(window.devicePixelRatio||1,2);var r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*D);cv.height=Math.round(H*D);ctx.setTransform(D,0,0,D,0,0);draw();}
  function draw(){
    ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';ctx.lineWidth=o.lw||1;
    var base=Math.max(W,H)*(W<700?.085:.052),n=W<700?(o.nm||11):(o.n||17),alpha=o.alpha||.5;
    for(var k=0;k<F.length;k++){var f=F[k];
      var cx=W*f.x+Math.sin(t*.07+f.p[0])*W*.03+mx*(18+k*10);
      var cy=H*f.y+Math.cos(t*.06+f.p[1])*H*.03+my*(14+k*8)-sc*(.05+k*.025);
      for(var i=1;i<=n;i++){
        var R=base*f.s*i*.62,a=alpha*(1-i/(n+1))*(i%4===0?1:.62);
        ctx.strokeStyle='rgba('+f.c[0]+','+f.c[1]+','+f.c[2]+','+a.toFixed(3)+')';
        ctx.beginPath();
        var w=.05+i*.006;
        for(var s=0;s<=96;s++){var th=s/96*Math.PI*2;
          var r=R*(1+w*1.5*Math.sin(2*th+f.p[0]+t*.11)+w*Math.sin(3*th+f.p[1]-t*.08+i*.11)+w*.55*Math.sin(5*th+f.p[2]+t*.05-i*.07));
          var x=cx+Math.cos(th)*r,y=cy+Math.sin(th)*r*.92;
          if(s)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
        ctx.closePath();ctx.stroke();}}
    ctx.globalCompositeOperation='source-over';
  }
  var na=true;if('IntersectionObserver' in window)new IntersectionObserver(function(es){na=es[0].isIntersecting;},{rootMargin:'120px'}).observe(cv);
  function loop(ts){raf=requestAnimationFrame(loop);if(!vis||!na||ts-last<33)return;var dt=Math.min(ts-last,80);last=ts;t+=dt*.0011;mx+=(tx-mx)*.04;my+=(ty-my)*.04;draw();}
  window.addEventListener('resize',size,{passive:true});
  if(!still){
    window.addEventListener('pointermove',function(e){tx=e.clientX/window.innerWidth-.5;ty=e.clientY/window.innerHeight-.5;},{passive:true});
    if(o.scroll)window.addEventListener('scroll',function(){sc=window.pageYOffset||0;},{passive:true});
    document.addEventListener('visibilitychange',function(){vis=!document.hidden;});
    var vai=function(){if(!raf)raf=requestAnimationFrame(loop);};
    if(document.readyState==='complete')setTimeout(vai,400);else window.addEventListener('load',function(){setTimeout(vai,400);});
  }
  size();
}

/* fundo: vídeo das Linhas de Vida; se o aparelho bloquear, as linhas entram em canvas */
var bg=$('#bg'),v=$('#bgv'),cv=$('#linhas'),cvOn=false;
function reserva(){if(cvOn||!cv||!cv.getContext)return;cvOn=true;bg.classList.add('cv');v.removeAttribute('src');try{v.load();}catch(e){}LinhasDeVida(cv,{scroll:true,alpha:.6});}
function video(){
  var eco=navigator.connection&&navigator.connection.saveData;
  if(still)return;
  if(eco||!v.canPlayType||!v.canPlayType('video/mp4'))return reserva();
  var mob=window.matchMedia('(max-aspect-ratio:4/5)').matches;
  v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');
  v.addEventListener('playing',function(){v.classList.add('on');},{once:true});
  v.addEventListener('error',reserva);
  v.src='/newbalance/assets/linhas-'+(mob?'m':'d')+'.mp4';
  var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;reserva();});
  d.addEventListener('visibilitychange',function(){if(cvOn)return;if(d.hidden)v.pause();else{var r=v.play();if(r&&r.catch)r.catch(function(){});}});
}
if(bg&&v)setTimeout(video,350);

/* navegação, progresso da leitura e peças que reagem à rolagem */
var nav=$('#nav'),cines=$$('[data-cine]'),mapa=$('#mapa'),tk=false;
function rola(){tk=false;
  var y=window.pageYOffset||0,ih=window.innerHeight,T=H.scrollHeight-ih;
  nav.classList.toggle('s',y>24);nav.style.setProperty('--sp',T>0?Math.min(1,y/T).toFixed(4):0);
  if(still)return;
  var rs=cines.map(function(c){return c.getBoundingClientRect();}),rm=mapa?mapa.getBoundingClientRect():null;
  cines.forEach(function(c,i){var p=Math.max(0,Math.min(1,(ih-rs[i].top)/(ih*.75)));c.style.setProperty('--p',p.toFixed(3));});
  if(rm){var q=Math.max(0,Math.min(1,(ih-rm.top)/(ih+rm.height*.4)));mapa.style.setProperty('--tx',(50-q*18).toFixed(1)+'deg');}
}
function pede(){if(!tk){tk=true;requestAnimationFrame(rola);}}
window.addEventListener('scroll',pede,{passive:true});
window.addEventListener('resize',pede,{passive:true});
window.addEventListener('load',function(){requestAnimationFrame(function(){setTimeout(rola,0);});});

/* entradas ao rolar e contadores */
function conta(b){var fim=+b.getAttribute('data-n'),suf=b.getAttribute('data-s')||'',t0=0,dur=1300;
  function fmt(n){return (n>=1000?String(n).replace(/(\d)(\d{3})$/,'$1.$2'):String(n))+suf;}
  if(still){b.textContent=fmt(fim);return;}
  function fr(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur);b.textContent=fmt(Math.round(fim*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(fr);}
  requestAnimationFrame(fr);}
var rvs=$$('.rv');
if('IntersectionObserver' in window&&!still){
  H.classList.add('anim');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);});},{rootMargin:'0px 0px -6% 0px',threshold:.06});
  rvs.forEach(function(e){io.observe(e);});
  var ic=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;conta(e.target);ic.unobserve(e.target);});},{threshold:.6});
  $$('dt[data-n]').forEach(function(b){ic.observe(b);});
  /* segurança: se o observador não disparar, nada fica escondido */
  setTimeout(function(){var ih=window.innerHeight;rvs.forEach(function(e){if(e.getBoundingClientRect().top<ih)e.classList.add('in');});},1500);
}

/* 3D: inclinação que segue o cursor (no toque, o CSS faz a peça flutuar) */
function inclina(el){var max=+el.getAttribute('data-tilt')||7,raf=0,rx=0,ry=0,gx=50,gy=0;
  function poe(){raf=0;el.style.setProperty('--rx',rx.toFixed(2)+'deg');el.style.setProperty('--ry',ry.toFixed(2)+'deg');el.style.setProperty('--gx',gx.toFixed(1)+'%');el.style.setProperty('--gy',gy.toFixed(1)+'%');}
  el.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    ry=px*max*2;rx=-py*max*2;gx=px*100+50;gy=py*100+50;if(!raf)raf=requestAnimationFrame(poe);});
  el.addEventListener('pointerleave',function(){rx=0;ry=0;if(!raf)raf=requestAnimationFrame(poe);});}
if(fine&&!still)$$('[data-tilt]').forEach(inclina);
/* brilho que acompanha o cursor nos cartões da oportunidade */
if(fine)$$('.quem li').forEach(function(c){c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(ev.clientX-r.left)+'px');c.style.setProperty('--my',(ev.clientY-r.top)+'px');});});

/* animações contínuas (faixa, fita de fotos, peças que flutuam, rotas do mapa) só rodam com a peça na tela: poupa processador e bateria */
var vivos=$$('[data-tilt],.mq,.fita,#mapa');
if('IntersectionObserver' in window){var ia=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vis',e.isIntersecting);});},{rootMargin:'60px 0px'});vivos.forEach(function(e){ia.observe(e);});}
else vivos.forEach(function(e){e.classList.add('vis');});

/* vídeos de conceito: a capa só é baixada perto da tela e o vídeo toca só quando está nela */
var vids=$$('video[data-v]');
function capa(x){var p=x.getAttribute('data-poster');if(p){x.poster=p;x.removeAttribute('data-poster');}}
if('IntersectionObserver' in window&&vids.length){
  var ip=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){capa(e.target);ip.unobserve(e.target);}});},{rootMargin:'1200px 0px'});
  vids.forEach(function(x){ip.observe(x);});
  var iv=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;
    if(e.isIntersecting&&!still){x.muted=true;var p=x.play();if(p&&p.catch)p.catch(function(){x.setAttribute('controls','');});}
    else{try{x.pause();}catch(err){}}});},{threshold:.3});
  vids.forEach(function(x){if(still)x.setAttribute('controls','');iv.observe(x);});
}else vids.forEach(function(x){capa(x);x.setAttribute('controls','');});

/* abas com setas do teclado (atos do mapa e cenários da corrida) */
function abas(lista,aoTrocar){var bs=$$('[role=tab]',lista);
  function vai(i,foco){bs.forEach(function(b,k){var on=k===i;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;var p=d.getElementById(b.getAttribute('aria-controls'));if(p)p.hidden=!on;});if(foco)bs[i].focus();if(aoTrocar)aoTrocar(i);}
  bs.forEach(function(b,i){b.addEventListener('click',function(){vai(i,false);lista.setAttribute('data-usou','1');});
    b.addEventListener('keydown',function(e){var k=e.key;if(k!=='ArrowRight'&&k!=='ArrowLeft')return;e.preventDefault();lista.setAttribute('data-usou','1');vai((i+(k==='ArrowRight'?1:bs.length-1))%bs.length,true);});});
  return vai;}

/* mapa: três atos, rotas que se desenham e pinos que ficam de pé */
if(mapa){
  var atos=$('#atos'),cur=0,auto=0;
  var mostra=abas(atos,function(i){cur=i;mapa.setAttribute('data-ato',i+1);$$('.pin',mapa).forEach(function(p){p.classList.toggle('on',+p.getAttribute('data-ato')===i+1);});});
  $$('.pin button',mapa).forEach(function(b){b.addEventListener('click',function(){atos.setAttribute('data-usou','1');mostra(+b.parentNode.getAttribute('data-ato')-1,false);});});
  mostra(0,false);
  if(fine&&!still)mapa.addEventListener('pointermove',function(e){var r=mapa.getBoundingClientRect();mapa.style.setProperty('--tz',(-8+((e.clientX-r.left)/r.width-.5)*14).toFixed(1)+'deg');});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){var on=es[0].isIntersecting;
    if(on)mapa.classList.add('pronto');
    clearInterval(auto);auto=0;
    if(on&&!still)auto=setInterval(function(){if(atos.getAttribute('data-usou'))return clearInterval(auto);mostra((cur+1)%3,false);},3800);
  },{threshold:.3}).observe(mapa);else mapa.classList.add('pronto');
  /* pinos: cada um segue, quadro a quadro, o ponto da tela onde a sua cidade aparece no mapa inclinado */
  var pins=$$('.pin',mapa),alvos=pins.map(function(p){return $('.chao[data-c="'+p.getAttribute('data-c')+'"]',mapa);}),qp=0;
  function pinos(){var r0=mapa.getBoundingClientRect(),rs=alvos.map(function(a){return a?a.getBoundingClientRect():null;});
    pins.forEach(function(p,i){var r=rs[i];if(!r)return;var x=r.left+r.width/2-r0.left,y=r.top+r.height/2-r0.top;
      p.style.left='0';p.style.top='0';p.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';p.style.zIndex=Math.max(1,Math.round(y));});}
  function segue(){pinos();qp=requestAnimationFrame(segue);}
  pinos();window.addEventListener('resize',pinos,{passive:true});window.addEventListener('load',pinos);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(es[0].isIntersecting){if(!qp)segue();}else{cancelAnimationFrame(qp);qp=0;pinos();}},{rootMargin:'160px 0px'}).observe(mapa);
  else segue();
}
var cen=$('#cen');if(cen)abas(cen)(0,false);

/* o ano de 2026: cada parada mostra seu detalhe */
var evs=$$('.ev'),ad=$('#ano-d');
function parada(b){evs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
  if(!ad)return;$('.tg',ad).textContent=b.getAttribute('data-t');$('strong',ad).textContent=b.getAttribute('data-c');$('span:last-child',ad).textContent=b.getAttribute('data-d');}
evs.forEach(function(b){b.addEventListener('click',function(){parada(b);});});

/* cartão de embarque: vira para mostrar a jornada */
var bp=$('#bp'),bpb=$('#bp-bt');
function vira(){var on=bp.classList.toggle('v');bpb.setAttribute('aria-pressed',on?'true':'false');bpb.firstChild.nodeValue=on?'Ver a frente do cartão ':'Virar o cartão e ver a jornada ';$('.bp-f',bp).setAttribute('aria-hidden',on?'true':'false');$('.bp-b',bp).setAttribute('aria-hidden',on?'false':'true');}
if(bp&&bpb){bpb.addEventListener('click',vira);bp.addEventListener('click',vira);}

/* looks: carrossel nativo, com botões e setas */
var car=$('#looks');
if(car){var passo=function(s){var c=$('.look',car),w=c?c.getBoundingClientRect().width+18:320;car.scrollBy({left:s*w,behavior:still?'auto':'smooth'});};
  $('#look-a').addEventListener('click',function(){passo(-1);});$('#look-p').addEventListener('click',function(){passo(1);});
  car.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();passo(1);}if(e.key==='ArrowLeft'){e.preventDefault();passo(-1);}});}

/* copiar o e-mail (o link de e-mail pode não abrir em todo leitor) */
var cp=$('#copia');
if(cp)cp.addEventListener('click',function(){var t=cp.getAttribute('data-e'),ok=function(){cp.textContent='E-mail copiado';setTimeout(function(){cp.textContent='Copiar e-mail';},2200);},
  nao=function(){cp.textContent='Selecione e copie: '+t;};
  try{navigator.clipboard.writeText(t).then(ok,nao);}catch(e){nao();}});
})();
