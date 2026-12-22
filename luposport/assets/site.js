/* O Par · proposta online. Mesma estrutura de animação do site oficial 2027:
   vídeo das Linhas de Vida ao fundo (com reserva em canvas), entradas ao rolar e contadores.
   Aqui entram também o 3D que segue o cursor, os pontos da loja, as abas dos modelos e o carrossel dos looks. */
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
  v.src='/assets/lz27/linhas-'+(mob?'m':'d')+'.mp4';
  var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;reserva();});
  d.addEventListener('visibilitychange',function(){if(cvOn)return;if(d.hidden)v.pause();else{var r=v.play();if(r&&r.catch)r.catch(function(){});}});
}
if(bg&&v)setTimeout(video,350);

/* navegação, progresso da leitura e a moldura da loja, que se endireita com a rolagem */
var nav=$('#nav'),cines=$$('[data-cine]'),tk=false;
function rola(){tk=false;
  var y=window.pageYOffset||0,ih=window.innerHeight,T=H.scrollHeight-ih;
  nav.classList.toggle('s',y>24);nav.style.setProperty('--sp',T>0?Math.min(1,y/T).toFixed(4):0);
  if(still)return;
  var rs=cines.map(function(c){return c.getBoundingClientRect();});
  cines.forEach(function(c,i){var p=Math.max(0,Math.min(1,(ih-rs[i].top)/(ih*.75)));c.style.setProperty('--p',p.toFixed(3));});
}
function pede(){if(!tk){tk=true;requestAnimationFrame(rola);}}
window.addEventListener('scroll',pede,{passive:true});
window.addEventListener('resize',pede,{passive:true});
window.addEventListener('load',function(){requestAnimationFrame(function(){setTimeout(rola,0);});});

/* entradas ao rolar e contadores (contador só em dt) */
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
function inclina(el){var max=+el.getAttribute('data-tilt')||7,raf=0,rx=0,ry=0;
  function poe(){raf=0;el.style.setProperty('--rx',rx.toFixed(2)+'deg');el.style.setProperty('--ry',ry.toFixed(2)+'deg');}
  el.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    ry=px*max*2;rx=-py*max*2;if(!raf)raf=requestAnimationFrame(poe);});
  el.addEventListener('pointerleave',function(){rx=0;ry=0;if(!raf)raf=requestAnimationFrame(poe);});}
if(fine&&!still)$$('[data-tilt]').forEach(inclina);

/* animações contínuas só rodam com a peça na tela: poupa processador e bateria */
var vivos=$$('[data-tilt],.mq,.cine,.planta');
if('IntersectionObserver' in window){var ia=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vis',e.isIntersecting);});},{rootMargin:'60px 0px'});vivos.forEach(function(e){ia.observe(e);});}
else vivos.forEach(function(e){e.classList.add('vis');});

/* abas com setas do teclado. Vários grupos de botões podem comandar os mesmos painéis (pontos na imagem e lista embaixo) */
function abas(grupos,aoTrocar){var listas=grupos.map(function(g){return $$('[role=tab]',g);}),n=listas[0].length;
  function vai(i,foco){listas.forEach(function(bs,gi){bs.forEach(function(b,k){var on=k===i;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=(on&&gi===0)?0:-1;
      if(gi===0){var p=d.getElementById(b.getAttribute('aria-controls'));if(p)p.hidden=!on;}});});
    if(foco)listas[foco-1][i].focus();if(aoTrocar)aoTrocar(i);}
  listas.forEach(function(bs,gi){bs.forEach(function(b,i){
    b.addEventListener('click',function(){grupos[0].setAttribute('data-usou','1');vai(i,0);});
    b.addEventListener('keydown',function(e){var k=e.key;if(k!=='ArrowRight'&&k!=='ArrowLeft')return;e.preventDefault();grupos[0].setAttribute('data-usou','1');vai((i+(k==='ArrowRight'?1:n-1))%n,gi+1);});});});
  return vai;}

/* loja: os pontos da imagem e a lista embaixo mostram a mesma área; troca sozinha até a pessoa tocar */
var lj=$('#hs-l'),ljp=$('#hs-pins'),ljc=$('#loja-cine');
if(lj&&ljp){
  var atual=0,auto=0,total=$$('[role=tab]',lj).length;
  var mostra=abas([lj,ljp],function(i){atual=i;var b=$$('[role=tab]',lj)[i];if(b&&lj.scrollWidth>lj.clientWidth){var alvo=b.offsetLeft-(lj.clientWidth-b.offsetWidth)/2;if(lj.scrollTo)lj.scrollTo({left:alvo,behavior:still?'auto':'smooth'});else lj.scrollLeft=alvo;}});
  mostra(0,0);
  if('IntersectionObserver' in window&&ljc)new IntersectionObserver(function(es){var on=es[0].isIntersecting;clearInterval(auto);auto=0;
    if(on&&!still)auto=setInterval(function(){if(lj.getAttribute('data-usou'))return clearInterval(auto);mostra((atual+1)%total,0);},3400);
  },{threshold:.35}).observe(ljc);
}
/* modelos: completo e essencial */
var md=$('#mod-t');if(md)abas([md])(0,0);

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
