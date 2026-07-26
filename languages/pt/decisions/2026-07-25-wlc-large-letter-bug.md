# Bug de normalização do WLC: letras grandes/pequenas/suspensas (2026-07-25)

## O problema

`pipeline/normalize-wlc.js` tokenizava cada palavra hebraica com a regex
`/<w [^>]*>([^<]*)<\/w>/`, que não reconhece um `<w>` cujo conteúdo contenha
uma tag aninhada. O OSIS do OpenScriptures Hebrew Bible marca certas letras
da tradição massorética (letras grandes, pequenas ou suspensas — fenômeno
raro, mas real, de ~10 versículos em todo o Tanakh) com um `<seg>` aninhado
dentro do próprio `<w>`, por exemplo:

```xml
<w ...>מִשְׁפָּטָ֖/<seg type="x-large">ן</seg></w>
```

Como a regex não reconhecia esse `<w>`, a palavra inteira era descartada em
silêncio, sobrando só o conteúdo do `<seg>` interno (a letra especial
isolada) ou nada. O resultado: 10 versículos em 9 livros do corpus WLC
ficaram com texto hebraico truncado/corrompido em `sources/wlc/*.txt`,
incluindo o Shemá (Dt 6.4) e outros versículos famosos por causa exatamente
dessa mesma marca escribal.

## O achado

Descoberto durante a consolidação do lote de Números (27.5), onde o
tradutor já tinha contornado o problema com nota. Uma varredura completa do
XML original (`github.com/openscriptures/morphhb`, wlc/*.xml) contra o
padrão do bug encontrou exatamente 10 versículos afetados:

| Versículo | Palavra afetada | Status do livro |
|-----------|------------------|------------------|
| Dt 6.4 (Shemá) | שְׁמַע ("ouve") e אֶחָד ("um") | Não traduzido ainda |
| Is 44.14 | אֹרֶן ("pinheiro/loureiro") | Traduzido (lote 5) |
| Jr 39.13 | וּנְבוּשַׁזְבָּן ("Nebuzarba", nome próprio) | Não traduzido ainda |
| Jó 38.13, 38.15 | רְשָׁעִים ("os perversos") | Traduzido nesta sessão |
| Jz 18.30 | מְנַשֶּׁה ("Manassés", nun suspenso) | Não traduzido ainda |
| Lv 11.42 | גָּחוֹן ("ventre") | Traduzido nesta sessão |
| Nm 27.5 | מִשְׁפָּטָן ("o caso delas") | Traduzido nesta sessão |
| Pv 16.28 | וְנִרְגָּן ("e o difamador") | Não traduzido ainda |
| Sl 80.14 | מִיַּעַר ("da floresta") | Traduzido (lote 3) |

## A correção

1. `pipeline/normalize-wlc.js`: adicionado um passo que desembrulha
   `<seg type="x-large|x-small|x-suspended">X</seg>` aninhado em `<w>` para
   texto plano antes da tokenização, preservando a letra especial como parte
   normal da palavra.
2. Reprocessado o XML original contra os 9 arquivos `sources/wlc/*.txt`
   afetados; `diff` contra a versão anterior confirmou que SOMENTE essas 10
   linhas mudaram em todo o corpus de 23.213 versículos — nenhuma outra
   linha foi tocada.
3. Nos livros já traduzidos (Isaías, Jó, Levítico, Números, Salmos), o texto
   das traduções em si já estava correto: os tradutores tinham reconstruído
   corretamente a palavra que faltava (por conhecimento geral do texto
   hebraico, no caso de Isaías e Salmos, traduzidos antes desta sessão; por
   nota explícita de fonte danificada, no caso de Jó, Levítico e Números,
   traduzidos nesta sessão). Nenhuma mudança de tradução foi necessária;
   apenas as notas de rodapé que descreviam a fonte como "danificada" ou
   "truncada" foram removidas ou reescritas (Lv 11.42, Nm 27.5, Jó 38.13),
   já que a informação que elas registravam deixou de ser verdadeira.
4. Dt 6.4, Jr 39.13, Jz 18.30 e Pv 16.28 ainda não foram traduzidos; a
   correção da fonte já garante que a tradução futura desses livros parta
   do texto correto, sem exigir nenhuma ação retroativa.

## Porquê registrar

Este é um bug de pipeline, não uma decisão exegética; fica aqui (e não em um
`decisions/<Livro>.md`) porque atravessa vários livros e nenhum dos logs
por livro é o lugar certo para um bug de infraestrutura. Os logs de Jó,
Levítico e Números remetem a este arquivo.
