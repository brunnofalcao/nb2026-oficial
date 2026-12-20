// Nutrição Brasil 2027 · site de apresentação da proposta comercial
// Os dados vêm de data.js (mesma fonte do deck). Este arquivo monta as listas e cuida do movimento.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const add = (id, html) => { const n = $(id); if (n) n.insertAdjacentHTML('beforeend', html); };
  document.body.classList.remove('nojs'); document.documentElement.classList.add('js');

  /* ---------- listas ---------- */
  add('#im26', IMERSOES26.map(i => `<div class="im26"><span>${i.cidade}</span><div><i style="--w:${i.w}"></i></div><b>${i.n}</b></div>`).join(''));

  const BARS = [
    ['Formação', 'var(--aqua)', [['Nutrição', 75.2], ['Educação Física', 11.1], ['Medicina', 7.6], ['Outras áreas', 6.1]], 'Especialidades mais citadas: clínica, esportiva, funcional e integrativa, saúde da mulher, emagrecimento.'],
    ['Idade', 'var(--amber)', [['18 a 24 anos', 6.5], ['25 a 34 anos', 31.7], ['35 a 44 anos', 37.1], ['45 a 54 anos', 18.7], ['55 anos ou mais', 6]], '35 a 44 anos é o auge da carreira clínica: maior volume de pacientes.'],
    ['Origem', 'var(--mag)', [['Distrito Federal', 21.9], ['São Paulo', 18.6], ['Minas Gerais', 10.8], ['Goiás', 10], ['Rio Grande do Sul', 8.2], ['Rio de Janeiro', 5.5]], 'Sudeste 36% · Centro-Oeste 34% · Sul 14% · Nordeste 11% · Norte 5%. Em 2026, inscritos de 25 estados e do DF.'],
  ];
  add('#bars', BARS.map(([t, c, rows, nota]) => { const mx = Math.max(...rows.map(r => r[1]));
    return `<div><h4>${t}</h4>${rows.map(([n, v]) => `<div class="br" style="--c:${c}"><p>${n}<b>${String(v).replace('.', ',')}%</b></p><div><i style="--w:${(v / mx * 100).toFixed(1)}%"></i></div></div>`).join('')}<p class="note" style="margin-top:6px">${nota}</p></div>`; }).join(''));

  add('#mapa', DENS.map(d => `<span style="left:${d.x};top:${d.y}">${d.uf}<b>${d.n}</b></span>`).join(''));

  const MARCAS = ['nestle', 'rousselot', 'prana', 'gatorade', 'coca-cola', 'powerade', 'monster', 'nutrify', 'equaliv', 'puravida', 'tia-sonia', 'bold', 'caffeine-army', 'american-pistachios', 'verde-campo', 'liquidz', 'belive', 'mais-mu', 'nude', 'mamba', 'pacco', 'webdiet', 'royal-prestige', 'vitamedic', 'pharmaceutica', 'fontivia', 'cioccolateria', 'crystal', 'pilbox', 'nutrola', 'sebrae', 'crn-1', 'haoma', 'personale', 'essencial', 'atomy', 'bio-chas', 'evora', 'pholias', 'quality', 'bioexata', 'momma', 'gelattos', 'frutos-de-goias', 'vivenda'];
  const nome = s => s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const lg = arr => arr.map(m => `<div class="lg"><img loading="lazy" src="/marcas-2027/assets/m/${m}.png" alt="${nome(m)}"></div>`).join('');
  const half = Math.ceil(MARCAS.length / 2);
  add('#mq1', lg(MARCAS.slice(0, half)).repeat(2)); add('#mq2', lg(MARCAS.slice(half)).repeat(2));

  const CALX = [[4, 10], [4, 17], [5, 15], [6, 19], [8, 27], [9, 18], [11, 6], [11, 20]];
  add('#cal', CAL.map((c, i) => { const hi = !c.imersao; const lo = [1, 3, 5, 7].includes(i);
    return `<div class="ev ${lo ? 'lo' : ''} ${hi ? 'hi' : ''}" style="left:${c.x};--c:${hi ? 'var(--gold)' : 'var(--green)'}"><i></i><b>${c.data}</b><span>${c.cidade}</span><small>${c.sub}</small></div>`; }).join(''));
  add('#formatos', FORMATOS.map(f => `<div class="card fm"><b>${f.n}</b><span>${f.t}</span></div>`).join(''));

  add('#mercado', MERCADO.map((m, i) => `<article class="card mk rv" style="--d:${i % 3 * 80}ms"><div style="display:flex;flex-direction:column;gap:12px"><p class="kicker" style="color:var(--aqua)">${m.tema}</p><span class="num">${m.num}</span><p>${m.txt}</p></div><footer><span>${m.fonte}</span><b style="color:${m.seloCor};background:${m.seloBg};border:1px solid ${m.seloBorda}">${m.selo}</b></footer></article>`).join(''));
  add('#matriz', MATRIZ.map(r => `<div class="mz"><b style="--c:${r.cor}"><i></i>${r.tema}</b><span>${r.pergunta}</span><span>${r.cat}</span><span>${r.cota}</span></div>`).join(''));

  add('#dias', DIAS.map((d, i) => `<article class="card dia rv" style="--d:${i * 80}ms"><p class="kicker">${d.dia}</p><span class="hr">${d.hora}</span><h3>${d.titulo}</h3><p>${d.txt}</p></article>`).join(''));
  const foto = o => (o.bg.match(/assets\/([a-z0-9_]+)\.jpg/) || [])[1] || '';
  const SMALL = matchMedia('(max-width: 760px)').matches;
  const src = n => '/marcas-2027/assets/' + (SMALL ? 's/' : '') + n + '.jpg';
  add('#publicos', PUBLICOS.map((p, i) => `<article class="card pub rv" style="--d:${i * 80}ms"><div style="overflow:hidden"><div class="im" data-bg="${foto(p)}"></div></div><div class="tx"><h3>${p.nome}</h3><p class="q">${p.quem}</p><p>${p.valor}</p><p class="ct">Cota: ${p.cota}</p></div></article>`).join(''));
  add('#hall', HALL.map(h => `<div class="hl"><b>${h.ano}</b><ul>${[h.n1, h.n2, h.n3, h.n4, h.n5].filter(Boolean).map(n => `<li>${n}</li>`).join('')}</ul></div>`).join(''));
  add('#leads', LEADS.map(l => `<div class="ld"><span>${l.marca}</span><div><i style="--w:${l.w}"></i></div><b>${l.n}</b></div>`).join(''));
  add('#cases1', CASES1.map((c, i) => `<article class="card case rv" style="--d:${i * 80}ms"><div class="im" data-bg="${foto(c)}"></div><div class="tx"><h3>${c.marca}</h3><p><b style="color:var(--ink)">O que fez.</b> ${c.fez}</p><p class="dv"><small>O QUE DEVOLVEU</small>${c.devolveu}</p></div></article>`).join(''));
  add('#cases2', CASES2.map((c, i) => `<article class="card case rv" style="--d:${i * 80}ms"><div class="im" data-bg="${foto(c)}"></div><div class="tx"><h3>${c.marca}</h3><p>${c.txt}</p>${c.circuito ? '<p style="margin-top:auto;padding-top:14px;border-top:1px solid var(--line);font:700 13px/1 var(--body);color:var(--text)"><span style="letter-spacing:4px;color:#8b5fbf">■■■■■■</span> &nbsp;6 de 6 · 2026</p>' : ''}</div></article>`).join(''));

  /* ---------- simulador de estande ---------- */
  const EST = [
    ['4 m²', '2 x 2 m · básica', 'estande_modelo_4m2', [8602, 9108, 9614, 10120], 0],
    ['9 m²', '3 x 3 m', 'estande_modelo_9m2', [19354.5, 20493, 21631.5, 22770], 0],
    ['12 m²', '4 x 3 m', 'estande_modelo_12m2', [25806, 27324, 28842, 30360], 0],
    ['24 m²', '6 x 4 m · especial', 'estande_modelo_especial', [51612, 54648, 57684, 60720], 1],
    ['36 m²', '6 x 6 m · especial', 'estande_modelo_especial', [77418, 81972, 86526, 91080], 1],
  ];
  const FASES = [['Fase 1 · vigente', 1, 'até fevereiro de 2027 · 10% de desconto · em até 4 vezes'], ['Fase 2', 2, 'março a maio de 2027 · 5% de desconto · em até 3 vezes'], ['Preço oficial', 3, 'junho a agosto de 2027 · em até 2 vezes']];
  const INC = [['Carpete grafite', 'Lona tensionada 2,50 m', 'Sanca com plafons', 'Balcão MDF + adesivo', '4 banquetas + bistrô', '2 tomadas'], ['Projeto personalizado', 'Estrutura sob medida', 'Montagem especial', 'Consultar especificações']];
  let st = { t: 1, f: 0 };
  try { const sv = JSON.parse(localStorage.getItem('nb27-estande') || 'null'); if (sv && EST[sv.t] && FASES[sv.f]) st = sv; } catch (e) {}
  const segT = $('#segT'), segF = $('#segF');
  if (segT) {
    segT.innerHTML = EST.map((e, i) => `<button type="button" data-i="${i}">${e[0]}</button>`).join('');
    segF.innerHTML = FASES.map((f, i) => `<button type="button" data-i="${i}">${f[0]}</button>`).join('');
    const draw = () => {
      const e = EST[st.t], f = FASES[st.f];
      $$('button', segT).forEach((b, i) => b.setAttribute('aria-pressed', i === st.t));
      $$('button', segF).forEach((b, i) => b.setAttribute('aria-pressed', i === st.f));
      $('#cfgPreco').textContent = brl(e[3][f[1]]);
      $('#cfgSub').textContent = e[1] + ' · ' + f[2];
      $('#cfgZero').textContent = 'Fase zero (renovação, encerrada em 31/out/2026): ' + brl(e[3][0]);
      $('#cfgInc').innerHTML = INC[e[4]].map(x => `<li>${x}</li>`).join('');
      const img = $('#cfgImg'); if (!img.src.endsWith(e[2] + '.jpg')) { img.style.opacity = 0; setTimeout(() => { img.src = src(e[2]); img.onload = () => img.style.opacity = 1; }, 160); }
      $('#cfgTag').textContent = 'Modelo ilustrativo · ' + e[0];
      try { localStorage.setItem('nb27-estande', JSON.stringify(st)); } catch (e2) {}
    };
    $('#cfgImg').style.transition = 'opacity .3s';
    segT.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { st.t = +b.dataset.i; draw(); } });
    segF.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { st.f = +b.dataset.i; draw(); } });
    draw();
  }
  add('#tbEst tbody', ESTANDES.map(e => `<tr><td>${e.t}</td><td class="z">${e.f0}</td><td class="v">${e.f1}</td><td>${e.f2}</td><td>${e.of}</td></tr>`).join(''));

  add('#palco', PALCO.map(p => `<div class="row3"><b>${p.nome}</b><span>${p.onde}</span><span class="num">${p.valor}</span></div>`).join(''));
  add('#ativ', ATIV.map((a, i) => `<article class="card atv rv" style="--d:${i % 5 * 50}ms"><div>${a.m26 ? '<span class="m26">MODELO 2026</span>' : ''}<small>${a.qtd}</small><h3 style="margin-top:10px">${a.nome}</h3></div><div><small>valor a partir de</small><br><span class="num">${a.valor}</span></div></article>`).join(''));
  add('#run', RUN.map(r => `<div class="row3"><b>${r.nome}</b><span>${r.qtd}</span><span class="num">${r.valor}</span></div>`).join(''));
  add('#cidchips', CAL.filter(c => c.imersao).map(c => `<span class="chip" style="--c:var(--green)"><b style="color:var(--green)">${c.data}</b>${c.cidade}</span>`).join(''));
  add('#pracas', CID.map(c => `<div class="pc"><b>${c.n}<small>${c.d}</small></b><span>${c.crn}</span><span class="num">${c.num}<small>${c.fonte}</small></span><span>${c.leitura}</span></div>`).join(''));
  add('#imersoesT', IMERSOES.map(r => `<div class="row3"><b>${r.nome}<small>${r.qtd}</small></b><span>${r.inc}</span><span class="num">${r.valor}</span></div>`).join(''));
  add('#bag', `<div class="card bagc" style="border-color:#8b5fbf"><span class="num">01</span><div><b>Naming da BAG</b><small>1</small></div></div>` + BAG.map(b => `<div class="card bagc"><span class="num">${b.n}</span><div><b>${b.t}</b><small>${b.q}</small></div></div>`).join(''));
  add('#bag', '');
  add('#jornada', JORNADA.map(j => `<div class="jr"><i>${j.n}</i><div><b>${j.t}</b><p>${j.d}</p></div></div>`).join(''));
  add('#naming', NAMING_ATIVOS.map(n => `<p><small>${n.n}</small>${n.t}</p>`).join(''));
  add('#planos', PLANOS.map((p, i) => `<article class="card pl3 rv" style="--d:${i * 90}ms;${i === 2 ? 'background:linear-gradient(160deg,#2c1a52,#1f1238);border-color:#6f4d89' : ''}"><p class="kicker" style="color:var(--aqua)">${p.rotulo}</p><h3>${p.anos}</h3><span class="num">${p.preco}</span><p style="margin:0;font-weight:700;color:var(--ink)">${p.porAno}</p><p style="margin:0;padding-top:14px;border-top:1px solid var(--line);font-size:15px">${p.nota}</p><p class="note" style="margin-top:auto">${p.rodape}</p></article>`).join(''));
  const ALVO = ['#estandes', '#nbrun', '#imersoes', '#imersoes', '#imersoes', '#programa'];
  add('#portas', PORTAS.map((p, i) => `<a class="door" href="${ALVO[i]}"><i>${p.n}</i><b>${p.nome}</b><span>${p.desc}</span><span class="num">${p.faixa}</span><em aria-hidden="true">↗</em></a>`).join(''));

  /* ---------- fotos só quando chegam perto da tela ---------- */
  const paint = n => { if (n.dataset.img) { const b = $('.bg', n); if (b) b.style.backgroundImage = `url('${src(n.dataset.img)}')`; delete n.dataset.img; }
    if (n.dataset.bg) { n.style.backgroundImage = `url('${src(n.dataset.bg)}')`; delete n.dataset.bg; } };
  const lazy = $$('[data-bg],[data-img]');
  if ('IntersectionObserver' in window) { const lio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { paint(e.target); lio.unobserve(e.target); } }), { rootMargin: '900px 400px' }); lazy.forEach(n => lio.observe(n)); }
  else lazy.forEach(paint);
  if (SMALL) { const ci = $('#cfgImg'); if (ci) ci.src = src('estande_modelo_9m2'); $$('.sw, #tl').forEach(n => n.insertAdjacentHTML('beforebegin', '<p class="hint" aria-hidden="true">Deslize</p>')); }

  /* ---------- menu de celular ---------- */
  const mBtn = $('#mMenu'), sheet = $('#sheet'), mLbl = $('#mLbl');
  const NOMES = [['inicio', 'Início'], ['historia', '01 · História'], ['projeto', '02 · Projeto 2027'], ['brasilia', '03 · Brasília'], ['nbrun', '04 · NB Run'], ['imersoes', '05 · Imersões'], ['programa', '06 · Programa'], ['resumo', 'Resumo'], ['contato', 'Contato']].map(([id, t]) => [$('#' + id), t]);
  const fecha = () => { sheet.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); };
  if (mBtn) { mBtn.addEventListener('click', () => { const ab = sheet.hidden; sheet.hidden = !ab; mBtn.setAttribute('aria-expanded', String(ab)); });
    sheet.addEventListener('click', e => { if (e.target.closest('a')) fecha(); }); addEventListener('keydown', e => { if (e.key === 'Escape') fecha(); }); }

  /* ---------- movimento ---------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => n.toLocaleString('pt-BR');
  const count = (n) => { const to = +n.dataset.count, suf = n.dataset.suf || '', pre = n.dataset.pre || ''; if (calm) return; const t0 = performance.now(), dur = 1300;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); n.textContent = pre + fmt(Math.round(to * e)) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const io = new IntersectionObserver((es) => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('in'); $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(n => { if (!n.dataset.done) { n.dataset.done = 1; count(n); } }); io.unobserve(e.target); }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .stat, .big, .tri, .ring, [data-count]').forEach(n => io.observe(n));
  // rede de segurança: nada fica apagado se o observador não disparar
  setTimeout(() => $$('.rv:not(.in)').forEach(n => { const r = n.getBoundingClientRect(); if (r.top < innerHeight) n.classList.add('in'); }), 1200);

  // vídeos fora da primeira tela só carregam quando chegam perto
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
  $$('video').forEach(v => vio.observe(v));

  // progresso, paralaxe das capas e parte ativa no trilho
  const prog = $('.prog'), pars = $$('[data-par]'), links = $$('.rail a'), alvo = links.map(a => $(a.getAttribute('href')));
  const steps = $$('[data-step]'), pN = $('#pN');
  let cur = 0, tick = false;
  const frame = () => { tick = false; const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
    prog.style.setProperty('--sp', H > 0 ? (y / H).toFixed(4) : 0);
    if (!calm && !SMALL) pars.forEach(s => { const r = s.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) s.style.setProperty('--p', ((innerHeight - r.top) / (innerHeight + r.height)).toFixed(3)); });
    let on = -1; alvo.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= innerHeight * 0.45) on = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === on));
    let c = 0; steps.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) c = i; }); cur = c;
    pN.textContent = (cur + 1) + ' / ' + steps.length;
    if (mLbl) { let t = NOMES[0][1]; NOMES.forEach(([n, nm]) => { if (n && n.getBoundingClientRect().top <= innerHeight * 0.5) t = nm; }); if (mLbl.textContent !== t) mLbl.textContent = t; } };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame); frame();

  // controles de quem apresenta: setas do teclado e botões
  const go = d => { const i = Math.max(0, Math.min(steps.length - 1, cur + d)); const top = steps[i].getBoundingClientRect().top + scrollY - (i === 0 ? 0 : (SMALL ? 54 : 60)); scrollTo({ top, behavior: calm ? 'auto' : 'smooth' }); };
  $('#pPrev').addEventListener('click', () => go(-1)); $('#pNext').addEventListener('click', () => go(1));
  $('#pFs').addEventListener('click', () => { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen()).catch(() => {}); });
  addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey) return; const t = e.target; if (t.closest && t.closest('#tl')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); } });
  const tl = $('#tl'); if (tl) tl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') tl.scrollBy({ left: 280, behavior: 'smooth' }); if (e.key === 'ArrowLeft') tl.scrollBy({ left: -280, behavior: 'smooth' }); });
})();
