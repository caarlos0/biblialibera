# Roadmap de tradução: português

Ordem sugerida para os livros que ainda faltam traduzir, dos mais fáceis para
os mais difíceis. Critério de dificuldade: não é só contagem de versículos, é
dificuldade real de tradução (ambiguidade sintática, densidade poética,
argumentação teológica, imagem apocalíptica, mudança de idioma-fonte dentro
do próprio livro).

Atualizado em 2026-07-26. O Novo Testamento e o Pentateuco estão completos;
faltam 11 livros do Antigo Testamento (55/66 livros traduzidos, 70% por
versículo). Como sempre, ao concluir um lote é o `review-status.md` que vira
a fonte da verdade sobre o que já foi traduzido; este roadmap não é
atualizado automaticamente e pode ficar desatualizado, sirva apenas como
guia de ordem.

## Nível 1 — Narrativa histórica contínua (7 livros, ~5 425 vv.)

Juízes-Samuel-Reis é uma história contínua (mesmo universo de Josué, já
traduzido); Crônicas reconta boa parte dos mesmos eventos, então se
beneficia de nomes e terminologia já fixados em Samuel/Reis. Prosa regular,
sem a densidade poética dos níveis seguintes.

| Livro | Vers. |
|---|---|
| Juízes | 618 |
| 2 Samuel | 695 |
| 2 Reis | 719 |
| 1 Samuel | 811 |
| 1 Reis | 817 |
| 2 Crônicas | 822 |
| 1 Crônicas | 943 |

## Nível 2 — Sapiencial (1 livro, 915 vv.)

Provérbios: poesia de paralelismo denso, mas gênero já testado em Jó/
Eclesiastes/Cântico dos Cânticos, todos já traduzidos; muitos termos de
sabedoria (kesil, evil, chinnam etc.) já fixados no glossário.

| Livro | Vers. |
|---|---|
| Provérbios | 915 |

## Nível 3 — Os mais difíceis (3 livros, ~2 994 vv.)

| Livro | Vers. | Por quê |
|---|---|---|
| Jeremias | 1364 | maior livro profético, estrutura não-cronológica, divergências conhecidas TM x LXX |
| Ezequiel | 1273 | visões/imagens extremas, alta densidade simbólica |
| Daniel | 357 | contém trechos em aramaico (2.4b-7.28), não só hebraico |

## Nota sobre Daniel e aramaico

Esdras também tem blocos em aramaico bíblico (4.8-6.18 e 7.12-26) e já foi
traduzido (lote de 2026-07-25): o tradutor (Opus) verteu o aramaico
diretamente do WLC (o texto aramaico está no mesmo arquivo, só a língua
muda), com uma nota única no versículo de transição marcando a troca de
idioma (`decisions/Ezra.md`, nota em 4.8 e 7.12). Nenhum ajuste de pipeline
foi necessário. O mesmo tratamento se aplica a Daniel: nenhuma pendência
real, só repetir o padrão já validado em Esdras.

## Ordem sugerida de lotes

Juízes primeiro (lote pequeno, fecha a transição direta de Josué). Depois
Samuel e Reis, cada um em 1-2 blocos por livro (todos > 600 vv., cabem no
padrão de chunking em capítulos já usado em Jó/Levítico/Números/
Deuteronômio). Crônicas por último dentro do Nível 1, já com o vocabulário
de nomes/genealogias fresco de Samuel/Reis. Provérbios como lote isolado
(sapiencial, não se mistura bem com a narrativa histórica). Jeremias,
Ezequiel e Daniel por último, na ordem que preferir entre si — nenhum
depende do outro.
