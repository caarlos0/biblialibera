# Roadmap de tradução: português

Ordem sugerida para os livros que ainda faltam traduzir, dos mais fáceis para
os mais difíceis. Critério de dificuldade: não é só contagem de versículos, é
dificuldade real de tradução (ambiguidade sintática, densidade poética,
argumentação teológica, imagem apocalíptica, mudança de idioma-fonte dentro
do próprio livro).

Gerado em 2026-07-22, com base no estado do `review-status.md` naquele
momento. Ao concluir um lote, é o `review-status.md` que vira a fonte da
verdade sobre o que já foi traduzido; este roadmap não é atualizado
automaticamente e pode ficar desatualizado, sirva apenas como guia de ordem.

## Nível 1 — Cartas curtas, gênero já provado (12 livros, ~938 vv.)

Mesmo perfil de Tito/Judas/Filemom, que já saíram com quase zero flags.

| Livro | Vers. |
|---|---|
| 2 João | 13 |
| 3 João | 15 |
| 2 Tessalonicenses | 47 |
| 2 Pedro | 61 |
| 2 Timóteo | 83 |
| 1 Tessalonicenses | 89 |
| Colossenses | 95 |
| Filipenses | 104 |
| 1 João | 105 |
| 1 Pedro | 105 |
| Tiago | 108 |
| 1 Timóteo | 113 |

## Nível 2 — Narrativa direta e profetas menores curtos (10 livros, ~2 202 vv.)

Prosa linear ou oráculo curto, baixa ambiguidade sintática.

| Livro | Vers. |
|---|---|
| Obadias | 21 |
| Ageu | 38 |
| Naum | 47 |
| Malaquias | 55 |
| Habacuque | 56 |
| Joel | 73 |
| Rute | 85 |
| Ester | 167 |
| Josué | 658 |
| Atos | 1002 |

## Nível 3 — Narrativa longa e cartas doutrinárias médias (16 livros, ~9 093 vv.)

Maior volume, mas ainda prosa/argumentação regular. Reis/Crônicas/Samuel têm
trechos paralelos entre si que pedem atenção a consistência terminológica;
Mateus/Lucas têm forte sobreposição com Marcos (já traduzido) e pedem
checagem cruzada contra o glossário já fixado.

| Livro | Vers. |
|---|---|
| Juízes | 618 |
| 2 Samuel | 695 |
| 2 Reis | 719 |
| 1 Samuel | 811 |
| 1 Reis | 817 |
| 2 Crônicas | 822 |
| 1 Crônicas | 943 |
| Esdras | 280 |
| Neemias | 405 |
| Amós | 146 |
| Miqueias | 105 |
| Zacarias | 211 |
| Gálatas | 149 |
| Efésios | 155 |
| Mateus | 1068 |
| Lucas | 1149 |

## Nível 4 — Lei ritual, sapiencial/poesia densa, epístolas paulinas mais argumentativas (14 livros, ~8 232 vv.)

Levítico/Números/Deuteronômio têm vocabulário técnico ritual repetitivo
(grande, mas mecânico); Provérbios/Eclesiastes/Cântico dos Cânticos/
Lamentações/Oséias são poesia com paralelismo denso e imagem ambígua (mesma
classe de risco que Salmos e Isaías, que já geraram os únicos flags altos do
projeto); Romanos/1-2 Coríntios/Hebreus são argumentação teológica cerrada;
João mistura narrativa simples com discursos teológicos densos (prólogo,
"eu sou").

| Livro | Vers. |
|---|---|
| Êxodo | 1213 |
| Levítico | 859 |
| Números | 1289 |
| Deuteronômio | 959 |
| Provérbios | 915 |
| Eclesiastes | 222 |
| Cântico dos Cânticos | 117 |
| Lamentações | 154 |
| Oséias | 197 |
| Romanos | 432 |
| 1 Coríntios | 437 |
| 2 Coríntios | 256 |
| Hebreus | 303 |
| João | 879 |

## Nível 5 — Os mais difíceis (5 livros, ~4 469 vv.)

| Livro | Vers. | Por quê |
|---|---|---|
| Jó | 1070 | hebraico arcaico, alta taxa de hapax legomena, texto notoriamente difícil mesmo para tradutores humanos |
| Jeremias | 1364 | maior livro profético, estrutura não-cronológica, divergências conhecidas TM x LXX |
| Ezequiel | 1273 | visões/imagens extremas, alta densidade simbólica |
| Daniel | 357 | contém trechos em aramaico (2.4b-7.28), não só hebraico |
| Apocalipse | 405 | apocalíptico, denso em alusão ao AT, imagem disputada |

## Pendência antes de agendar Daniel e Esdras

Os dois têm blocos em aramaico bíblico (Daniel 2.4b-7.28; Esdras 4.8-6.18 e
7.12-26), não hebraico. O prompt canônico
(`pipeline/prompts/translate-book.md`) e o pipeline atual só declaram
`sources/<wlc|n4>`, sem tratamento específico de aramaico. Antes de rodar
esses dois livros é preciso decidir se o Opus traduz o aramaico diretamente
do WLC (o texto aramaico está no mesmo arquivo, só a língua muda) com um
prompt ajustado, ou se isso fica registrado como limitação conhecida por ora.

## Ordem sugerida de lotes

Seguindo os níveis acima e o padrão de lotes já usado (3-4 livros curtos por
lote, livros grandes em chunks de capítulo): Nível 1 em 3-4 lotes pequenos
primeiro (baixo risco, calibra confiança), depois Nível 2, e a partir do
Nível 3 já misturar 1 livro grande com 1-2 pequenos por lote para equilibrar
tokens Opus. Jó, Jeremias, Ezequiel, Daniel e Apocalipse ficam por último,
depois de mais dados de flags/consistência acumulados nos níveis anteriores.
