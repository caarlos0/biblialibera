# Guia de estilo: português brasileiro

Este documento fixa as decisões de linguagem que valem para os dois registros
(`formal` e `simple`). Toda tradução gerada pelo pipeline deve segui-lo. Mudanças
aqui exigem regerar ou revisar os livros já traduzidos, então altere com critério.

## Princípios

1. **Mesma exegese, registros diferentes.** As duas versões partem da mesma
   interpretação do original. Elas diferem em vocabulário e sintaxe, nunca em sentido.
2. **Português brasileiro real de hoje.** Nada de arcaísmos ("vós", "outrossim",
   mesóclise). Se uma construção não aparece em texto jornalístico ou fala culta
   atual, não entra.
3. **Fidelidade transparente.** Ambiguidade do original vira nota de rodapé,
   nunca é resolvida em silêncio.

## Decisões globais (valem para os dois registros)

### Nome divino
- YHWH (o tetragrama): **SENHOR**, todo em maiúsculas (renderizado em versalete
  na publicação).
- *Adonai YHWH*: "Senhor DEUS".
- Primeira ocorrência em cada livro recebe nota explicando o hebraico.

### Tratamento pronominal
- Regra geral: **você/vocês** nos dois registros. Nunca "vós"; destinatário
  plural é sempre "vocês", inclusive quando Deus fala a um grupo.
- **2ª pessoa do singular envolvendo Deus = "tu" integral** (tu, te, ti,
  contigo, teu/tua, verbos na 2ª pessoa), nos DOIS registros:
  - alguém falando **com** Deus: oração, salmo, súplica, voto, lamento
    ("SENHOR, tu me sondas e me conheces"; "Pois o Sheol não pode louvar-te");
  - **Deus falando** a um destinatário singular, diretamente, pelo Anjo do
    SENHOR falando como Deus, pela voz do céu ("Tu és o meu Filho amado") ou
    em oráculo profético em que o "eu" é Deus. Inclui coletivo personificado
    no singular do original ("Não temas, ó Jacó, meu servo").
  - O Decálogo (Êx 20.2-17; Dt 5.6-21) e as fórmulas de autoapresentação
    divina seguem esta regra ("Eu sou o SENHOR, teu Deus"; "Não matarás").
- **Jesus nos Evangelhos**: diálogo narrativo com Jesus ou de Jesus usa
  "você", como conversa real; o tu fica para a oração ao Pai (Pai Nosso,
  Getsêmani) e para o AT citado ("Deus meu, Deus meu, por que me
  abandonaste?").
- Humanos entre si: sempre você/vocês.
- Imperativos de tu: usar as formas naturais no PT-BR atual (vai, vem, toma,
  ouve, olha, sobe, lembra-te, sê). Formas arcaicas (faze, dize, traze)
  devem ser evitadas: preferir o futuro ("farás", "dirás"), frequente no
  próprio hebraico, ou reformular.
- Decisão do usuário, 2026-07-23; substitui a regra anterior (você também
  com Deus) e a exceção restrita ao Decálogo. Correção retroativa aplicada
  a todos os livros traduzidos.

### Nomes próprios
- Grafia consolidada no uso brasileiro (tradição Almeida): Jerusalém, Isaque,
  Ezequias. Não retransliterar nomes já estabelecidos.

### Diálogo e citações
- Diálogo com aspas duplas ("..."), citação dentro de citação com aspas simples ('...').
- Não usar travessão de diálogo.

### Linguagem de gênero
- Onde o original é gramaticalmente masculino mas claramente inclusivo
  (ex.: *adelphoi* dirigido à comunidade inteira):
  - `formal`: mantém "irmãos"; nota opcional na primeira ocorrência do livro.
  - `simple`: pode explicitar "irmãos e irmãs".
- Onde o original é especificamente masculino, os dois registros mantêm masculino.

## Registro formal

Tom (definição canônica em `docs/registers.md`): português culto
contemporâneo, o registro do bom jornalismo e da não-ficção séria. Natural
para um leitor adulto escolarizado; sem arcaísmos, sem burocratês, sem
solenidade inventada. Acompanha a forma e o ritmo do original sempre que a
fluência permitir.

- Períodos mais longos são aceitáveis quando espelham a estrutura do original.
- Sempre que possível, preserve imagens, paralelismos, repetições e jogos de palavras do texto original, recorrendo a notas quando necessário para explicá-los.
- Vocabulário teológico consolidado é permitido ("justificação", "santificação",
  "propiciação"), com nota explicativa na primeira ocorrência quando o termo for opaco.
- Pesos, medidas e moedas: **termos originais** (côvado, efa, siclo, denário),
  com nota de conversão aproximada na primeira ocorrência de cada livro;
  repetir a nota quando o termo reaparece longe da primeira (outro capítulo).

## Registro simple

Tom (definição canônica em `docs/registers.md`): linguagem do dia a dia,
compreendida na primeira leitura, no nível de quem terminou o ensino
fundamental: as frases da fala clara, não as do texto argumentativo.
Prioridade absoluta: compreensão na primeira leitura, inclusive para quem
nunca teve contato com a Bíblia.

- Frases curtas, ordem direta (sujeito, verbo, complemento). Uma ideia por frase.
- Vocabulário do cotidiano. Termos técnicos são parafraseados:
  "propiciação" vira "sacrifício que tira os pecados", "justificados" vira
  "aceitos por Deus como justos".
- Expressões idiomáticas e linguagem figurada que dificultem a compreensão
  imediata podem ser traduzidas pelo sentido, não ao pé da letra ("inclinar
  o ouvido" vira "escutar com atenção"). Isso é escolha de tradução, não vai
  marcado.
- Preserve o vocabulário bíblico essencial ("Deus", "Cristo", "Espírito Santo", "fé", "pecado", "discípulo" etc.) sempre que ele puder ser compreendido pelo contexto.
- Pesos, medidas e moedas: **convertidos para o sistema métrico** e valores
  compreensíveis ("cerca de 45 centímetros", "o salário de um dia").
- Pode desdobrar uma frase longa do original em várias, desde que sem perda de sentido.

## Notas de rodapé

Usar nota (`^[...]`, ver `docs/format.md`) quando:
1. O original permite mais de uma tradução defensável.
2. Há variante textual relevante entre manuscritos.
3. Há jogo de palavras intraduzível.
4. Termo original de medida/moeda (formal) ou conversão aproximada (simple, se a
   conversão for incerta).

Formato da nota: começa com a alternativa ou explicação, sem fórmulas longas.
Ex.: `^[Ou: "expansão". Hebraico: raqia.]`

Política por registro (decisão do usuário, 2026-07-23):
- **Toda nota acompanha o texto nos dois registros.** No simple, a redação
  da nota é simples como o texto ("Outra tradução possível: ...",
  "No grego, ...").
- Notas **eruditas** (jogo de palavras, comentário de motivo literário,
  detalhe do hebraico/grego) também entram no simple, reformuladas em
  linguagem simples; a derivação nunca as descarta.
- **Nota nunca é removida** em derivação, consolidação ou revisão; uma
  correção pode reformular a nota, nunca apagá-la. Notas repetidas são
  bem-vindas: quem lê um trecho curto no meio do livro não viu a primeira
  ocorrência, e sem a repetição a informação se perde.

## Consistência terminológica

Termos-chave seguem o glossário (`glossary.md`). O glossário vence qualquer
preferência local do tradutor ou do modelo. Termo novo recorrente descoberto
durante a tradução deve ser adicionado ao glossário antes de prosseguir.
