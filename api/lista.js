// Lista de prioridade do Lote Zero 2027 · envia a conversao para o RD Station.
// A chave fica no Vercel (Settings > Environment Variables), fora do codigo publico:
//   RD_API_KEY_CONVERSAO = chave gerada em RD Station > Integracoes > Chaves de API
// Se ela nao existir, tenta a RD_STATION_API_KEY que ja esta no projeto.
// As tags sao montadas aqui, a partir de estado, edicao e formacao: o navegador nao escolhe tag.
const ORIGENS = ['https://www.nutricaobrasil.com.br', 'https://nutricaobrasil.com.br', 'https://bio.nutricaobrasil.com.br'];
const IDENTS = { 'lz27-lista-prioridade': 'lz27_lista_prioridade', 'lz27-proximo-lote': 'lz27_proximo_lote' };
const TAG_ESTADO = { RJ: 'lz27_estreia_rj', PR: 'lz27_estreia_pr', SC: 'lz27_estado_sc', MG: 'lz27_estado_mg', PA: 'lz27_estado_pa', RS: 'lz27_estado_rs', GO: 'lz27_estado_go', DF: 'lz27_df_entorno' };
const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
const EDICOES = { bc: 'Balneário Camboriú', rj: 'Rio de Janeiro', bh: 'Belo Horizonte', cwb: 'Curitiba', bsb: 'Brasília', bel: 'Belém', poa: 'Porto Alegre', gyn: 'Goiânia', indefinida: 'Ainda não sei' };
const FORMACOES = ['Nutricionista', 'Médica(o)', 'Profissional de Educação Física', 'Outra área da saúde', 'Estudante de Nutrição', 'Estudante de outra área da saúde'];
const txt = (v, n) => String(v || '').trim().slice(0, n);

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ORIGENS.includes(origin) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  let b;
  try { b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); } catch (e) { return res.status(400).json({ error: 'JSON invalido' }); }
  const p = b.payload || {};

  const email = txt(p.email, 160).toLowerCase();
  const ident = IDENTS[p.conversion_identifier] ? p.conversion_identifier : 'lz27-lista-prioridade';
  const uf = txt(p.state, 2).toUpperCase();
  const edicao = EDICOES[b.edicao] ? b.edicao : '';
  const formacao = FORMACOES.includes(p.cf_lz27_formacao) ? p.cf_lz27_formacao : '';
  let cel = String(p.mobile_phone || '').replace(/\D/g, '');
  if (cel.startsWith('55') && cel.length >= 12) cel = cel.slice(2);

  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return res.status(400).json({ error: 'E-mail invalido' });
  if (txt(p.name, 120).length < 3) return res.status(400).json({ error: 'Nome invalido' });
  if (cel.length < 10 || cel.length > 11) return res.status(400).json({ error: 'WhatsApp invalido' });
  if (!UFS.includes(uf) || !edicao || !formacao) return res.status(400).json({ error: 'Estado, formacao e edicao sao obrigatorios' });
  const consent = Array.isArray(p.legal_bases) && p.legal_bases.some((l) => l && l.category === 'communications' && l.status === 'granted');
  if (!consent) return res.status(400).json({ error: 'Consentimento obrigatorio' });

  const apiKey = process.env.RD_API_KEY_CONVERSAO || process.env.RD_STATION_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Chave do RD ausente no Vercel' });

  const tags = [IDENTS[ident], TAG_ESTADO[uf] || 'lz27_nacional', 'lz27_uf_' + uf.toLowerCase(), 'lz27_ed_' + edicao];
  if (/^Estudante/.test(formacao)) tags.push('lz27_perfil_estudante');

  const payload = {
    conversion_identifier: ident,
    email,
    name: txt(p.name, 120),
    mobile_phone: '+55' + cel,
    state: uf,
    country: 'Brasil',
    tags,
    cf_lz27_edicao: EDICOES[edicao],
    cf_lz27_formacao: formacao,
    traffic_source: txt(p.traffic_source, 80) || txt(b.origem, 40) || undefined,
    traffic_medium: txt(p.traffic_medium, 80) || undefined,
    traffic_campaign: txt(p.traffic_campaign, 80) || undefined,
    traffic_value: txt(p.traffic_value, 80) || undefined,
    legal_bases: [{ category: 'communications', type: 'consent', status: 'granted' }],
    available_for_mailing: true,
  };
  const tid = txt(p.client_tracking_id, 80);
  if (/^[\w-]{8,}$/.test(tid)) payload.client_tracking_id = tid;

  try {
    const r = await fetch('https://api.rd.services/platform/conversions?api_key=' + encodeURIComponent(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ event_type: 'CONVERSION', event_family: 'CDP', payload }),
    });
    if (!r.ok) {
      console.error('[lista] RD', r.status, (await r.text()).slice(0, 400));
      return res.status(502).json({ error: 'RD recusou', status: r.status });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[lista]', e.message);
    return res.status(500).json({ error: 'Falha ao enviar' });
  }
}
