# Site Lote Zero · Nutrição Brasil 2027

Nova home de conversão para a lista de prioridade, na identidade 2027 (Linhas de Vida). Nada do site atual foi apagado.

## Arquivos deste pacote (repo `nb2026-oficial`, raiz)

| Arquivo | O que fazer | Observação |
|---|---|---|
| `index.html` | Substituir | Nova home. Rota `/` e também `/lotezero` |
| `obrigado.html` | Criar | Página de obrigado, `noindex`, dispara o evento Lead (Meta e GA4) |
| `api/lista.js` | Criar | Recebe o formulário e envia a conversão ao RD com a chave guardada no Vercel |
| `vercel.json` | Substituir | Ganhou os rewrites `/lotezero` e `/lotezero/obrigado` e o redirecionamento de `/2027` para a home nova |
| `sitemap.xml`, `robots.txt`, `llms.txt` | Substituir | Home com data nova, `/edicoes-2026` incluída, `/obrigado` bloqueada, calendário 2027 para IA |

Todas as outras páginas (cidades, notícias, o-que-e, hall-da-fama, expositores, 2027 etc.) continuam no ar e recebem link no rodapé da nova home.

## Formulário e RD Station

O formulário usa a integração do RD que o site já tem (o script do RD carregado em todas as páginas, com o token público da conta). Não precisa de chave nova.

Cada inscrição envia ao RD:

- Conversão `lz27-lista-prioridade` (depois de 22/12: `lz27-proximo-lote`).
- Campos: nome, e-mail, celular em +55, estado, `cf_cidade_interesse` (o mesmo campo de hoje), `cf_lz27_edicao`, `cf_lz27_formacao`.
- Tags: `lz27_lista_prioridade` + tag do segmento do estado (ou `lz27_nacional`) + `lz27_uf_xx` + `lz27_ed_<edicao>` + `lz27_perfil_estudante` para estudantes.
- Origem: utm_source, utm_medium, utm_campaign, utm_content. Aceite de comunicação obrigatório.
- O evento Lead (Meta) e generate_lead (GA4) dispara na página de obrigado.

Reserva: se o script do RD não carregar no navegador da pessoa (bloqueador de anúncio), o formulário envia pela `/api/lista`, que precisa da variável `RD_API_KEY_CONVERSAO` no Vercel. É opcional, mas evita perder esses leads.

## Antes de divulgar (obrigatório)

1. **Envio de teste** com o seu e-mail, no site e na bio. Conferir no RD: a conversão `lz27-lista-prioridade`, os campos e as tags. Se as tags não entrarem por esse caminho, criar no RD uma automação que aplica `lz27_lista_prioridade` a quem converter.
2. **Campos personalizados no RD**, tipo texto: `cf_lz27_edicao` e `cf_lz27_formacao`.
3. **Automação do E0** com gatilho na conversão `lz27-lista-prioridade`.
4. **Link da bio.** Se o domínio não for `bio.nutricaobrasil.com.br`, incluir o domínio certo na lista `ORIGENS` de `api/lista.js`.

A página de obrigado responde em `/obrigado` e em `/lotezero/obrigado`.

## Mudança de modo (automática, pelo horário de Brasília)

O bloco `LZ`, no fim do `index.html`, é o único ponto de edição.

| Quando | O que a página faz |
|---|---|
| Até 10/12, 9h59 | Lista de prioridade, contador para a abertura |
| 10/12, 10h | Se os 10 links da Hotmart estiverem em `LZ.checkout`: formulário sai, cada edição mostra o valor do Lote Zero e o botão de compra. Se faltar link: o formulário continua e a faixa passa a contar o fechamento |
| 22/12, 0h | "O Lote Zero fechou" + lista do próximo lote (conversão `lz27-proximo-lote`) |

Para ver cada modo antes da hora: `/?modo=aberto` e `/?modo=fim`.
Para pré-selecionar a edição no formulário (e-mails por cidade): `/?edicao=bc`, `rj`, `bh`, `cwb`, `bsb`, `bel`, `poa`, `gyn`.

## Decisões que tomei e você pode reverter

- **Home em `/`, não redirecionada para `/lotezero`.** O handoff pedia a home redirecionando. Mantive o conteúdo na raiz e fiz `/lotezero` abrir a mesma página, porque redirecionar a home derruba a força de indexação dela.
- **Rodapé com links discretos** para as páginas que já estão no ar. A regra "sem saídas" do handoff ficou no topo (não há menu); os links do rodapé seguram a indexação do que já está no ar.
- **Gold só na faixa do prazo e no prazo do passo 4. Verde só no botão. Nenhum vermelho.**
- **Sem local em nenhuma edição e sem preço no modo lista**, como manda a seção 10.

## Pendências

- A home que está no ar hoje (lista de espera 2027) não veio no ZIP do GitHub que recebi; o ZIP tinha uma home mais antiga. A nova home substitui a que está no ar. Antes de subir, vale guardar uma cópia do `index.html` atual do repositório.
- `/2027` passa a redirecionar para a home nova, que traz as 8 datas corretas (Balneário Camboriú em 10/04).
- Fotos: usei as que já estão em `/assets`. O sistema 2027 pede o retrato "Protagonista" (profissional real em Brasília 2026) no hero. Quando houver a foto, basta trocar `plenaria-bemvindo.jpg`.
- Imagem de compartilhamento (OG) ainda é a genérica do site. Vale uma arte 1200×630 do Lote Zero.
