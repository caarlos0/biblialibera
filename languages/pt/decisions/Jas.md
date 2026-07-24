# Tiago: registro de decisões (workflow, 2026-07-24)

Lote de 11 livros (epístolas). Fluxo derivado (formal Opus, simple derivado
por Sonnet e verificado contra o Nestle 1904). Gate único: **audit** (BSB,
Riveduta 1927, TB 1917, alinhamento determinístico via
`pipeline/audit-align.js`). 108 versículos, 5 capítulos, sem lacunas de
versificação. Livro pequeno: 1 tradutor Opus, sem blocos.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 2 (1.9 e 1.10, ambos os registros) |
| Baixo | 3 (1.13 simple; 4.5 formal e simple) |

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 1.9 simple | "deve se orgulhar quando Deus o exaltar" (evento futuro) → "deve se orgulhar da posição alta que já tem diante de Deus" (estado presente) | Flag médio: *en tō hypsei autou* é frase nominal sem verbo no futuro; os três testemunhos (BSB "in his high position", Riv "della sua elevazione", TB "na sua exaltação") descrevem um estado atual, igual ao formal ("na sua exaltação"). O simple mudava a exegese de realidade espiritual presente para ato divino futuro |
| 1.10 simple | mesmo ajuste, companheiro do v.9 | Mesmo raciocínio: *en tē tapeinōsei autou*, particípio atemporal, estado presente, não condicional futuro |
| 1.13 simple | "o mal não tem poder sobre Deus" → "Deus não pode ser tentado a fazer o mal" | Flag baixo: *apeirastos estin kakōn* é sobre Deus não ser tentável, não sobre o poder do mal; a formulação anterior não correspondia a nenhuma das duas leituras já oferecidas na própria nota do versículo |
| 4.5 (ambos) | mantido sem alteração | Flag baixo, apenas para conhecimento: a leitura adotada (Deus como sujeito que anseia pelo espírito) segue uma tradição interpretativa minoritária real, e já está transparentemente anotada com a alternativa majoritária (espírito como sujeito); não é um erro, é uma escolha defensável e sinalizada |

Nenhuma nota removida na consolidação. Notas por registro: 37 (formal) / 37
(simple), sem perdas.

## Decisões exegéticas do tradutor (formal)

- 2.21, 2.24, 2.25 *dikaioō* = "justificar" per glossário (mesmo termo de
  Paulo), sem harmonizar nem sinalizar a tensão exegética entre os autores
  (ponto de atenção do lote, respeitado).
- 5.14 "ungindo-o com óleo", literal, sem glosa simbólica/médica (ponto de
  atenção do lote, respeitado).
- 3.6 imagens preservadas (fogo, curso da existência, Geena) com notas para
  *trochon tēs geneseōs* e *geenna*; 3.8/3.11-12 mantêm veneno e fonte
  doce/salgada sem paráfrase.
- 4.5 verso obscuro sem correspondência no AT; texto principal "Deus anseia
  com ciúme pelo espírito...", com nota das leituras alternativas.
- 2.20 mantido *argē* ("estéril") do Nestle 1904 com nota do jogo
  *erga*/*argē* e da variante "morta".
- Nomes: Elias (5.17), Abraão (2.21, 23), Isaque (2.21), Raabe (2.25), Jó
  (5.11) conforme grafia consolidada.
- tu/você: citações do AT/Decálogo em "tu" (2.8, 11); interlocutor fictício
  e destinatários em "você/vocês".

## Decisões de registro (deriver, simple)

- *adelphoi* → "irmãos e irmãs" per opção de inclusividade do guia de
  estilo; nota da 1ª ocorrência (1.2) mantida.
- *katakauchaomai*/*kauchaomai* (1.9-10, 3.14, 4.16) consistente com
  "orgulhar(-se)", preservando o paralelo irônico de 1.9-10.
- *dikaioō* → "aceito como justo" (coluna simple) em 2.21, 2.24, 2.25.
- *psychē* → "vida" (coluna simple) em 1.21 e 5.20, com nota apontando o
  grego.
- *parousia* → "volta" (coluna simple) em 5.7-8.
- 2.8 e 2.11: mantido "tu" nas citações do AT também no simple, per regra
  do guia de estilo para mandamentos divinos citados.
- Todas as 17 notas do formal carregadas, reformuladas em linguagem plana.

## Candidatos ao glossário incorporados

*hypomone*/*hypomeno* (perseverança/perseverar), *makrothymia*
(paciência), *peirasmos*/*peirazo* (provação/tentação, duplo sentido),
*dipsychos* (de ânimo dividido), *threskeia* (religião),
*prosopolempsia* (favoritismo). Ver `languages/pt/glossary.md`.
