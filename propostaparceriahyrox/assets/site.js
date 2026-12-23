/* HYROX × Nutrição Brasil 2027 · proposta online */
(function(){
'use strict';
var d=document;
function $(s,c){return (c||d).querySelector(s);}
function $$(s,c){return [].slice.call((c||d).querySelectorAll(s));}
var still=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);

/* fundo: vídeo das Linhas de Vida do site oficial */
var v=$('#bgv');
function video(){
  if(still||!v||!v.canPlayType||!v.canPlayType('video/mp4'))return;
  if(navigator.connection&&navigator.connection.saveData)return;
  var mob=window.matchMedia('(max-aspect-ratio:4/5)').matches;
  v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');
  v.addEventListener('playing',function(){v.classList.add('on');},{once:true});
  v.src='/assets/lz27/linhas-'+(mob?'m':'d')+'.mp4';
  var p=v.play();if(p&&p.catch)p.catch(function(){});
  d.addEventListener('visibilitychange',function(){if(d.hidden)v.pause();else{var r=v.play();if(r&&r.catch)r.catch(function(){});}});
}
setTimeout(video,400);

/* progresso da leitura e linhas do tempo que se preenchem */
var nav=$('#nav'),tls=$$('[data-tl]'),tk=false;
function rola(){
  tk=false;
  var H=d.documentElement,max=H.scrollHeight-window.innerHeight,y=window.pageYOffset||0;
  nav.style.setProperty('--pg',max>0?Math.min(1,y/max).toFixed(4):0);
  var vh=window.innerHeight;
  tls.forEach(function(t){var r=t.getBoundingClientRect();var f=(vh*.72-r.top)/Math.max(1,r.height);t.style.setProperty('--f',Math.max(0,Math.min(1,f)).toFixed(3));});
}
window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(rola);}},{passive:true});
window.addEventListener('resize',rola,{passive:true});
rola();

/* contadores */
function fmt(n){return n.toLocaleString('pt-BR');}
function conta(el){
  if(el.__c)return;el.__c=1;
  var alvo=parseInt(el.getAttribute('data-n'),10),suf=el.getAttribute('data-s')||'',plain=el.hasAttribute('data-plain');
  if(still||!alvo){el.textContent=(plain?String(alvo):fmt(alvo))+suf;return;}
  var t0=0,dur=1300;
  function passo(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur);k=1-Math.pow(1-k,3);var val=Math.round(alvo*k);el.textContent=(plain?String(val):fmt(val))+suf;if(k<1)requestAnimationFrame(passo);}
  requestAnimationFrame(passo);
}

/* entradas ao rolar */
var rs=$$('.r');
function entra(el){el.classList.add('in');$$('[data-n]',el).forEach(conta);if(el.hasAttribute&&el.hasAttribute('data-n'))conta(el);}
if('IntersectionObserver' in window&&!still){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){entra(e.target);io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  rs.forEach(function(el){io.observe(el);});
}else rs.forEach(entra);

/* mapa da arena: pontos sobre a imagem */
var mapa=$('#mapa');
if(mapa){
  var pts=$$('.pt',mapa),arts=$$('.mapa-p article',mapa),cont=$('#mapa-c'),atual=0,auto=null,tocou=false;
  var vai=function(i){atual=(i+pts.length)%pts.length;pts.forEach(function(p){var on=+p.getAttribute('data-i')===atual;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on?'true':'false');});arts.forEach(function(a,k){a.classList.toggle('on',k===atual);});if(cont)cont.textContent=atual+1;};
  var para=function(){tocou=true;if(auto){clearInterval(auto);auto=null;}};
  pts.forEach(function(p){p.addEventListener('click',function(){para();vai(+p.getAttribute('data-i'));});});
  $$('.mapa-n button',mapa).forEach(function(b){b.addEventListener('click',function(){para();vai(atual+(+b.getAttribute('data-d')));});});
  if(!still&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){var on=es[0].isIntersecting;if(on&&!tocou&&!auto)auto=setInterval(function(){vai(atual+1);},3200);else if(!on&&auto){clearInterval(auto);auto=null;}},{threshold:.35}).observe(mapa);
  }
}

/* copiar o e-mail */
var cp=$('#copiar');
if(cp)cp.addEventListener('click',function(){
  var t=cp.getAttribute('data-t'),orig=cp.textContent;
  var ok=function(){cp.textContent='E-mail copiado';setTimeout(function(){cp.textContent=orig;},2200);};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,function(){window.location.href='mailto:'+t;});
  else window.location.href='mailto:'+t;
});
})();
