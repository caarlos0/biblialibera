# 2 Coríntios: registro de decisões (workflow, 2026-07-24)

Fluxo derivado (formal Opus, simple derivado por Sonnet e verificado contra o
Nestle 1904). Gate único: **audit** (BSB, Riveduta 1927, TB 1917, alinhamento
determinístico via `pipeline/audit-align.js`), em dois escopos. 256
versículos, 13 capítulos, traduzidos em **2 blocos** (1-7: 132 vv.; 8-13:
124), montados e submetidos à varredura de consistência. Lote coríntio,
continuação direta do lote paulino.

## Versificação

A fonte (Nestle 1904) tem **13 versículos no cap. 13**, e a bênção tríplice é
**13.13**. BSB e Riveduta trazem 14, porque separam as saudações do v. 12 em
dois versículos; a TB 1917 acompanha a fonte. Os osisIDs seguem a fonte, com
nota de versificação em 13.13.

O alinhamento do audit foi simulado antes do lote: a união de âncoras do
`audit-align.js` entrega BSB 13.14 como candidato para o nosso 13.13, então o
deslocamento não produziu flags falsos e nenhuma mudança de pipeline foi
necessária.

## Placar do audit

| Severidade | Flags |
|------------|-------|
| Alto | 0 |
| Médio | 1 (7.11) |
| Baixo | 1 (8.12) |

## Escolhas do orquestrador (consolidação)

| Ponto | Escolha | Base |
|-------|---------|------|
| 7.11 simple | "que cuidado, que vontade de corrigir o erro!" → "que zelo, que punição!" | Flag médio: contradição entre registros. *ekdikesis* é punitivo (a punição imposta ao ofensor), e o simple o tinha reformulado como intenção restauradora, que é outra qualidade sendo elogiada. Riveduta ("punizione") e TB ("vingança") convergem com o formal ("punição"). Corrigi também *zelos* na mesma lista, que o simple havia achatado para "cuidado": é o item vizinho da mesma enumeração de seis, e "zelo" é vocabulário essencial que o registro simple deve reter |
| 8.12 simple | "Deus aceita a oferta" → "a oferta é bem aceita", com nota nova do agente não declarado | Flag baixo: *euprosdektos* é impessoal e não nomeia quem aceita. O formal preservava a indeterminação ("ela é bem aceita"), e o simple a resolvia teologicamente, sem nota. As três referências mantêm o impessoal. Corrigido para o impessoal e acrescentada nota registrando as duas possibilidades (Deus ou os que recebem a coleta) |
| 10.17 (ambos) | acrescentada à nota a equivalência "Senhor" = YHWH, como já havia em 6.17-18 | Varredura de consistência: a convenção da nota de YHWH em citações do AT existia no bloco 1 (6.17, 6.18) e sumia no bloco 2, na citação de Jeremias 9.23-24, onde o grego também traz *Kyrios* por YHWH. Nota acrescentada, nunca removida |
| *charis* em 8-9 | mantida a variação, sem edição | A varredura apontou tensão com a regra do glossário ("um só termo por trecho argumentativo"). A variação é deliberada e foi instruída no ponto de cuidado do lote: em 8-9 *charis* não é a graça teológica, e sim a coleta, a generosidade, o privilégio e o donativo. A nota de 8.1 mapeia o arco semântico inteiro. Registrei a exceção na linha de *charis* no glossário, para que ela não seja lida como drift em auditorias futuras |

Nenhuma nota removida. A contagem por capítulo do arquivo montado bate com a
dos dois fragmentos; a única diferença é a nota acrescentada em 8.12 no
simple (17 contra 16 no cap. 8).

## Decisões exegéticas do tradutor (formal)

- **1.3 *oiktirmoi***: "compaixões", no plural, com nota distinguindo de
  *eleos* ("misericórdia"), conforme o glossário. **1.3-7**: *paraklesis* e o
  verbo correspondente aparecem dez vezes, formando o tema de abertura; a raiz
  foi mantida em todas.
- **1.12**: nota de *sarx* plantada como remissão para 1.17; 5.16 e 10.2-4,
  onde o mesmo campo semântico volta.
- **1.13**: jogo de palavras entre *anaginoskein* ("ler") e *epiginoskein*
  ("compreender"), que o português não reproduz, registrado em nota.
- **1.22 e 5.5 *arrabon***: "penhor", conforme a entrada do glossário vinda de
  Efésios 1.14, com nota do termo comercial.
- **2.14 *thriambeuo***: a imagem do cortejo triunfal romano, com a
  ambiguidade do papel de quem é conduzido registrada em nota.
- **3.6 *gramma*/*pneuma***: par mantido, com a maiúscula do Espírito e nota de
  que *gramma* é a letra escrita, não "a legalidade".
- **3.17**: "o Senhor é o Espírito" traduzido como está, sem resolver a
  relação, com nota.
- **5.14**: adotado o genitivo subjetivo (o amor que Cristo tem por nós), com o
  objetivo em nota.
- **5.21**: mantida a formulação dura da fonte ("ele o fez pecado por nós"),
  sem parafrasear para "oferta pelo pecado" no corpo do versículo; a
  alternativa vai em nota.
- **6.14-7.1**: traduzido normalmente, com nota registrando o vocabulário
  atípico e a discussão sobre ser uma inserção, sem tratar a questão como
  decidida. *Beliar* transliterado, com nota.
- **10-13**: ironia sustentada, preservada sem glosas dentro do texto.
  *hyperlian apostoloi* = "os superapóstolos", com nota da ironia, distinto de
  *pseudapostoloi* = "falsos apóstolos". *kauchaomai* com raiz única em todo o
  "discurso do louco".
- **12.7 *skolops***: traduzido sem especular sobre a natureza do problema,
  com nota; o mesmo para *angelos Satana*.
- **Variantes anotadas**: 1.6 (ordem das orações), 1.10 ("e nos livra", no
  presente), 1.12 (*haplotes* contra *hagiotes*, que diferem por uma letra),
  1.15 ("uma segunda alegria").

## Decisões de registro (simple)

- *diakonia* traduzido por "ministério" nos capítulos 3-5 e por "serviço" nos
  capítulos 8-9, onde designa o serviço da coleta; a diferença é deliberada e
  está anotada.
- *haplotes* flexionado entre "generosidade" e "inteireza" conforme o
  contexto, com as remissões cruzadas de 8.2, 9.11 e 11.3 intactas.
- *sarx* dividido por sentido, como em Gálatas, com a remissão plantada em
  1.12.

## Glossário

Entradas acrescentadas a partir de 2 Coríntios: `thriambeuo`,
`gramma/pneuma`, `haplotes`, `skolops`, `hyperlian apostoloi`, `Beliar`. A
linha de `charis` recebeu a exceção dos capítulos 8-9.
