# Romanos: registro de decisões (workflow, 2026-07-24)

Fluxo derivado (formal Opus, simple derivado por Sonnet e verificado contra o
Nestle 1904). Gate único: **audit** (BSB, Riveduta 1927, TB 1917, alinhamento
determinístico via `pipeline/audit-align.js`), em dois escopos. 432
versículos, 16 capítulos, traduzidos em **4 blocos** (1-4: 117 vv.; 5-8: 108;
9-12: 111; 13-16: 96), montados e submetidos à varredura de consistência entre
blocos. Lote paulino: Romanos, Gálatas e Efésios, com léxico compartilhado
injetado nos três livros e nos quatro blocos.

## Versificação

O texto crítico **omite 16.24** (a bênção presente no Textus Receptus e nas
Bíblias tradicionais). Os osisIDs seguem a fonte: depois de 16.23 vem 16.25, e
a omissão está anotada em 16.23, nos dois registros. A doxologia 16.25-27 tem
posição variável nos manuscritos (alguns a trazem depois de 14.23 ou de
15.33), o que também está anotado.

Riveduta e TB 1917 trazem 433 versículos, porque mantêm 16.24. A âncora
ordinal do `audit-align.js` desloca 1 nos três últimos versículos, mas a
âncora por osisID cobre exatamente esse caso; a união das duas resolve, e
nenhum flag falso apareceu ali.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 2 (10.4, 14.23) |
| Baixo | 1 (6.7) |

O auditor do escopo 9-16 falhou na primeira execução do workflow (a cota de
retentativas da saída estruturada estourou) e foi reexecutado à parte, com o
mesmo prompt e o mesmo bundle determinístico. Romanos não foi promovido a
`checked` antes de esse audit voltar.

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 10.4 simple | "Cristo é o alvo final da Lei" → "o fim da Lei é Cristo"; nota reescrita para oferecer de fato a leitura de término | Flag médio: contradição entre registros. *telos* é crux clássica (término vs. meta). O formal preservava as duas leituras, e o simple fechava em "alvo/meta", com uma nota cujas alternativas eram todas do campo da finalidade. O português "fim" guarda os dois sentidos, como o grego, então o simple pode preservar a mesma abertura sem perder legibilidade. BSB, Riveduta e TB mantêm a ambiguidade |
| 14.23 simple | "já está errado" → "já está condenado" | Flag médio: *katakekritai* (perfeito passivo de katakrino) é forense e continua o vocabulário de juízo do capítulo (krinein, bema de Deus). "Errado" rebaixa uma declaração de estar sob juízo a mero erro moral. Formal já trazia "está condenado"; BSB, Riveduta e TB convergem |
| 6.7 simple | "ficou livre da acusação do pecado" → "foi absolvido do pecado" | Flag baixo: "acusação" introduz um enquadramento que a fonte não traz e que nenhuma referência acompanha. "Absolvido" mantém o campo forense que a própria nota do formal documenta, fica na família de *dikaioo* e não inventa um substantivo |
| 7.1, 7.4, 8.12 simple | "irmãos" → "irmãos e irmãs" | Varredura de consistência: o bloco 5-8 destoava dos outros três, que usam a forma inclusiva desde a nota de 1.13. O guia de estilo permite a forma inclusiva no simple (não a obriga), então a direção foi escolhida pela maioria do livro e pela nota que já a estabelece. 8.29 ("muitos irmãos") é descritivo, não vocativo, e ficou como estava |
| χάρις no simple | mantidos os dois termos, sem edição | Varredura apontou "favor de Deus" nos blocos 1-2 e "graça" nos blocos 3-4. Decisão do usuário (2026-07-24): os dois valem, flexionando conforme o contexto, desde que um mesmo trecho argumentativo não misture. Verificado: 5.20-21 e 6.14-15 usam "favor de Deus" de forma uniforme, e 11.5-6 usa "graça" nas três ocorrências da mesma frase. Nenhuma correção necessária; a política foi codificada no glossário |

Nenhuma nota removida na consolidação. Paridade de notas por capítulo: os
contadores do arquivo montado batem exatamente com os dos quatro fragmentos
nos dois registros, e o simple nunca tem menos notas que o formal (só o cap. 1
tem uma a mais, 23 contra 22).

## Decisões exegéticas do tradutor (formal)

- **1.4**: *horisthentos* = "constituído", com nota abrindo as três
  ambiguidades (constituído ou declarado; "com poder" ligado ao Filho ou ao
  verbo; Espírito Santo ou modo de existência santo de Cristo).
- **3.3**: *pistis tou Theou* = "fidelidade de Deus", quebrando a regra do lote
  ("pistis = fé") porque o contraste com *apistia* e com *episteuthesan* (v. 2)
  o exige; a nota registra que é a mesma palavra grega de "fé".
- **3.25**: *hilasterion* conforme o glossário, com nota dupla (sacrifício que
  remove o pecado e o propiciatório da arca, o *kapporet* dos Setenta, já
  traduzido em Êxodo). A ambiguidade sintática de "no seu sangue" também
  anotada.
- **5.1**: seguido o **subjuntivo** *echomen* da fonte ("tenhamos paz"), com
  nota da variante indicativa e do reflexo em *kauchometha* (5.2-3), que muda a
  passagem de afirmação para exortação.
- **5.12**: *eph' ho* = "porque todos pecaram" (leitura causal), com nota das
  alternativas ("no qual", isto é, em Adão; "com o resultado de que").
- **7.7-25**: o "eu" traduzido na 1ª pessoa sem resolver a identidade, com nota
  única em 7.7.
- **8.28**: adotado "todas as coisas cooperam para o bem", com nota da variante
  que traz *ho theos* explícito. Em 8.2 mantido o *se* singular da fonte.
- **9.5**: adotada a leitura cristológica ("o Cristo, que está acima de todos,
  Deus bendito para sempre"), porque *ho on* segue naturalmente o antecedente;
  a doxologia independente vai em nota, já que só a pontuação decide.
- **9.22-24**: condicional sem apódose; anacoluto anotado, junto com a
  ambiguidade de *katertismena* (preparados por Deus ou que se prepararam).
- **12.1**: *logiken latreian* = "culto racional", com nota de "espiritual" e
  "adoração que faz sentido", conservando a aresta filosófica do grego.
- **14.19**: seguido o **indicativo** da fonte ("buscamos"), com nota da
  variante no subjuntivo. Mesma política de 5.1.
- **15.16**: adotado o genitivo epexegético (a oferta que são os próprios
  gentios), com o subjetivo em nota.
- **16.1**: Febe *diakonon* mantido "diácono" (a forma masculina do grego
  aplicada a uma mulher), com nota registrando ofício contra sentido genérico e
  a alternativa "serva".
- **16.7**: **Júnia**, feminino, conforme a acentuação da fonte; adotado "de
  destaque entre os apóstolos" no texto, com "bem conceituados pelos apóstolos"
  em nota.
- **1.26-27**: traduzido sem eufemismo e sem endurecimento, com nota
  explicando que *chresis* é o termo grego comum para a relação sexual e que
  *theleiai/arsenes* são termos de sexo, não de papel social.
- ***ethne***: "gentios" no discurso de Paulo e "nações" nas citações do AT
  (15.9-12), com a distinção declarada em nota; divergências entre a Septuaginta
  e o Texto Massorético anotadas em 14.11; 15.3, 10, 12, 21.

## Decisões de registro (simple)

- *nomos* como princípio paulino (7.21, 23, 25b; 8.2) virou "regra", porque a
  distinção por maiúscula não se sustenta numa primeira leitura; "lei" simples
  ficou para os usos jurídicos comuns (5.13; 7.1-3).
- *sarx*: "natureza humana" no sentido teológico, com "carne" reservado a 7.14
  (composição material) e 8.3 (a encarnação).
- *katallage* parafraseado como "fazer as pazes com Deus"; *apolytrosis* em
  8.23 como "a libertação do nosso corpo", ambos com a nota do formal.
- *charisma* / *dorea* / *dorema* distinguidos como "dom" / "presente", para
  que o trio de 5.15-17 continue legível.
- 16.25-27: mantida a sintaxe interrompida do grego também no simple, já que a
  nota a documenta como intencional.

## Glossário

Entradas acrescentadas a partir deste lote (compartilhadas com Gálatas e
Efésios): `nomos`, `erga nomou`, `pistis Christou`, `pneuma`, `dikaiosyne
theou`, `hamartia` (potência), `paraptoma/parabasis/parakoe`, `logizomai`,
`apolytrosis`, `huiothesia`, `katallage`, `epangelia`, `charisma/dorea`,
`ekloge/proorizo`, `peritome/akrobystia`, `kauchaomai`, `me genoito`, `leimma`,
`oiktirmos`, `porosis`, `proskomma/skandalon`, `proslambanomai`, `paraklesis`,
`anoche`. A linha de `charis` foi atualizada com a política de flexão.
