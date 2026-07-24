# Joel: registro de decisões (workflow, 2026-07-24)

Fluxo derivado (formal Opus, simple derivado por Sonnet e verificado contra o
WLC). Gate único: **audit** (BSB, Riveduta 1927, TB 1917, alinhamento
determinístico via `pipeline/audit-align.js`). 73 versículos, 4 capítulos, sem
lacunas de versificação. Livro pequeno: 1 tradutor Opus, sem blocos, sem
varredura de consistência entre blocos.

## Versificação

O livro tem **4 capítulos** na numeração hebraica. O capítulo 3 (5 versículos)
corresponde a **2.28-32** nas Bíblias em português, e o capítulo 4 corresponde
ao **capítulo 3**. Os osisIDs seguem a fonte (WLC); há nota de versificação em
3.1. O alinhamento do audit contra as referências foi resolvido em código pela
âncora ordinal acrescentada a `pipeline/audit-align.js` nesta rodada: com a
janela antiga, por osisID, o capítulo 4 inteiro estaria deslocado em 20
posições e teria produzido flags falsos em todos os 21 versículos.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 1 (2.4, contradição entre registros) |
| Baixo | 2 (2.17 formal e simple) |

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 2.4 simple | "Correm como **cavalos de guerra**" → "Correm como **soldados a cavalo**" | Flag médio: contradição entre registros. `parashim` divide-se entre "cavaleiros" e "cavalos de guerra"; o formal escolheu "cavaleiros" (com Riveduta, TB 1917 e a Septuaginta) e o simple tinha ido para o animal (com a BSB, "swift steeds"). O formal é a linha de base exegética e o estágio de derivação não muda exegese: o simple foi alinhado, em vocabulário corrente. A ambiguidade continua anotada nos dois registros |
| 2.17 formal | nota nova: 'Ou: "para que as nações façam dela um provérbio". O verbo hebraico mashal pode significar "dominar" ou "usar como dito de escárnio"; a Septuaginta e a Vulgata leem "dominar"' | Flag baixo: ambiguidade real não anotada. `limshol bam goyim` divide-se entre *mashal* I ("dominar") e *mashal* II ("fazer provérbio, zombar"). BSB e Riveduta leem "provérbio/escárnio", TB 1917 lê "dominar": as referências discordam entre si, o que confirma a ambiguidade. A tradução foi **mantida** ("para que as nações a dominem"), pelo apoio da Septuaginta (κατάρξαι) e da Vulgata (*dominentur*); só faltava a nota |
| 2.17 simple | nota equivalente, em linguagem plana | Mesmo flag, mesmo tratamento; texto mantido |

Nenhuma nota removida na consolidação. Paridade de notas entre os registros:
49 em cada um (após as duas notas novas), idênticas por capítulo (16/17/3/13).

## Decisões exegéticas do tradutor (formal)

- **1.4 e 2.25, os quatro gafanhotos** (`gazam`, `arbeh`, `yeleq`, `chasil`):
  quatro termos distintos ("cortador / migrador / devorador / destruidor"),
  sempre na ordem da fonte em cada versículo (a ordem muda em 2.25), com nota
  na 1ª ocorrência registrando que a identificação é incerta (espécies, fases
  do inseto ou nomes populares do estrago). `arbeh` e `yeleq` alinhados com
  Naum 3.15-17, já traduzido.
- **2.13**: rendição idêntica à de Jonas 4.2 nos dois registros ("clemente e
  compassivo, paciente e cheio de bondade leal, e se arrepende de enviar a
  desgraça"), com nota da fórmula de Êxodo 34.6-7. Em 2.14 o `nicham` avulso
  (fora da fórmula fixa) segue o mapeamento geral do glossário.
- **2.23 `ha-moreh li-tsedaqah`**: escolhida "a chuva de outono na medida
  certa", pelo paralelismo com `geshem moreh u-malqosh` no próprio versículo;
  a nota traz "o mestre para a justiça".
- **2.18**: verbos mantidos no passado, com nota da leitura futura ("se
  mostrará zeloso").
- **2.20 "porque fez coisas grandiosas"**: sujeito deixado ambíguo, com nota
  (o invasor ou o SENHOR), já que 2.21 usa a mesma fórmula com o SENHOR.
- **4.10**: inversão deliberada de Isaías 2.4. O vocabulário casa exatamente
  com o de Is 2.4 já traduzido em cada registro ("arados" / "podadeiras" no
  formal; "arados" / "facas de cortar plantas" no simple), invertido; a nota
  registra a inversão e o literal `ittim` (as relhas de arado).
- **4.14 `emeq he-charuts`**: "vale da decisão", com nota de "vale do trilho /
  da sentença" (a imagem do trilho combina com a colheita do v. 13).
- **4.21**: adotado "vingarei o sangue deles, que ainda não vinguei" (pelo
  contexto de 4.19), com nota do literal e da leitura "purificarei".
- **3.1**: "Espírito" maiúsculo (glossário `ruach`); `kol basar` = "todos os
  seres humanos", com nota.
- **1.10 e 1.11**: notas dos duplos sentidos `aval` ("estar de luto" /
  "secar") e `hovishu` ("envergonhar-se" / "secar"), que sustentam o trocadilho
  do capítulo.
- **Pronomes**: "tu" em 1.19-20, 2.17 e 4.11 (fala dirigida a Deus); "vocês"
  no restante. Em 4.11 evitado o arcaico "faze": "Manda descer".

## Decisões de registro (simple)

- 2.13 espelha a rendição de Jonas 4.2 no simple, adaptada à terceira pessoa.
- 3.2: "servos e servas" (formal) → "escravos e escravas", conforme a coluna
  simple do glossário (`shifchah`) e a própria nota do formal, sem mudar a
  exegese.
- 4.10 usa o vocabulário do próprio Isaías 2.4 no simple ("facas de cortar
  plantas"), em vez de cunhar termo novo, para que as duas inversões
  compartilhem o léxico entre os livros.

## Glossário

Entradas acrescentadas nesta rodada a partir de Joel: `gazam/arbeh/yeleq/chasil`,
`asis`, `atsarah`, `shofar`, `nesekh`, `minchah` (compartilhada com Malaquias).
