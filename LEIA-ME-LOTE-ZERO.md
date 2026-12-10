# Site oficial de vendas · Lote Zero Nutrição Brasil 2027

Home de vendas do Lote Zero, na identidade 2027 (Linhas de Vida), com vídeo de fundo gerado no Higgsfield a partir do grafismo da marca. Nada do site atual foi apagado: as outras páginas continuam no ar e recebem link no rodapé.

## Arquivos (repo `nb2026-oficial`, raiz)

| Arquivo | O que mudou |
|---|---|
| `index.html` | Nova home de vendas. Rota `/` e também `/lotezero` (o link dos e-mails) |
| `obrigado.html` | Texto novo (10h para a lista, meio-dia para todo mundo). Com o lote aberto, leva direto às edições |
| `assets/lz27/` | Vídeo de fundo (desktop e celular), fotos otimizadas e imagem de compartilhamento |
| `vercel.json` | Ganhou cache de 30 dias para `assets/lz27/` |
| `llms.txt`, `sitemap.xml` | Locais das edições e nova regra de abertura |
| `api/lista.js` | Sem mudança |

## O único bloco que precisa de edição

Fica no topo do `index.html`, dentro do `<head>`, com o título `CONFIGURACAO DA CAMPANHA`:

```js
var LZ={
  abre_lista:"2026-12-10T10:00:00-03:00",   // lista de prioridade
  abre:"2026-12-10T12:00:00-03:00",         // todo mundo
  fecha:"2026-12-21T23:59:59-03:00",
  checkout:{
    bc:"https://pay.hotmart.com/N108873223U?off=8vy975e7&checkoutMode=10",                 // ID 9200794
    rj:"https://pay.hotmart.com/U108873328G?off=vzl8r1vl&checkoutMode=10",                 // ID 9200872
    bh:"https://pay.hotmart.com/I108873445S?off=hucpqk1c&checkoutMode=10",                 // ID 9200963
    cwb:"https://pay.hotmart.com/X108873523I?off=sxpzx27i&checkoutMode=10",                // ID 9201023
    bel:"https://pay.hotmart.com/A108873588A?off=jdkkfctx&checkoutMode=10",                // ID 9201065
    poa:"https://pay.hotmart.com/I108873667Q?off=cdgmbemj&checkoutMode=10",                // ID 9201119
    gyn:"https://pay.hotmart.com/C108873761P?off=tspz87od&checkoutMode=10",                // ID 9201184
    bsb_plenaria:"https://pay.hotmart.com/K108872953K?off=e6zf3uhz&checkoutMode=10",       // ID 9200604
    bsb_esportiva:"https://pay.hotmart.com/P108873835B?off=5lnu9k23&checkoutMode=10",      // ID 9201237
    bsb_universitario:"https://pay.hotmart.com/Y108873900Q?off=i4f1d2ra&checkoutMode=10"   // ID 9201281
  },
  preco:{imersao:"R$ 497",plenaria:"R$ 397",esportiva:"R$ 277",universitario:"R$ 97"},        // valor à vista
  parcela:{imersao:"12x de R$ 51,40",plenaria:"12x de R$ 41,06",esportiva:"12x de R$ 28,65",universitario:"12x de R$ 10,03"}   // cartão, como no checkout
};
```

Os 10 links da Hotmart foram trocados em 09/12/2026, às 17h40, pelos links com o código da oferta (`off=`), e conferidos um a um: produto, valor à vista, parcela, data, local e lote. Sem nenhum link, a página não entra em modo de venda: o formulário continua no ar.

**O link precisa ter o `off=`.** O link do produto sem esse código abre a oferta padrão, que em 09/12 cobrava a tabela da pré-venda 2027 (na Plenária Principal, R$ 497 em vez de R$ 397). Qualquer link novo que entrar no site, em e-mail ou em WhatsApp tem que vir com o `off=` do Lote Zero.

**Valores na tela.** `preco` é o valor à vista e `parcela` é o parcelamento em 12x no cartão, do jeito que aparecem no checkout. O site mostra o valor à vista em destaque e a parcela logo abaixo, com a nota "O valor parcelado no cartão tem acréscimo". Se o valor mudar na Hotmart, os dois campos precisam mudar juntos. Todos os valores da página (barra do topo, cards, formatos, perguntas e fechamento) leem desses dois campos.

## Como a página muda de modo (sozinha, pelo horário de Brasília)

| Quando | O que a página mostra |
|---|---|
| Até 10/12, 9h59 | Lista de prioridade (formulário) e contagem para a abertura. Sem valor na tela |
| 10/12, das 10h ao meio-dia | Venda aberta para quem chega pelo link da lista (e-mail ou WhatsApp) ou já entrou na lista neste aparelho. Para os demais: formulário, e quem entra na lista tem a venda liberada na hora, sem sair da página |
| 10/12, meio-dia, até 21/12, 23h59 | Venda para todo mundo: valor à vista, parcela e botão em cada edição, barra com a contagem e os quatro valores |
| A partir de 22/12, 0h | "O Lote Zero fechou" e lista do próximo lote (conversão `lz27-proximo-lote`) |

Quem é "da lista": link com `utm_source=email` ou `utm_source=whatsapp` (ou `utm_medium=rdstation` / `crm`), link com `?lista=1`, ou quem já enviou o formulário neste aparelho. Os e-mails já agendados (que apontam para `/lotezero` com `utm_source=email`) funcionam sem alteração.

Edição sem link de pagamento, com o lote aberto: o botão vira "Quero o link desta edição" e leva ao formulário, com a edição marcada.

Para conferir cada modo antes da hora, só no endereço de prévia (vercel.app): `/?modo=breve`, `/?modo=janela`, `/?modo=aberto`, `/?modo=fim`. No domínio oficial o parâmetro é ignorado, para ninguém abrir a venda antes da hora nem depois do fechamento.
Para pré-selecionar a edição no formulário: `/?edicao=bc`, `rj`, `bh`, `cwb`, `bsb`, `bel`, `poa`, `gyn`.

## Destaques do pacote, Hall da Fama e marcas (09/12/2026)

Entraram para reforçar o tamanho do evento enquanto a programação de 2027 não é divulgada. Valem em qualquer modo da página.

- **Cards das imersões:** "Sábado · das 9h às 21h" e três selos: +10 palestras, Bag Experience, Coffee break.
- **Card de Brasília:** números da edição 2026 (42 palestrantes, 42 marcas, 5.805 visitantes).
- **Seção "Dois formatos":** quatro destaques por formato, as 7 cidades com data, os 3 módulos de Brasília e o mural "Marcas que já participaram" de cada formato.
- **Hall da Fama:** faixa própria com foto da homenagem de 2026 e os 19 nomes por ano (2023 a 2026), com Dr. e Dra.
- **Pergunta nova:** "A programação de 2027 já foi divulgada?".

Os números vêm do resumo oficial de dados de 2026 (fechado em 16/11/2026). Os nomes do Hall da Fama vêm da página `/hall-da-fama`.

**Logos das marcas.** Ficam em `assets/lz27/m-<marca>.webp` e `.png`, preparados a partir dos arquivos do Cloudinary (pastas `Logos/Empresas` e `Logos/Empresas BSB 2026`): fundo transparente, margens cortadas. Imersões: Nestlé, Rousselot, Prana, Puravida, Tia Sônia, Belive, +Mu, Nude, Bold, Mamba e Liquidz. Brasília: Nestlé, Rousselot, Prana, Puravida, Tia Sônia, Bold, Caffeine Army, Liquidz, Nutrify, Equaliv, Gatorade, Webdiet e Pacco.

**Faltam três logos de Brasília:** BioBalance, Yosen e Optimum Nutrition não estão no Cloudinary. Quando os arquivos chegarem, entram no mural e sai a nota "42 marcas só na edição 2026", que hoje completa a última linha.

## Links de compra e origem da venda

Cada botão envia à Hotmart as UTMs com que a pessoa chegou (e-mail, WhatsApp, Instagram), para a venda poder ser lida por origem. Quem chega sem UTM vai como `utm_source=site`, `utm_medium=lotezero`, `utm_campaign=lz27`. A edição clicada segue em `sck=site_<edicao>`.

## Formulário e RD Station

Sem mudança no envio: conversão `lz27-lista-prioridade` (depois de 22/12: `lz27-proximo-lote`), campos, tags por estado, edição e perfil de estudante, UTMs e aceite de comunicação. Com o lote aberto, o formulário desce para a seção "Prefere decidir com calma?" e continua convertendo em `lz27-lista-prioridade`.

## Vídeo de fundo

- `assets/lz27/linhas-d.mp4` (desktop, 1920×1080, 1,7 MB) e `linhas-m.mp4` (celular, 720×1280, 1 MB), em laço de 7 segundos, sem som.
- Só as linhas da identidade, sem pessoas e sem texto. As fotos do evento são todas reais.
- Quem pede menos movimento no aparelho vê a imagem parada das linhas. Em economia de dados ou modo de pouca energia, entram as linhas animadas em código (as mesmas do site anterior).
- Original em alta no Cloudinary: `nutricao-brasil-2027/site/lz27-hero-linhas-raw`.

## Pontos para confirmar

1. **NB Run "com inscrição à parte"**: escrevi assim no card de Brasília e nos formatos, por ser o padrão de 2026. Se em 2027 a corrida entrar no ingresso, é só apagar o trecho.
2. **Certificado**: escrevi "Certificado de participação", sem carga horária.
3. **Locais**: só os já divulgados. Rio de Janeiro, Belo Horizonte e Belém aparecem como "Local a definir".
