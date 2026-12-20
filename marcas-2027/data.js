// Dados da Proposta Comercial B2B 2027 (mesma fonte do deck)
const brl = n => 'R$ ' + n.toLocaleString('pt-BR', Number.isInteger(n) ? {} : { minimumFractionDigits: 2 });
const CID = [
  { n: 'Balneário Camboriú · SC', d: 'sáb 10/abr', crn: 'CRN-10 (SC)', num: '10.809', fonte: 'Nutricionistas ativos · CRN-10 · ago/2026', leitura: 'Litoral catarinense, público de alto poder de consumo; primeira imersão do ano, abre o calendário' },
  { n: 'Rio de Janeiro · RJ', d: 'sáb 17/abr · estreia', crn: 'CRN-4 (RJ e ES)', num: '25.911', fonte: 'Nutricionistas · CFN · mar/2024', leitura: 'Segundo maior mercado do país; estreia com base carioca já consultada pela Science Play' },
  { n: 'Belo Horizonte · MG', d: 'sáb 15/mai', crn: 'CRN-9 (MG)', num: '18.565', fonte: 'Nutricionistas · CFN · mar/2024', leitura: 'Minas é a origem externa número um do congresso de Brasília, à frente de São Paulo' },
  { n: 'Curitiba · PR', d: 'sáb 19/jun · estreia', crn: 'CRN-8 (PR)', num: '11.132', fonte: 'Nutricionistas · CFN · mar/2024', leitura: 'Estreia no Museu Oscar Niemeyer (em negociação); mercado sem evento nacional de nutrição' },
  { n: 'Brasília · DF', d: 'qui a sáb 26 a 28/ago · NB Run dom 29/ago', crn: 'CRN-1 (DF, GO, MT, TO)', num: '7.063', fonte: 'Nutricionistas ativos · CRN-1 · 2025', leitura: 'Sede nacional: 54,5% dos congressistas vêm de fora do DF; inscritos das 27 UFs' },
  { n: 'Belém · PA', d: 'sáb 18/set', crn: 'CRN-7 (Norte)', num: '5.475', fonte: 'Nutricionistas registrados · CRN-7 · 1º tri/2026', leitura: 'Única praça nacional de nutrição do Norte; base 2026 com 73% de DDD 91 e 20% de DDD 94' },
  { n: 'Porto Alegre · RS', d: 'sáb 06/nov', crn: 'CRN-2 (RS)', num: '13.464', fonte: 'Nutricionistas registrados · CRN-2 · jan/2026', leitura: 'Décima terceira edição consecutiva na cidade; formato reduzido a 250 lugares por decisão de experiência' },
  { n: 'Goiânia · GO', d: 'sáb 20/nov', crn: 'CRN-1 (GO)', num: '6.517', fonte: 'Nutricionistas ativos · CRN-1 · 2025', leitura: 'Segunda praça do Centro-Oeste, fecha o calendário' },
];
const PILHA = [['Estande 36 m², montagem especial', 79200], ['Simpósio satélite de 60 min na Plenária Principal', 60000], ['Lounge VIP apresentado por', 60000], ['Boas-vindas no check-in com cupom', 40000], ['Patrocínio das 7 imersões (balcão, fala, BAG)', 154000], ['NB Run apresentada por', 90000], ['Kit oficial da NB Run', 45000], ['Estúdio de Collab, 6 publicações', 30000]].map(([nome, v]) => ({ nome, valor: brl(v), h: Math.round(v / 558200 * 100) + '%' }));
const ESTANDES = [['2x2 m · 4 m² · básica', [8602, 9108, 9614, 10120]], ['3x3 m · 9 m²', [19354.5, 20493, 21631.5, 22770]], ['4x3 m · 12 m²', [25806, 27324, 28842, 30360]], ['6x4 m · 24 m² · especial', [51612, 54648, 57684, 60720]], ['6x6 m · 36 m² · especial', [77418, 81972, 86526, 91080]]].map(([t, v]) => ({ t, f0: brl(v[0]), f1: brl(v[1]), f2: brl(v[2]), of: brl(v[3]) }));
const ATIV = [['Noite do Hall da Fama', '1', 80000, false], ['Lounge VIP apresentado por', '1', 60000, true], ['Lounge VIP por categoria', 'bebida · café · chocolate', 22000, true], ['Prescritor de amanhã · NB Universitário', '1', 50000, false], ['Boas-vindas no check-in com cupom', '1', 40000, true], ['Praça de Sampling', '2', 45000, true], ['Bag oficial do congressista · naming', '1', 40000, false], ['Credencial e cordão', '1', 35000, false], ['Coffee patrocinado', '3 · um por dia', 30000, false], ['Painel de boas-vindas', '1', 25000, false], ['Lançamento Nacional', 'até 4', 55000, false], ['Estúdio de Collab · 3 publicações', 'até 10', 15000, false], ['Produto na bag do congressista', 'até 8', 6000, false]].map(([nome, qtd, v, m26]) => ({ nome, qtd, valor: brl(v), m26 }));
const IMERSOES = [['Patrocínio da Imersão', 'até 3 · exclusivo por categoria', 'balcão, fala de 5 min no palco, produto na BAG, logo em toda a comunicação da cidade, 4 convites, menção do anfitrião', 25000], ['Exposição · balcão + convite', 'até 6', 'balcão na área de convivência e convite', 11000], ['Exposição · balcão', 'até 6', 'balcão na área de convivência', 5500], ['Produto na BAG Experience', 'até 10', 'amostra ou produto na bag de todo participante', 2500], ['Certificado da Imersão com a marca', '1', 'logo no certificado digital', 4000]].map(([nome, qtd, inc, v]) => ({ nome, qtd, inc, valor: brl(v) }));
const RUN = [['NB Run apresentada por', '1', 90000], ['Kit oficial', '1', 45000], ['Hidratação e percurso', '1', 35000], ['Pódio, medalha e arco', '1', 30000], ['Camiseta oficial · manga', '2', 20000], ['Tenda na chegada', 'até 6', 15000], ['Produto no kit do corredor', 'até 8', 5000]].map(([nome, qtd, v]) => ({ nome, qtd, valor: brl(v) }));
const PALCO = [['Simpósio satélite', 'Plenária Principal · 60 min', 60000], ['Conferência patrocinada', 'Plenária Principal · 30 min', 36000], ['Simpósio satélite', 'Nutrição Esportiva · 60 min', 40000], ['Aula patrocinada', 'NB Universitário · 30 min', 18000], ['Palco e Asfalto', 'simpósio + presença na NB Run', 65000]].map(([nome, onde, v]) => ({ nome, onde, valor: brl(v) }));
const SELO = { C: { selo: '[C] Consolidada', seloCor: '#5ab78e', seloBg: 'rgba(90,183,142,0.15)', seloBorda: 'transparent' }, E: { selo: '[E] Emergente', seloCor: '#80c0ff', seloBg: 'rgba(128,192,255,0.15)', seloBorda: 'transparent' }, EST: { selo: 'Estimativa', seloCor: '#8a7aa5', seloBg: 'transparent', seloBorda: '#8a7aa5' } };
const MERCADO = [
  ['Saúde da Mulher', '17 milhões', 'de brasileiras no climatério, de 40 a 65 anos', 'FEBRASGO / IBGE', 'C'],
  ['Saúde Mental', '546.254', 'afastamentos por transtornos mentais em 2025, alta de 15,66%, 63% em mulheres', 'Ministério da Previdência', 'C'],
  ['Músculo', '≈ 25%', 'do peso perdido em terapia incretínica é massa magra', 'Meta-análise em rede, Metabolism, 2025', 'C'],
  ['Hormonal metabólico', '10 versões', 'nacionais de semaglutida registradas até setembro de 2026; preço de partida de R$ 333 contra R$ 900 antes da patente', 'Anvisa · imprensa especializada, set/2026', 'C'],
  ['Músculo · varejo', '+89% · +124%', 'creatina e whey em volume no varejo, estimativa', 'McKinsey / Scanntech, 2025', 'EST'],
  ['Intestino', '23 vezes', 'cresceu a literatura sobre eixo intestino-cérebro e depressão no PubMed em dez anos', 'PubMed, 2015 a 2025', 'E'],
].map(([tema, num, txt, fonte, s]) => ({ tema, num, txt, fonte, ...SELO[s] }));
const MATRIZ = [
  ['Saúde da Mulher e Hormonal', '#ffb07b', 'Como conduzir climatério, metabolismo e ciclo de vida com a nutrição no centro', 'Terapias hormonais e não hormonais, nutracêuticos de climatério, diagnóstico hormonal', 'Naming Partner ou Master · Noite do Hall da Fama'],
  ['Hormonal metabólico', '#ffb07b', 'O que fazer com a massa magra de quem usa terapias incretínicas', 'Terapias incretínicas e produtos companheiros (proteína, fibras, suporte gastrointestinal)', 'Simpósio satélite + estande em área profissional'],
  ['Intestino', '#85ced1', 'Microbiota, eixo intestino-cérebro e o que já dá para prescrever', 'Probióticos, pós-bióticos, fibras, fermentados', 'Simpósio + Praça de Sampling + Circuito'],
  ['Músculo', '#ff4fa3', 'Preservar músculo em quem emagrece e em quem envelhece', 'Creatina, proteína, composição corporal (DXA, bioimpedância)', 'Palco e Asfalto + Praça de Sampling + NB Run'],
  ['Longevidade', '#f4f0fa', 'Quais marcadores acompanhar e com que frequência', 'Diagnóstico, laboratórios, wearables', '12 m² + aula NB Universitário + Circuito'],
  ['Saúde Mental', '#f4f0fa', 'Sono, ansiedade e depressão: onde a nutrição entra na conduta', 'Sono, saúde mental digital, benefícios corporativos', 'Conferência patrocinada + Circuito'],
].map(([tema, cor, pergunta, cat, cota]) => ({ tema, cor, pergunta, cat, cota }));
const pos = (mes, dia) => ((mes - 1 + (dia - 1) / 31) / 12 * 100) + '%';
const CAL = [
  [4, 10, '10/abr', 'Balneário Camboriú', 'sáb · Imersão', '#7bf5a5', 0], [4, 17, '17/abr', 'Rio de Janeiro', 'sáb · Imersão · estreia', '#7bf5a5', 1], [5, 15, '15/mai', 'Belo Horizonte', 'sáb · Imersão', '#7bf5a5', 0], [6, 19, '19/jun', 'Curitiba', 'sáb · Imersão · estreia', '#7bf5a5', 1],
  [8, 27, '26 a 28/ago', 'Brasília · Congresso Nacional', 'qui a sáb · NB Run dom 29/ago', '#ffc800', 0], [9, 18, '18/set', 'Belém', 'sáb · Imersão', '#7bf5a5', 1], [11, 6, '06/nov', 'Porto Alegre', 'sáb · Imersão', '#7bf5a5', 0], [11, 20, '20/nov', 'Goiânia', 'sáb · Imersão', '#7bf5a5', 1],
].map(([m, d, data, cidade, sub, cor, row]) => ({ x: pos(m, d), data, cidade, sub, cor, imersao: cor !== '#ffc800', dot: cor === '#ffc800' ? '28px' : '16px', mt: (row ? 176 : 0) + (cor === '#ffc800' ? -6 : 0) + 'px' }));
const DIAS = [
  ['Quinta 26', 'a partir das 17h', 'Credenciamento e expo abrem', 'O primeiro contato é com as marcas, não com o palco. À noite, Hall da Fama e Dia do Nutricionista.'],
  ['Sexta 27', '8h às 19h', 'Três plenárias simultâneas', 'Expo aberta o dia inteiro; retirada do kit da corrida dentro da expo.'],
  ['Sábado 28', '8h às 19h', 'Encerramento', 'Último dia de expo, maior circulação livre entre os estandes.'],
  ['Domingo 29', '7h', 'NB Run', 'Largada no Eixão Sul. O evento sai do prédio.'],
].map(([dia, hora, titulo, txt]) => ({ dia, hora, titulo, txt }));
const FOTOS = { 'credenciamento': 'credenciamento', 'corredor da expo': 'momma', 'plenária NB Universitário': 'plenaria_universitario', 'palco, expo e corrida com produto visível': 'pistache_palco', 'kit da corrida aberto': 'liquidz_kit', 'Lounge VIP': 'lounge_talk', 'praça aberta com sampling': 'praca_sampling', 'estande e simpósio com dupla de palestrantes': 'rousselot_estande', 'American Pistachios': 'pistachios_estande', 'Prana': 'prana', 'A Pharmacêutica': 'apharmaceutica', 'corredor da expo cheio': 'corredor_expo', 'praça Nutrify': 'praca_nutrify', 'Lounge VIP · expo': 'lounge_vip_2', 'largada no Eixão': 'corrida_largada', 'estação de hidratação na chegada': 'gssi_simposio' };
const PLACE = "repeating-linear-gradient(135deg,#1a0f2e 0 18px,#211440 18px 36px)";
const comFoto = o => { const s = FOTOS[o.foto]; return { ...o, bg: s ? "url('/marcas-2027/assets/" + s + ".jpg') center/cover no-repeat" : PLACE, semFoto: !s }; };
const PUBLICOS = [
  ['Congressista', 'credenciamento', 'Pagante, três dias.', 'A marca ganha exposição contínua e alta intenção.', 'estande, simpósio'],
  ['Visitante da expo', 'corredor da expo', 'Entrada gratuita, profissional da região.', 'Volume e captação local.', 'praça de sampling, painel, coffee'],
  ['Estudante', 'plenária NB Universitário', 'Plenária própria, NB Universitário.', 'O prescritor de amanhã, medido separadamente.', 'Prescritor de amanhã'],
  ['Corredor', 'largada no Eixão', 'NB Run, público geral.', 'O consumidor fora da bolha clínica.', 'NB Run e kit'],
].map(([nome, foto, quem, valor, cota]) => comFoto({ nome, foto, quem, valor, cota }));
const PORTAS = [
  ['01', 'Congresso Nacional Brasília', 'Estandes, conteúdo científico e ativações nominais nos três dias do Ulysses.', 'R$ 9,1 mil a R$ 91 mil', 'p. 27, 30 e 31'],
  ['02', 'NB Run', 'A porta do consumidor: 800 corredores no Eixão Sul e o kit que vai para casa.', 'R$ 5 mil a R$ 90 mil', 'p. 34'],
  ['03', 'Imersões', 'Sete cidades, aos sábados: patrocínio, balcão e presença em toda a comunicação local.', 'R$ 2,5 mil a R$ 25 mil por cidade', 'p. 38'],
  ['04', 'BAG Experience das imersões', 'O menor ticket do calendário: o produto na mão de quem prescreve.', 'a partir de R$ 2,5 mil', 'p. 39'],
  ['05', 'Convites Corporativos', 'Inscrições para os seus prescritores, com link, cupom e relatório de presença.', 'desconto por volume', 'p. 40'],
  ['06', 'Programa Nacional', 'Naming Partner, Master e Circuito 8 de 8: um ano dentro do ecossistema, de janeiro a dezembro.', 'R$ 110 mil a R$ 500 mil', 'p. 44 a 47'],
].map(([n, nome, desc, faixa, pag]) => ({ n, nome, desc, faixa, pag }));
// centroides (% do mapa 1100x1000) dos estados do calendário
const DENS = [['DF', '7.063', 63, 47], ['GO', '6.517', 57, 54], ['MG', '18.565', 68, 60], ['RJ', '25.911', 79, 66], ['PR', '11.132', 54, 72], ['SC', '10.809', 61, 80], ['RS', '13.464', 49, 88], ['PA', '5.475', 53, 25]].map(([uf, n, x, y]) => ({ uf, n, x: x + '%', y: y + '%' }));
const HALL = [["2023", ["Dr. Gabriel de Carvalho", "Dr. Murilo Pereira", "Dra. Patrícia Davidson", "Dr. Rodolfo Peres", "Dra. Roberta Carbonari"]], ["2024", ["Dra. Alessandra Feltre", "Dra. Alessandra Luglio", "Dra. Andreia Friques", "Dr. Henrique Freire", "Dra. Valéria Paschoal"]], ["2025", ["Dra. Alice Pinho", "Dr. Daniel Cady", "Dr. Daniel Coimbra", "Dra. Mariane Fazzi"]], ["2026", ["Dra. Ana Paula Pujol", "Dra. Andréia Naves", "Dra. Denise Carreiro", "Dra. Rita Castro", "Dra. Samira Lima"]]].map(([ano, n]) => ({ ano, n1: n[0] || '', n2: n[1] || '', n3: n[2] || '', n4: n[3] || '', n5: n[4] || '' }));
const LEADS = [['Nutrify', 900], ['Royal Prestige', 600], ['Rousselot', 400], ['Instituto CME', 358]].map(([marca, n]) => ({ marca, n: n.toLocaleString('pt-BR'), w: (n / 900 * 100) + '%' }));
const CASES1 = [
  ['American Pistachios', 'palco, expo e corrida com produto visível', 'Palco, expo, corrida e collab: quatro pontos de contato.', '350 leads por dia.'],
  ['Gatorade GSSI', 'estação de hidratação na chegada', 'Simpósio na sexta e produto no asfalto no domingo.', '48 horas entre a tese e a prática, diante do mesmo público.'],
  ['Liquidz', 'kit da corrida aberto', 'Construiu o kit da NB Run 2026.', 'A única peça que continua existindo depois que o evento acaba.'],
].map(([marca, foto, fez, devolveu]) => comFoto({ marca, foto, fez, devolveu }));
const CASES2 = [
  ['Brasal, Cioccolateria e Café do Sítio', 'Lounge VIP', 'Um distribuidor, seis marcas, um Lounge VIP: a maior densidade de decisor por metro quadrado.', false],
  ['Nutrify', 'praça aberta com sampling', 'Praça aberta e sampling nos três dias: 900 leads.', false],
  ['Rousselot', 'estande e simpósio com dupla de palestrantes', 'Patrocínio em 6 de 6 cidades, estande, simpósio com dupla de palestrantes e 400 leads. Renovação é a métrica que nenhum relatório fabrica.', true],
].map(([marca, foto, txt, circuito]) => comFoto({ marca, foto, txt, circuito }));
const FORMATOS = ['Estande na expo', 'Simpósio satélite e conteúdo no palco', 'Cortesias com link e cupom próprios', 'Captação de leads no estande', 'Ativação na NB Run e no Lounge VIP', 'Retirada de kit dentro da expo', 'BAG Experience nas imersões e no congresso'].map((t, i) => ({ n: '0' + (i + 1), t }));
const BAG = [['02', 'Produto full-size', 'até 4'], ['03', 'Amostra', 'até 8'], ['04', 'Material com QR e cupom', 'até 6'], ['05', 'Item de uso', 'até 3'], ['06', 'Cupom digital no WhatsApp de boas-vindas', 'até 3'], ['07', 'Momento BAG · experimentação coletiva', '1 · add-on']].map(([n, t, q]) => ({ n, t, q }));
const JORNADA = [['01', 'Página de inscrição com a marca', 'A prescritora entra por um link próprio da marca.', true], ['02', 'Cupom nominal', 'O desconto é rastreado por marca.', true], ['03', 'E-mail de confirmação com a marca', 'A marca assina a confirmação e o lembrete.', true], ['04', 'Lista de presença pós-evento', 'Relatório de quem efetivamente entrou.', false]].map(([n, t, d, linha]) => ({ n, t, d, linha }));
const PLANTA = ['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8'];
const ESTANDES_FOTOS = [['American Pistachios', 'montagem especial'], ['Prana', '9 m²'], ['A Pharmacêutica', 'estande com testeira'], ['corredor da expo cheio', 'expo'], ['praça Nutrify', 'praça de sampling'], ['Lounge VIP · expo', 'lounge']].map(([foto, tam]) => comFoto({ foto, tam }));
const NAMING_ATIVOS = ['Naming institucional durante 12 meses', 'Presença nos 8 eventos', '8 palestras', 'Único estande de 36 m² em Brasília', 'Comunicação digital durante o calendário', 'Ativações presenciais', 'BAG e experiências de produto', 'NB Run', 'Relacionamento e entregas de mídia', 'Relatórios e dados pós-ativação'].map((t, i) => ({ n: (i + 1 < 10 ? '0' : '') + (i + 1), t }));
const IMERSOES26 = [['Balneário Camboriú', '200', 200, false], ['Belo Horizonte', '207', 207, false], ['Belém', '150', 150, false], ['Goiânia', '150', 150, false], ['Porto Alegre', '150', 150, false]].map(([cidade, n, v, esp]) => ({ cidade, n, w: (v / 250 * 100) + '%', cor: esp ? '#3a2a52' : '#6f4d89', txt: esp ? '#c9bcde' : '#fff' }));
const PLANOS = [
  ['Compromisso de 1 ano', '2027', 'R$ 500 mil', 'R$ 500 mil no ano', 'A posição de Naming Partner no calendário 2027 completo, com renovação preferencial para 2028.', 'Em até 6 vezes · premissa', '#1a0f2e', '#3a2a52'],
  ['Parceria de 2 anos', '2027 + 2028', 'R$ 900 mil', 'R$ 450 mil/ano', 'Contratação anual isolada: R$ 1.000.000. Diferença de R$ 100.000, cerca de 10% frente à contratação ano a ano.', 'Condições de pagamento por contrato', '#1a0f2e', '#3a2a52'],
  ['Parceria de 3 anos', '2027 + 2028 + 2029', 'R$ 1,2 milhão', 'R$ 400 mil/ano', 'Contratação anual isolada: R$ 1.500.000. Diferença de R$ 300.000, cerca de 20% frente à contratação ano a ano. Três ciclos de tema com a mesma assinatura.', 'Condições de pagamento por contrato', '#241540', '#6f4d89'],
].map(([rotulo, anos, preco, porAno, nota, rodape, bg, borda]) => ({ rotulo, anos, preco, porAno, nota, rodape, bg, borda }));
