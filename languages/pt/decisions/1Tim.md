# 1 Timóteo: registro de decisões (workflow, 2026-07-24)

Lote de 11 livros (epístolas). Fluxo derivado (formal Opus, simple derivado
por Sonnet e verificado contra o Nestle 1904). Gate único: **audit** (BSB,
Riveduta 1927, TB 1917, alinhamento determinístico via
`pipeline/audit-align.js`). 113 versículos, 6 capítulos, sem lacunas de
versificação. Livro pequeno: 1 tradutor Opus, sem blocos.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 2 (5.9 simple; 2.15 ambos os registros) |
| Baixo | 0 |

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 5.9 simple | "fiel a um só marido" (leitura de qualidade moral) → "mulher de um só marido" (idioma de estado civil), com nota cruzando 3.2/3.12 | Flag médio: *henos andros gynē* é descritor de estado civil (casada uma única vez), igual à construção paralela usada para bispo e diácono (3.2, 3.12), onde ambos os registros já mantêm o estado civil. O simple deslocava o sentido para uma qualidade (fidelidade) não afirmada pelo idioma, quebrando a consistência interna com o restante da carta |
| 2.15 simple | removida a adição "e os que a rodeiam" | Flag médio: o grego tem uma célebre incongruência gramatical (*sōthēsetai*, singular, seguido de *meinōsin*, plural), com referente não declarado. O formal preserva a ambiguidade fielmente (nota, sem sujeito suprido); o simple havia suprido um referente específico não sustentado pela fonte nem por nenhum dos três testemunhos, uma resolução exegética que o formal deliberadamente evita |

Nenhuma nota removida na consolidação. Notas por registro: 38 (formal) / 40
(simple, 2 a mais que o formal, sem perdas).

## Decisões exegéticas do tradutor (formal)

- Timóteo tratado por "você" (humano a humano) em toda a carta.
- 2.11-12 *hēsychia* "silêncio" com nota (quietude/tranquilidade, mesma
  raiz de 2.2); *authentein* anotado como hápax de sentido lexical
  debatido, sem posicionamento teológico (ponto de atenção do lote,
  respeitado); *gynē*/*anēr* (mulher/esposa, homem/marido) anotados como
  ambíguos.
- 2.15 *teknogonia* "maternidade" com nota da dificuldade e da mudança
  singular→plural, sem resolver.
- 3.16 hino de seis linhas paralelas mantido; variante *Hos*/*Theos* e
  *edikaiōthē en pneumati* anotadas.
- 6.10 "o amor ao dinheiro é raiz de todos os males", nota fixando o
  sujeito (*philargyria*, não o dinheiro em si) e a ausência de artigo em
  "raiz" (evita a leitura popular "dinheiro é a raiz de todo mal").
- Cap. 3 glossário aplicado: bispo (nota ligando a presbítero), diácono,
  presbíteros.
- 1.11/6.15 *makarios* "bendito" (atributo divino) com nota distinguindo do
  uso das bem-aventuranças.
- Notas de variante textual em 1.4, 3.16, 4.10, 5.16, 6.21; ambiguidades de
  genitivo em 3.6 e 6.2.

## Decisões de registro (deriver, simple)

- 2.11-12: literal "não permito que a mulher ensine nem tenha autoridade
  sobre o homem" per ponto de atenção do lote, com nota explicando que
  *authentein* é hápax de sentido debatido ("ter autoridade" vs. "dominar,
  tomar o controle"), sem resolução teológica; nota de *gynē*/*anēr*
  também carregada.
- 3.16: as seis linhas do hino preservadas como continuações visuais dentro
  do parágrafo único do versículo (sem linha em branco, per gramática do
  parser), mantendo a estrutura hínica visível.
- 6.10: "o amor ao dinheiro é raiz de todo tipo de mal", nota explícita de
  que *philargyria* (amor ao dinheiro) é o sujeito gramatical, não o
  dinheiro, e que "raiz" é anártrico no grego.
- 6.1-2 "sob o jugo da escravidão" mantido literal per formal, consistente
  com a decisão do projeto de não suavizar contextos de escravidão real.
- Glossário aplicado: bispo (3.1-2), diácono (3.8-13), presbítero(s) (3.1
  nota, 5.1, 5.17, 5.19).

## Candidatos ao glossário incorporados

*philargyria*/*aphilargyros* (amor ao dinheiro). Ver
`languages/pt/glossary.md`. Não incorporados nesta rodada: *pistos ho
logos* (fórmula fixa "Fiel é esta palavra", 1.15; 3.1; 4.9), *mesitēs*
(mediador, 2.5), *antilytron* (resgate, 2.6) — revisitar se recorrerem em
lotes futuros das Pastorais.
