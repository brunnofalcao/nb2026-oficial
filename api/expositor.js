// Seja expositor 2027 · envia o lead de marca para o RD Station (conversão nb27-seja-expositor).
// Mesmo token público e mesmo formato da /api/lista. As tags são montadas aqui: o navegador não escolhe tag.
const ORIGENS = ['https://www.nutricaobrasil.com.br', 'https://nutricaobrasil.com.br'];
const IDENT = 'nb27-seja-expositor';
const SEGMENTOS = {
  'Suplementos e nutracêuticos': 'suplementos',
  'Alimentos e bebidas': 'alimentos',
  'Indústria farmacêutica e farmácia de manipulação': 'farma',
  'Tecnologia e serviços em saúde': 'tecnologia',
  'Equipamentos, esporte e wearables': 'esporte',
  'Educação e editoras': 'educacao',
  'Outro segmento': 'outro',
};
const INTERESSES = {
  'Congresso Nacional em Brasília': 'brasilia',
  'Imersões nas capitais': 'imersoes',
  'NB Run': 'nbrun',
  'Mais de um formato': 'combinado',
};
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
  const nome = txt(p.name, 120);
  const empresa = txt(p.company_name, 120);
  const cargo = txt(p.job_title, 80);
  const seg = SEGMENTOS[p.segmento] ? p.segmento : '';
  const intr = INTERESSES[p.interesse] ? p.interesse : '';
  let cel = String(p.mobile_phone || '').replace(/\D/g, '');
  if (cel.startsWith('55') && cel.length >= 12) cel = cel.slice(2);

  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return res.status(400).json({ error: 'E-mail invalido' });
  if (nome.length < 3) return res.status(400).json({ error: 'Nome invalido' });
  if (empresa.length < 2) return res.status(400).json({ error: 'Empresa obrigatoria' });
  if (cel.length < 10 || cel.length > 11) return res.status(400).json({ error: 'WhatsApp invalido' });
  if (!seg || !intr) return res.status(400).json({ error: 'Segmento e interesse sao obrigatorios' });
  const consent = Array.isArray(p.legal_bases) && p.legal_bases.some((l) => l && l.category === 'communications' && l.status === 'granted');
  if (!consent) return res.status(400).json({ error: 'Consentimento obrigatorio' });

  const apiKey = process.env.RD_API_KEY_CONVERSAO || '0d0a7a2c54867e2123724757fbd2280d';
  const payload = {
    conversion_identifier: IDENT,
    email,
    name: nome,
    company_name: empresa,
    job_title: cargo || undefined,
    mobile_phone: '+55' + cel,
    country: 'Brasil',
    tags: ['nb27_expositor', 'nb27_exp_seg_' + SEGMENTOS[seg], 'nb27_exp_int_' + INTERESSES[intr]],
    traffic_source: txt(p.traffic_source, 80) || 'site-expositores',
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
      console.error('[expositor] RD', r.status, (await r.text()).slice(0, 400));
      return res.status(502).json({ error: 'RD recusou', status: r.status });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[expositor]', e.message);
    return res.status(500).json({ error: 'Falha ao enviar' });
  }
}
