# Números: registro de decisões (2026-07-25)

Registro durável das escolhas feitas na tradução e na consolidação. Toda
ambiguidade também está anotada em nota de rodapé no próprio texto; este
arquivo preserva o raciocínio e as escolhas de nível editorial que as notas
não carregam. Fonte: relatórios dos 8 blocos de tradução (WLC) + derivação +
montagem + auditoria em 2 escopos (caps. 1-18, caps. 19-36).

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| עֵדוּת (edut) no simple (9.15; 10.11; 17.19, 22, 23, 25; 18.2) | "a lei"/"tabernáculo da lei"/"tenda da lei" | O simple tinha vazado para "testemunho"/"tabernáculo do testemunho" em três blocos diferentes (ch5-8, ch9-14, ch15-19), repetindo a palavra do formal em vez de aplicar a coluna simple do glossário (já em uso em Êxodo e Levítico: "arca da lei", "tábuas da lei"). Corrigido em todos os 7 pontos; a nota de 17.19 também foi reescrita em registro simples |
| Erro aritmético no formal (28.5; 29.3) | "cerca de dois litros e duzentos mililitros" | A nota dizia "dois litros e meio" para um décimo de efa (22 L), mas 22÷10 = 2,2 L, não 2,5 L; o próprio registro simple já usava o valor correto. Corrigido para bater com a conversão estabelecida em Êxodo/Levítico |
| Citação direta não fechada (28.2-29.39, formal) | Fechada ao final de 29.39 | O discurso divino que abre em 28.2 ("Ordena aos filhos de Israel...") nunca fechava as aspas no formal, ficando aberto até o capítulo 30 (que já é narrativa, não fala direta). O registro simple já tinha resolvido isso corretamente; a mesma escolha foi replicada no formal |

## Correção pós-commit

- **32.33 "Siom" → "Seom"** (ambos os registros): drift interno ao próprio livro, não pego pela varredura de consistência do workflow (o bloco ch30-33 usou "Siom" uma vez, contra as 7-8 ocorrências de "Seom" nos blocos ch20-24 e ch25-29). Encontrado ao preparar o lote de Deuteronômio, que recapitula o mesmo episódio em Dt 1-3 e precisa da grafia consistente. Corrigido para "Seom".

## Achados fora do escopo deste lote (reportados, não corrigidos)

- **27.5**: era um bug de normalização do WLC (não um erro de tradução), corrigido na mesma sessão — ver `decisions/2026-07-25-wlc-large-letter-bug.md`. O tradutor já tinha traduzido corretamente ("o caso delas", mishpatan) mesmo com a fonte truncada; a nota de dano foi removida depois que a fonte foi corrigida.
- **"Josué, filho de Num"**: o hebraico בִּן־נוּן translitera "Nun" (נוּן: nun-vav-nun), não "Num". A grafia "Num" já está consolidada em Êxodo, Números, Josué e Neemias, nos dois registros (25+ ocorrências), provavelmente desde a primeira tradução (Êxodo) e repetida por consistência daí em diante. Corrigir exigiria tocar quatro livros já com `status: verificado`; reportado ao usuário para decisão, não corrigido neste lote.
- **Seom vs. Siom** (Nm 21 e ss.): o tradutor notou que Josué já usa as duas grafias para o mesmo rei amorreu (Js 13.10, 21, 27 = "Siom"; Js 2.10; 9.10; 12.2, 5 = "Seom"), uma inconsistência pré-existente em Josué. Usei "Seom" em Números por ser a forma majoritária em Josué; a correção da minoria ("Siom" → "Seom") em Josué fica para um lote futuro.

## Decisões exegéticas dos tradutores (por bloco)

Todas com nota no texto; aqui vai o porquê resumido.

### Capítulos 1 a 4 (primeiro censo, acampamento, família coatita)
- 2.14 "filho de Reuel" vs. 1.14 "filho de Deuel": traduzido tal como está na fonte em cada versículo, com nota da confusão gráfica d/r; não harmonizado.
- 3.39 "vinte e dois mil" vs. a soma 22.300 dos vv. 22, 28, 34: mantido o número da fonte, nota da discrepância e da variante grega que resolve a conta; também anotados os *puncta extraordinaria* sobre "e Arão" no mesmo versículo.
- 4.20 *kevalla et haqodesh*: "no momento em que são recolhidas" (contexto do embrulho dos objetos pelos sacerdotes), alternativa "nem por um momento" em nota.
- 4.3 *tsava*: "serviço" (corpo de trabalho do santuário), distinto do "exército" dos caps. 1-2; nota da mudança de sentido da mesma palavra.

### Capítulos 5 a 8 (ordália da mulher suspeita, nazireu, bênção sacerdotal, ofertas dos líderes, levitas)
- 5.21-22 "coxa cair/ventre inchar": imagem literal mantida, nota expondo o eufemismo e a incerteza sobre a maldição.
- 6.25 *chanan*: "te conceda a sua graça" (não "misericórdia"), reservando "graça" para o favor de uma bênção.
- 8.24 "vinte e cinco anos" (idade de início do serviço levítico) vs. Nm 4.3 ("trinta anos"): mantida a diferença da fonte, nota da tensão e das variantes que a harmonizam.
- Cap. 7: fórmula das doze ofertas mantida palavra por palavra idêntica nas doze repetições, notas de peso/utensílio concentradas na 1ª ocorrência.

### Capítulos 9 a 14 (Páscoa, nuvem, trombetas, maná e codornizes, Miriã e Arão, espias, rebelião do povo)
- 11.25 *velo yasafu*: "mas não voltaram a fazê-lo", nota da leitura oposta ("e não cessaram"), que muda o contraste com Eldade e Medade.
- 10.29 *choten Mosheh*: "sogro de Moisés" mantido, nota de que *choten* cobre sogro/cunhado e que o hebraico não define se o título é de Hobabe ou de Reuel.
- 14.18 alinhado palavra a palavra com Êx 34.6-7 já traduzido, para não criar duas versões da mesma fórmula de autoapresentação divina.
- 13.33 "os nefilins" e 12.10 "doença de pele" (tsaraat), ambos conforme o glossário; "hititas" mantido por ser a grafia dominante nos livros já traduzidos.

### Capítulos 15 a 19 (leis diversas, rebelião de Corá, varas floridas, vaca vermelha)
- 16.1 *vayyiqqach Qorach* sem objeto: suprido *consigo* em itálico, nota com as leituras concorrentes.
- 16.24, 27 *mishkan Qorach*: "morada", não "tabernáculo" (o glossário reserva mishkan para o tabernáculo), nota explícita evitando a confusão.
- 16.5, 11, 16; 17.5 *edah* para a facção de Corá: "o seu grupo", nota ligando à "comunidade" usada para Israel no mesmo capítulo — o hebraico usa a mesma palavra para os dois lados, e o contraste é o ponto da disputa.
- 19.3 *veshachat otah lefanav*: sujeito não expresso, mantido agentivamente neutro ("ela será degolada diante dele"), alternativa em nota.
- Grafia "Corá" (não "Coré") escolhida para consistência com Gênesis, Êxodo, Salmos e Judas, já traduzidos com essa forma.

### Capítulos 20 a 24 (morte de Miriã e Arão, serpente de bronze, Balaque e Balaão)
- 20.10 traduzido como pergunta ("faremos sair água?"), nota da leitura afirmativa e do plural, que é o que o SENHOR censura no v. 12.
- 23.23 "não há agouro **contra** Jacó" (não "em Jacó"), pelo contexto de Balaque contratando um adivinho.
- 21.14-15, 21.30, 24.22-23: textualmente truncados na fonte; traduzido o consonantal sem conjecturar, com nota da obscuridade.
- 24.3, 15 *shetum ha'ayin*: "de olhos abertos", nota com as três leituras rivais (aberto/fechado/de vista perfeita).

### Capítulos 25 a 29 (Baal-Peor, segundo censo, herança das filhas de Zelofeade, calendário de ofertas)
- 25.4 *hoqa*: verbo de sentido disputado (expor/empalar/enforcar); "expõe-os na forca", nota do leque de sentidos.
- 27.21 *al pihu*: referente ambíguo (Eleazar ou o oráculo do SENHOR); "conforme a palavra dele", nota das duas leituras.
- 28-29: alternância singular/plural no mesmo discurso mantida ("tu"/"vocês" conforme o guia de estilo), nota única em 28.4.
- Nomes do censo (cap. 26) alinhados a Gn 46/Js 17 onde a fonte coincide; onde o TM diverge, seguida a forma da fonte, com nota nas divergências nome/gentílico.

### Capítulos 30 a 33 (votos, guerra contra Midiã, tribos transjordânicas, itinerário)
- 30.1 (numeração hebraica = 29.40 em muitas traduções): nota do deslocamento, para o leitor que compara não estranhar o capítulo inteiro fora de fase.
- 31.23 *akh bemei niddah yitchatta*: lido como exigência cumulativa (o fogo purifica o metal, mas a contaminação por cadáver só sai com a água da vaca vermelha do cap. 19), não como alternativa.
- 32.19: as duas ocorrências de "além do Jordão" no mesmo versículo designam margens opostas; traduzido "do outro lado"/"deste lado", nota da inversão do ponto de referência.
- 32.34 *banu*: "reconstruíram" (não "construíram"), porque as cidades já constam da lista do v. 3 — "construíram" contradiria o texto.
- 33.2: nota de método declarando que os topônimos do itinerário são transliterações sem identificação geográfica proposta (muitos são hapax legomena).

### Capítulos 34 a 36 (fronteiras da terra, cidades de refúgio, herança das filhas de Zelofeade)
- 35.4-5: as medidas de mil e dois mil côvados, inconciliáveis no hebraico, traduzidas literalmente as duas, nota do problema em vez de harmonizar.
- 35.12 *goel* (sem qualificador): "o vingador", nota ligando ao גֹּאֵל הַדָּם de 35.19 e distinguindo do título divino "Resgatador".
- 35.30 *ratsach* (o verbo do homicídio) usado para a execução judicial: mantido "executado/morto" no texto, eco lexical anotado.
- 34.22: *nasi* só aparece a partir de Dã na lista de líderes; preservada a irregularidade da fonte, sem uniformizar os doze nomes.
- 36.11: ordem das filhas de Zelofeade difere de Nm 26.33/27.1/Js 17.3; seguida a fonte, divergência anotada.

## Auditoria

2 escopos (caps. 1-18: 685 vv.; caps. 19-36: 604 vv.) contra WLC com
BSB/Riveduta 1927/TB1917 como testemunhas. 0 flags nos dois escopos.
Verificada a aritmética dos censos (cap. 1: total 603.550; cap. 26: total
601.730) e a genealogia de Zelofeade (Manassés → Maquir → Gileade → Héfer →
Zelofeade) contra o cap. 26, ambas internamente consistentes. Nenhuma
contradição de exegese entre registros; simplificações do registro simples
(conversões de medida, cláusulas genealógicas explicitadas) julgadas
esclarecimentos legítimos, não conteúdo acrescentado.
