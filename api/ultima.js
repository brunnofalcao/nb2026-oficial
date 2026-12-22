// /ultima/:ed  ->  checkout direto do Lote Zero, so para quem tentou comprar e nao concluiu.
// Usado no botao do WhatsApp "lz27_ultima_chance_checkout" (22/12/2026).
// Vale ate 22/12/2026 23h59 (Brasilia). Depois disso, leva para a home (lista de espera).

const PRAZO = Date.parse('2026-12-23T02:59:59Z'); // 22/12/2026 23:59:59 -03:00

const CHECKOUT = {
  'bc': 'https://pay.hotmart.com/N108873223U?off=8vy975e7&checkoutMode=10',
  'rj': 'https://pay.hotmart.com/U108873328G?off=vzl8r1vl&checkoutMode=10',
  'bh': 'https://pay.hotmart.com/I108873445S?off=hucpqk1c&checkoutMode=10',
  'cwb': 'https://pay.hotmart.com/X108873523I?off=sxpzx27i&checkoutMode=10',
  'bel': 'https://pay.hotmart.com/A108873588A?off=jdkkfctx&checkoutMode=10',
  'gyn': 'https://pay.hotmart.com/C108873761P?off=tspz87od&checkoutMode=10',
  'poa': 'https://pay.hotmart.com/I108873667Q?off=cdgmbemj&checkoutMode=10',
  'bsb-plenaria': 'https://pay.hotmart.com/K108872953K?off=e6zf3uhz&checkoutMode=10',
  'bsb-esportiva': 'https://pay.hotmart.com/P108873835B?off=5lnu9k23&checkoutMode=10',
  'bsb-universitario': 'https://pay.hotmart.com/Y108873900Q?off=i4f1d2ra&checkoutMode=10',
};

export default function handler(req, res) {
  const ed = String((req.query && req.query.e) || '').toLowerCase().trim();
  const canal = String((req.query && req.query.c) || 'wpp').replace(/[^a-z0-9_]/gi, '').slice(0, 20) || 'wpp';
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  const base = CHECKOUT[ed];
  if (!base || Date.now() > PRAZO) {
    res.statusCode = 302;
    res.setHeader('Location', 'https://www.nutricaobrasil.com.br/');
    return res.end();
  }
  res.statusCode = 302;
  res.setHeader('Location', base + '&sck=' + canal + '_lz_ultimachance');
  return res.end();
}
