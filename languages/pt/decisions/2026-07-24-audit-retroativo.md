# Audit retroativo dos livros pré-audit (2026-07-24)

Ao adotar o gate audit-only (ver `2026-07-24-audit-only.md`), os 12 livros que
foram para `checked` **antes** de o audit existir nunca tinham passado por ele:
só pelo cross-check. Este registro documenta o audit retroativo desses livros e
as correções consolidadas.

Método: `pipeline/workflows/audit-books.js` (workflow só de audit, não
re-traduz), um auditor Sonnet por escopo (~230 versos), contra as referências
versionadas (BSB, Riveduta 1927, TB 1917) com alinhamento em código
(`pipeline/audit-align.js`). 54 auditores, ~9.650 versos.

## Placar

**53 flags: 3 high, 27 medium, 23 low.** Zefanias, Tito e Filemom saíram
limpos (0 flags). Isso é evidência empírica forte do audit-only: **o audit
achou 3 erros HIGH e 27 MEDIUM reais em livros que o cross-check já tinha dado
por "verificados"**. A revisão paralela dos logs do cross-check (mesma data)
confirmou o contrário no sentido inverso: dos 21 edits que o cross-check havia
motivado nesses livros, 0 eram dano de legibilidade a desfazer.

## HIGH (3), corrigidos

- **Êxodo 38:24 (simple):** dizia "setecentos e trinta pedaços de **prata**"; a
  fonte diz que tudo é **ouro** (29 talentos + 730 siclos). Corrigido para ouro
  e o total em kg recalculado (~994 kg). A prata só aparece no v. 25.
- **Isaías 41:2 (simple):** "vitória" para צֶדֶק (*tsedeq* = justiça); o formal
  já trazia "justiça". Corrigido; a nota mantém "vitória" como alternativa.
- **Judas 23 (formal):** "salvem-nos, arrebatando-os". Falso positivo
  gramatical (a forma assimilada de "salvem-**os**", verbo em -m + os → -nos,
  consistente com "arrebatando-os"), mas genuinamente ambíguo para o leitor
  (parece "salve a nós"). Desambiguado para "salvem essas pessoas,
  arrebatando-as". A fonte grega (οὓς) é 3ª pessoa.

## MEDIUM (27), corrigidos

- **Gênesis 15:6 (simple):** "o aceitou como justo" → "considerou isso como
  justiça" (o creditado é o ato de crer, alinhado ao formal; texto-prova da
  justiça imputada).
- **Gênesis 12:2; 19:18:** nota acrescentada (imperativo/resultado "sê uma
  bênção"; *adonai* singular, mesma crux já anotada em 18:3).
- **Êxodo 22:8:** nota acrescentada (*ha'elohim* = "Deus" ou "os juízes", já
  anotada em 21:6).
- **Salmos 22:30 (formal):** "poderosos" → "ricos" (*dishnei*).
- **Salmos 44:4:** "amavas" → "favoreceste" / simple "tinhas prazer neles"
  (*ratsa* = favor, não amor).
- **Salmos 149:4:** "vitória" → "salvação" (*yeshuah*).
- **Salmos 89:20 (simple):** "jovem" → "escolhi um homem" (unificado à leitura
  do formal "escolhido"; *bachur*).
- **Salmos 110:3 (simple):** unificado ao formal (o orvalho da juventude
  pertence ao destinatário).
- **Isaías 5:9:** "jurou/jurar" → "declara/dizer" (a fonte é elíptica, sem verbo
  de juramento).
- **Isaías 38:14:** "vem em meu socorro" → "sê o meu fiador" (*arav*, imagem de
  fiança).
- **Isaías 44:4:** "no meio das águas" → "no meio da relva" (o broto é entre a
  relva; a água é dos salgueiros).
- **Jonas 1:16 (simple):** "muito respeito" → "muito medo" (*yare gadol*).
- **Jonas 2:10:** unificado em "pertence ao SENHOR" + nota ("vem do SENHOR"
  como alternativa).
- **Mateus 5:39:** unificado na leitura pessoal ("a quem é mau") + nota ("ao
  mal", impessoal).
- **Mateus 6:27:** unificado em "estatura" (simple "um palmo à sua altura") +
  nota ("tempo de vida").
- **Mateus 26:26 (simple):** "deu graças" → "abençoou" (*eulogesas*, distinto de
  *eucharistesas* no v. 27).
- **Marcos 15:17; 15:20 (simple):** "capa vermelha" → "capa roxa" (*porphyra* =
  púrpura).
- **Lucas 9:41 (simple):** "que não segue o caminho certo" → "perversa"
  (*diestrammene*).

## LOW (selecionados; corrigidos)

- **Gênesis 18:1 (formal):** nota "carvalhos ou terebintos".
- **Salmos 4:8:** "vinho" → "vinho novo" (*tirosh*).
- **Salmos 27:4; 71:16:** notas de ambiguidade (buscar/meditar; análise da
  frase).
- **Salmos 35:13 (simple):** unificado ao formal (a oração voltava ao peito).
- **Salmos 147:5 (simple):** "sabedoria" → "entendimento" (*tevunah*).
- **Salmos 147:6 (simple):** "levanta" → "sustém" (*me'oded*).
- **Isaías 1:27 (simple):** causal → instrumental ("resgatada pelo direito").
- **Isaías 19:11:** nota (*qedem* = "antigos" ou "do oriente").
- **Isaías 42:6 (simple):** "acordo" → "aliança" (*berit*).
- **Jonas 1:4 (simple):** "mandou" → "lançou" (causativo divino).
- **Mateus 26:16 (simple):** "esperava a hora certa" → "ficava procurando uma
  oportunidade" (*ezetei*, busca ativa).
- **Lucas 1:17 (simple):** "preparar o caminho" → "vai adiante do Senhor" (o que
  este verso diz; "preparar o caminho" é 1:76).
- **Lucas 2:52 (simple):** "idade" → "estatura" (*helikia*).
- **Lucas 23:42 (simple):** "como rei" → "para o seu reino" (*basileia*, o
  objeto é o reino).

## Não acionados (com razão)

- **Gênesis 14:22; Êxodo 3:19; Mateus 16:19 e 18:18:** ambiguidades já anotadas
  e leituras defensáveis; sem mudança.

Todos os arquivos revalidados (contagem exata), sem em dash, nenhuma nota
perdida (só acrescentadas). Consultar também a memória `gate-audit-only`.
