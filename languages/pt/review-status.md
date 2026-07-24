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
