# Status de revisão: português

Estágios por livro e registro:

1. **rascunho** (`draft`): traduzido pelo pipeline, sem verificação
2. **verificado** (`checked`): passou no cross-check automático contra traduções de referência
3. **revisado** (`reviewed`): revisão humana concluída

Um livro só é considerado publicável em **revisado**.

A fonte da verdade do estágio de cada arquivo é o bloco de metadados no topo
do próprio arquivo Markdown (`status`, e para revisados `reviewed-by` e
`last-review`; ver `docs/format.md`). Esta tabela é a visão agregada por
idioma: ao mudar o estágio de um arquivo, atualize o bloco de metadados e a
linha correspondente aqui, com a data (AAAA-MM-DD) nas observações.

Correções transversais de 2026-07-23, aplicadas a todos os livros das duas
tabelas: regra do tu na 2ª pessoa do singular envolvendo Deus (guia de
estilo; log em `decisions/2026-07-23-tu-com-deus.md`) e sync retroativo das
notas do formal para o simple (`decisions/2026-07-23-sync-notas-simple.md`).

Mudança de gate em 2026-07-24: o cross-check foi descontinuado; o audit passa
a ser o gate único (`decisions/2026-07-24-audit-only.md`). Os 12 livros
verificados antes do audit passaram por um audit retroativo: 53 flags (3
altos, 27 médios, 23 baixos), todos consolidados; Zefanias, Tito e Filemom
saíram limpos. Detalhes e correções por livro em
`decisions/2026-07-24-audit-retroativo.md`.

Correção de alinhamento em 2026-07-24: `pipeline/audit-align.js` passou a unir
duas âncoras ao montar os candidatos de cada referência, a do osisID e uma
**ordinal** (a posição do versículo no livro-fonte, aplicada à ordem sequencial
da referência). Onde a referência apenas reparte o mesmo material em capítulos
diferentes (Joel 3-4 = 2.28-3.21; Ml 3.19-24 = 4.1-6; Jn 2.1 = 1.17), a âncora
ordinal acerta o versículo exato por mais que as fronteiras de capítulo tenham
se deslocado. Sem ela, o audit de Joel 4 (deslocamento de 20 posições) e o de
Ml 3.21-24 (6 posições) não teriam candidato correto e produziriam flags falsos.

Correção retroativa de vocabulário em 2026-07-24: audit dedicado das duas
dimensões novas de registro (recursos literários no formal; vocabulário bíblico
essencial no simple). O formal saiu quase limpo; no simple, 90 correções em 9
livros (Gênesis, Êxodo, Salmos, Isaías, Jonas, Sofonias, Mateus, Marcos,
Lucas), restaurando famílias que o deriver achatava de forma sistemática
(*eleos*, *ruach*, temor, *qadash*, glória, *justo* etc.). As famílias foram
codificadas no glossário para impedir a recorrência, e a família *metanoia* foi
revertida para "arrependimento/arrepender-se" também no simple. Duas notas de
jogo de palavras acrescentadas em Isaías (63.1; 22.5). Detalhes em
`decisions/2026-07-24-retro-vocab-simple.md`.

## Antigo Testamento

| Livro | formal | simple | Observações |
|-------|--------|--------|-------------|
| Jonas | verificado | verificado | Piloto AT. Traduzido do WLC, cross-checked (0 flags altos/médios) e calibrado (notas de ambiguidade nos dois registros, glossário +4 termos) em 2026-07-22 |
| Gênesis | verificado | verificado | Lote 2 (workflow). Traduzido em 9 blocos do WLC, montado e validado (1533 vv.), cross-check 0 flags, 5 correções de consistência entre blocos (aliança eterna, fecundos, fórmula genealógica unificada em "tinha N anos quando gerou" (Gn 5 e 11, ajustada em revisão), hesed no simple, nota duplicada de holocausto) em 2026-07-22 |
| Salmos | verificado | verificado | Lote 3 (workflow). Traduzido em 14 blocos do WLC, montado e validado (2527 vv., numeração hebraica: títulos = v. 1), cross-check em 4 escopos: 0 flags altos/médios, 3 baixos corrigidos (72.8, 110.6, 132.17), 2 correções de consistência entre blocos (sosanim em 69.1, misgav em 9.10) em 2026-07-22 |
| Sofonias | verificado | verificado | Lote 4 (workflow, fluxo novo: formal Opus, simple derivado por Sonnet e verificado contra a fonte). 53 vv. validados, cross-check 1 flag médio e 1 baixo corrigidos (3.8 e 2.5 no simple) em 2026-07-22 |
| Êxodo | verificado | verificado | Lote 7 (workflow, fluxo derivado). Traduzido em 9 blocos do WLC, montado e validado (1213 vv., numeração hebraica: 7.26-29; 8.1-28; 21.37-22.30), cross-check em 4 escopos: 1 flag médio corrigido (14.25, registro simple alinhado ao TM), Decálogo (20.2-17) mantido no tu solene por decisão do usuário (exceção no guia de estilo; fórmulas de autoapresentação divina idem, aplicadas retroativamente a Gn/Is/Sl), consistência entre blocos: varas/varais unificado em "varas", edut unificado ("testemunho" minúscula no formal, "tábuas/arca da lei" no simple), cores do simple (roxo/vermelho), shelamim (ofertas de comunhão / ofertas de paz), notas repetidas mantidas em 2026-07-23 |
| Isaías | verificado | verificado | Lote 5 (workflow, fluxo derivado). Traduzido em 7 blocos do WLC, montado e validado (1291 vv., numeração hebraica: 8.23 e 64.1-11), cross-check em 3 escopos: 1 flag alto e 1 baixo corrigidos (63.17 e 63.15 no simple), 3 correções de consistência entre blocos (refrão 10.4, Sheol 28.15/18 no simple, Espírito 30.1) em 2026-07-22 |
| Rute | verificado | verificado | Lote 9 (workflow, fluxo derivado; trial dos dois gates: cross-check + audit em paralelo). 85 vv. validados. Cross-check 0 flags; audit 1 baixo corrigido (1.9 no simple: menuchah → "lar seguro"). Em 2026-07-23 |
| Obadias | verificado | verificado | Lote 9 (trial dos gates). 21 vv. validados. Cross-check 0 flags; audit 1 médio corrigido (1.11 chel: registros alinhados em "riquezas"). Em 2026-07-23 |
| Naum | verificado | verificado | Lote 9 (trial dos gates). 47 vv. validados. Cross-check 4 (3.17 nota acrescentada; 2.9 e 3.13 glosas removidas no simple; 1.14 "madeira"→"esculpida"); audit 3 (1.14 "teu deus"→"teus deuses"; 2.9 também pelo cross; 3.11 naalamah já anotada, sem mudança). Em 2026-07-23 |
| Habacuque | verificado | verificado | Lote 9 (trial dos gates). 56 vv. validados. Cross-check 4 (2.4 nota reescrita; 3.3/3.9/3.13 "Selá omitido no simple" = falsos positivos contra o glossário, sem mudança); audit 1 corrigido (3.11 crux yehalekhu com nota). Em 2026-07-23 |
| Ageu | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 4 livros). 38 vv. validados. Audit 0 flags. Fórmula recorrente "considerem bem" / "pensem bem" (1.5, 7; 2.15, 18 duas vezes) uniforme em cada registro; 1.13 malakh = mensageiro humano, nunca "Anjo do SENHOR". Glossário +5 termos (malakh humano, pechah, heikhal, chotam, shiddafon/yeraqon). Em 2026-07-24 |
| Malaquias | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 4 livros). 55 vv. validados, numeração hebraica (3.19-24 = 4.1-6 nas Bíblias em português). Audit 1 flag baixo corrigido: 2.16 simple realinhado à 3ª pessoa do TM ("porque ele odeia o divórcio", não "eu odeio"), que o formal já seguia; as referências suavizam para a 1ª pessoa, mas isso exige emendar o consonantal. Glossário +4 termos (malakh humano, minchah, bagad, maaser). Em 2026-07-24 |
| Joel | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 4 livros). 73 vv. validados, numeração hebraica (cap. 3 = 2.28-32; cap. 4 = cap. 3). Audit 3 flags (1 médio, 2 baixos): 2.4 simple alinhado ao formal em parashim ("soldados a cavalo", leitura "cavaleiros"); 2.17 mantido em "dominem" (Septuaginta e Vulgata), com nota nova nos dois registros para a alternativa "façam dela um provérbio", em que as referências divergem entre si. Glossário +6 termos (os quatro gafanhotos, asis, atsarah, shofar, nesekh, minchah). Em 2026-07-24 |
| Ester | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit em 2 escopos, 4 livros). 167 vv. validados. Audit 0 flags. Deus não é nomeado em nenhum dos registros (4.14 mantido indireto; a única ocorrência de "Deus" em cada arquivo está na nota que registra esse fato). Glossário +7 termos (birah, dat, achashdarpenim, saris, tabbaat, ets/madeiro, pur/Purim). Em 2026-07-24 |

## Novo Testamento

| Livro | formal | simple | Observações |
|-------|--------|--------|-------------|
| Filemom | verificado | verificado | Piloto NT. Traduzido do Nestle 1904, cross-checked (0 flags altos, 2 médios e 2 baixos corrigidos) e revisado contra o grego em 2026-07-22 |
| Mateus | verificado | verificado | Lote 6 (workflow, fluxo derivado). Traduzido em 8 blocos do Nestle 1904, montado e validado (1068 vv., omissões do texto crítico em 17.21, 18.11, 23.14 com notas), cross-check em 2 escopos: 1 flag alto corrigido (Arã em 1.3-4, ambos os registros), 4 correções da fórmula de cumprimento no simple (2.15, 17, 23; 4.14), 3 correções de consistência entre blocos ("pouca fé" no formal, fórmula do choro e ranger no simple, epiléptico), em 2026-07-23 |
| Lucas | verificado | verificado | Lote 8 (workflow, fluxo derivado). Traduzido em 7 blocos do Nestle 1904, montado e validado (1149 vv., omissões do texto crítico em 17.36 e 23.17 com notas; 22.43-44 e 23.34a traduzidos com nota de variante), cross-check em 3 escopos: 3 flags médios corrigidos no simple (1.37 "nada é impossível para Deus", 12.58, 17.10), consistência entre blocos: nomikos unificado em "perito na Lei" nos dois registros (distinto dos escribas), pandocheion "estalagem" no formal (distinto de katalyma 2.7), eleos "misericórdia" em 10.37 no simple; notas explicativas repetidas mantidas por decisão do usuário em 2026-07-23 |
| Marcos | verificado | verificado | Lote 1 (workflow). Traduzido em 4 blocos do Nestle 1904, montado e validado (674 vv.), cross-check 0 flags, 3 correções de consistência entre blocos em 2026-07-22 |
| Tito | verificado | verificado | Lote 1. Cross-check 0 altos/médios, 1 baixo corrigido (3.10) em 2026-07-22 |
| Judas | verificado | verificado | Lote 1. Cross-check 1 médio e 2 baixos corrigidos (vv. 7, 12, 16) em 2026-07-22 |
| Filipenses | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit). 104 vv. validados (1 tradutor Opus, sem blocos). Audit 4 flags (1 médio, 3 baixos): 2.12 corrigido nos dois registros (katergazesthe "desenvolvam"→"realizem"/"trabalhem", com nota) e 4.5 alinhado (epieikes "bondade"→"cordialidade" no formal, "gentileza" no simple); 2.16 (epechontes) mantido, escolha defensável já anotada. Glossário +5 termos (diakonos, phroneo, eritheia, teleios, politeuma). Em 2026-07-24 |
| 1 Tessalonicenses | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 89 vv. validados. Audit 3 flags (1 médio, 2 baixos) corrigidos: 2.15 ekdioxanton "perseguiram"→"expulsaram" nos dois registros (todas as referências convergem na expulsão); 2.16 simple alinhado ao aspecto durativo do formal ("impedindo-nos", não "tentam nos impedir"). Em 2026-07-24 |
| 2 Tessalonicenses | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 47 vv. validados. Audit 2 flags (1 médio, 1 baixo) corrigidos: 2.2 simple generalizado ("revelação do Espírito"→"mensagem de algum espírito", concordando com o anártrico grego e com o formal); 3.15 concordância de gênero unificada no masculino no simple ("não o tratem como inimigo"). Em 2026-07-24 |
| Colossenses | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 95 vv. validados. Audit 1 flag médio corrigido: 1.7 simple "no lugar de vocês" (sentido substitutivo indevido)→"em favor de vocês", alinhado ao formal e à fonte (hyper, não anti). Glossário +3 termos (pleroma, stoicheia tou kosmou, kephale). Em 2026-07-24 |
| 1 Timóteo | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 113 vv. validados. Audit 2 flags médios corrigidos no simple: 5.9 "fiel a um só marido" (leitura de qualidade moral)→"mulher de um só marido" (idioma de estado civil, alinhado a 3.2/3.12); 2.15 removida a adição de um referente não sustentado pela fonte ("e os que a rodeiam"), mantida a ambiguidade que o formal preserva. Em 2026-07-24 |
| 2 Timóteo | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 83 vv. validados. Audit 0 flags. Glossário +1 termo (paratheke). Em 2026-07-24 |
| Tiago | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 108 vv. validados. Audit 5 flags (2 médios, 3 baixos): 1.9 e 1.10 simple corrigidos de evento futuro para estado presente ("já tem"/"em que está"), alinhados ao formal e à fonte; 1.13 simple ajustado ("o mal não tem poder sobre Deus"→"Deus não pode ser tentado a fazer o mal"); 4.5 (ambos os registros, leitura minoritária já anotada com a alternativa majoritária) mantido sem alteração, por ser posição defensável e transparente. Glossário +7 termos (hypomone, makrothymia, peirasmos, dipsychos, threskeia, prosopolempsia). Em 2026-07-24 |
| 1 Pedro | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 105 vv. validados. Audit 0 flags. Glossário +1 termo (despotes, referente humano, distinto do título divino já listado). Em 2026-07-24 |
| 2 Pedro | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 61 vv. validados. Audit 1 flag médio corrigido: 1.3 simple "poder" (duplicava dynamis, já traduzida antes na mesma frase)→"a grandeza do seu caráter", restaurando arete como atributo distinto de poder. Terminologia do cap. 2 alinhada com Judas onde o grego coincide, sem forçar identidade onde diverge. Glossário +2 termos (arete, aselgeia). Em 2026-07-24 |
| 1 João | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 105 vv. validados. Audit 0 flags. Glossário +4 termos (antichristos, meno, hilasmos, ho presbyteros singular). Em 2026-07-24 |
| 2 João | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 13 vv. validados. Audit 1 flag baixo corrigido: 1.3 simple recolocado no indicativo futuro ("A graça... estarão conosco", não "que estejam"), alinhado ao grego e ao formal. Em 2026-07-24 |
| 1 Coríntios | verificado | verificado | Lote coríntio (workflow, fluxo derivado, gate único audit em 2 escopos). Traduzido em 5 blocos do Nestle 1904, cortados por unidade de argumento (1-4, 5-8, 9-11, 12-14 inteiro, 15-16), montado e validado (437 vv.). Audit 0 flags nos dois escopos. Consistência entre blocos: oikodomeo unificado em "fortalecer" no simple (8.1, 8.10 alinhados a 10.23 e 14.3-26; o formal mantém "edificar/edificação", preservando o elo com 3.9-17), e hagioi em 14.33 alinhado a "povo de Deus". 6.9 malakoi/arsenokoitai traduzidos sem eufemismo e sem categoria moderna, com nota longa do estado da discussão; 11.10 mantido literal, sem inserir "sinal de". Glossário +14 termos. Em 2026-07-24 |
| 2 Coríntios | verificado | verificado | Lote coríntio (workflow, fluxo derivado, gate único audit em 2 escopos). Traduzido em 2 blocos do Nestle 1904 (1-7, 8-13), montado e validado (256 vv.; a fonte tem 13 versículos no cap. 13, e a bênção tríplice é 13.13, não 13.14). Audit 2 flags corrigidos no simple: 7.11 ekdikesis restaurado como "punição" (não "vontade de corrigir o erro"), com zelos junto; 8.12 devolvido ao impessoal ("a oferta é bem aceita"), com nota do agente não declarado. Nota de YHWH acrescentada em 10.17, para igualar a convenção de 6.17-18. charis nos cap. 8-9 mantido com variação deliberada (ali é a coleta, não a graça teológica), exceção registrada no glossário. Glossário +6 termos. Em 2026-07-24 |
| Romanos | verificado | verificado | Lote paulino (workflow, fluxo derivado, gate único audit em 2 escopos). Traduzido em 4 blocos do Nestle 1904 (1-4, 5-8, 9-12, 13-16), montado e validado (432 vv.; o texto crítico omite 16.24, com nota em 16.23; doxologia 16.25-27 com nota de posição variável). Audit 3 flags (2 médios, 1 baixo) corrigidos no simple: 10.4 telos devolvido à ambiguidade do formal ("o fim da Lei é Cristo"), 14.23 katakekritai restaurado como "está condenado" (não "está errado"), 6.7 "acusação do pecado" → "absolvido do pecado". Consistência entre blocos: "irmãos e irmãs" uniformizado no simple (7.1, 7.4, 8.12); charis mantido com os dois termos por decisão do usuário, verificada a uniformidade dentro de cada trecho argumentativo. Formal segue a fonte contra a maioria das traduções em 5.1 (subjuntivo) e 14.19 (indicativo), ambos anotados; 16.7 Júnia mantida feminina. Glossário +24 termos. Em 2026-07-24 |
| Gálatas | verificado | verificado | Lote paulino (workflow, fluxo derivado, gate único audit). 149 vv. validados. Audit 1 flag médio corrigido: 4.17 simple "para que vocês fiquem dependendo delas" → "tenham interesse por elas" (zelo, não dependência; restaura o par do mesmo verbo grego no versículo). 3.16 sperma mantido no singular, com nota cruzando o coletivo hebraico zera; 5.19-22 preserva obras no plural e fruto no singular. Glossário +4 termos (paidagogos, anathema, eleutheria, sperma). Em 2026-07-24 |
| Efésios | verificado | verificado | Lote paulino (workflow, fluxo derivado, gate único audit). 155 vv. validados. Audit 1 flag médio corrigido: 5.31 simple "um só corpo" → "uma só carne", porque soma aparece quatro vezes antes (5.23, 28-30) para a igreja e o mistério do v. 32 depende da distinção; correção local, Gn 2.24 não alterado. 1.1 "em Éfeso" traduzido com nota dos colchetes da fonte; 5.22 sem verbo próprio no grego, suprido em itálico e anotado. Glossário +4 termos (epourania, oikonomia, arrabon, panoplia). Em 2026-07-24 |
| 3 João | verificado | verificado | Lote (workflow, fluxo derivado, gate único audit, 11 livros). 15 vv. validados. Audit 1 flag médio corrigido: 1.6 simple "de um jeito que agrada a Deus" (sentido diferente)→"de um jeito digno de Deus" (axios tou Theou), alinhado ao formal e à fonte. Em 2026-07-24 |
| João | verificado | verificado | Traduzido em 5 blocos do Nestle 1904 (1-4, 5-8, 9-12, 13-17, 18-21; 7.53-8.11 mantido inteiro no bloco 5-8), montado e validado (879 vv.). Audit em 2 escopos: 0 flags. Único ajuste de consolidação: o duplo "amém" joanino (25 ocorrências) estava inconsistente no simple entre blocos (18x parafraseado "Eu digo a verdade a você(s)", 7x literal "Em verdade, em verdade..."); unificado para a forma literal nos dois registros, alinhado ao formal e ao precedente já em uso em Mateus. 5.3b-4 e 7.53-8.11 (colchetes do N1904) traduzidos por inteiro com nota de variante textual, como em Lc 22.43-44 e Mc 16.9. 1.18 seguiu a leitura mais difícil do N1904 ("Deus unigênito"), com nota da variante "Filho unigênito". "Os judeus" mantido literal, nota única em 1.19. parakletos = "Consolador" (14.16, 26; 15.26; 16.7), cruzando com "Advogado" de 1Jo 2.1. Glossário +14 termos. Em 2026-07-25 |
