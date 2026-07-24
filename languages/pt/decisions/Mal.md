# Malaquias: registro de decisões (workflow, 2026-07-24)

Fluxo derivado (formal Opus, simple derivado por Sonnet e verificado contra o
WLC). Gate único: **audit** (BSB, Riveduta 1927, TB 1917, alinhamento
determinístico via `pipeline/audit-align.js`). 55 versículos, 3 capítulos, sem
lacunas de versificação. Livro pequeno: 1 tradutor Opus, sem blocos, sem
varredura de consistência entre blocos.

## Versificação

O livro tem **3 capítulos** na numeração hebraica. Os versículos **3.19-24
correspondem a 4.1-6** nas Bíblias em português. Os osisIDs seguem a fonte
(WLC); há nota de versificação em 3.19. O alinhamento do audit contra as
referências (que numeram 4.1-6) foi resolvido em código pela âncora ordinal
acrescentada a `pipeline/audit-align.js` nesta rodada: com a janela antiga, por
osisID, os seis últimos versículos do livro não teriam candidato correto e
teriam produzido flags falsos.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 0 |
| Baixo | 1 (2.16, contradição entre registros) |

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 2.16 simple | "Porque **eu** odeio o divórcio" → "Porque **ele** odeia o divórcio"; "e odeio quem cobre de violência" → "e *odeia* quem cobre de violência" (verbo suprido, em itálico, como no formal); nota ampliada com "com o verbo na terceira pessoa" | Flag baixo: contradição entre registros. O hebraico `sane` é 3ª pessoa do singular; o formal seguiu o TM à letra e o simple tinha resolvido para a 1ª pessoa, alinhando-se às referências (BSB "I hate divorce", Riv "io odio il ripudio", TB "aborreço o divórcio"), que suavizam. As referências são testemunhas, não fonte de correção: a 1ª pessoa exige emendar o consonantal para `saneti`. O simple foi alinhado ao formal, e a alternativa ("quem odeia a esposa e se divorcia dela cobre de violência a sua veste") continua anotada nos dois registros |

Nenhuma nota removida na consolidação. Paridade de notas entre os registros:
42 em cada um, idênticas por capítulo (15/12/15).

## Decisões exegéticas do tradutor (formal)

- **1.2-3 "amei Jacó e odiei Esaú"**: vocabulário forte da fonte mantido no
  corpo do versículo; a nota explica a linguagem jurídica de eleição e
  rejeição. Não suavizado no texto. Em 1.3, `tannot` = "chacais", com nota
  para "pastagens".
- **1.8 `ein ra`**: vertido como pergunta ("isso não é mal?"), com nota
  registrando a leitura afirmativa irônica; o hebraico não traz partícula
  interrogativa.
- **1.11 `muqtar muggash`**: particípios sem tempo definido, lidos como
  presente ("queima-se... apresenta-se"), com nota da leitura futura.
- **1.13 `hippachtem`**: "resfolegam de desdém", com nota do literal e do
  *tiqqun soferim* (a forma antiga era "sobre mim", alterada por reverência).
- **2.3 `zera`**: "descendência", com nota para "semeadura/colheita"; o sujeito
  ambíguo da segunda metade do versículo também anotado.
- **2.6-9 `torah` do sacerdote** = "instrução", com nota cruzando 3.22, onde a
  mesma palavra é a "lei de Moisés".
- **2.12 `er we-oneh`**: "seja ele quem for", com nota do literal ("o que
  desperta e o que responde").
- **2.15**: crux reconhecida. Leitura adotada: Deus fez um só, com resto de
  espírito, buscando descendência de Deus; nota com duas alternativas.
- **2.16**: escolhida "Porque ele odeia o divórcio", com a alternativa
  ("aquele que odeia e se divorcia... cobre de violência a sua veste") em
  nota. Ver consolidação acima.
- **2.7 e 3.1 `malakh`** = mensageiro humano (o sacerdote; o precursor), nunca
  "anjo". Em 3.1, `malakh ha-berit` = "o mensageiro da aliança", com nota
  ligando ao nome do livro (Malaki = "meu mensageiro").
- **3.10**: `im lo` explicado na nota como fórmula de juramento; `ad beli day`
  = "sem medida", anotado.
- **3.20**: imagem preservada ("sol da justiça", "cura nas suas asas"), com
  nota sobre o disco solar alado.
- **Fórmula de disputa** uniforme no formal ("E vocês dizem:") em 1.2, 6, 7,
  13; 2.14, 17; 3.7, 8, 13. A pergunta do povo dirigida a Deus usa sempre
  "tu", conforme o guia de estilo.

## Decisões de registro (simple)

- Fórmula de disputa uniformizada em "Mas vocês perguntam: 'Como assim, ...?'".
  Em 3.13 o simple manteve a formulação própria do formal ("O que foi que
  dissemos contra ti?"), porque ali o próprio hebraico varia.
- Algumas passivas e impessoais do formal viraram voz ativa, por diretividade
  (1.11 "as pessoas queimam"; 3.16 "escreveram um livro de memória").
- "comportas do céu" simplificado para "janelas do céu" (mesma imagem, palavra
  mais corrente).
- Substantivos de clareza acrescentados em itálico ("um só *ser*" em 2.15).

## Glossário

Entradas acrescentadas nesta rodada a partir de Malaquias: `malakh` (referente
humano, compartilhada com Ageu), `minchah`, `bagad`, `maaser`.
