# Decisão de processo: gate de qualidade audit-only (2026-07-24)

A partir do lote 10, o pipeline de tradução usa **um único gate de qualidade: o
audit**. O estágio de **cross-check foi descontinuado**.

## O que muda

- `pipeline/workflows/translate-batch.js`: removido o estágio de cross-check;
  o audit passa a ser o único gate (fase `Audit`, um agente Sonnet por escopo).
  Retorno do workflow não traz mais `checks`, só `audits`.
- `CLAUDE.md`, skill `translate`, e este registro atualizados.
- Consolidação: não há mais comparação de gates. O `source` (língua original) é
  o único árbitro; as referências versionadas só testemunham.

## Por quê

Decisão do Lucas, com base no trial do lote 9 (Rute, Obadias, Naum,
Habacuque), em que os dois gates rodaram em paralelo:

1. **O audit é mais reproduzível.** Ele alinha a tradução às referências
   públicas versionadas em disco (BSB, Riveduta 1927, TB 1917) com o
   alinhamento calculado em código (`pipeline/audit-align.js`), à prova de
   versificação. **Não depende do que o modelo lembra** de uma tradução de
   referência. O cross-check comparava contra ASV/YLT/ARC/RV evocadas da
   memória do modelo: não reproduzível e sujeito a alucinar o que a referência
   diz. (Ressalva: o julgamento do audit ainda é um LLM Sonnet, então o
   conjunto de flags varia entre execuções; o que é determinístico é a
   ancoragem nas referências, não o veredito.)

2. **O que o cross-check pegava sozinho não valia o custo.** No trial, a
   contribuição exclusiva do cross-check foi, no atacado: 3 falsos positivos
   ("Selá omitido no simple", que é convenção vinculante do glossário) e
   pressão para remover clarificações legítimas do registro simple (Naum 2:9
   "cheia de gente", 3:13 "*fracas*"). Essas remoções deixam o texto pior de
   ler. O audit, no mesmo lote, só motivou correções de sentido (contradição
   entre registros em Obadias 1:11; singular/plural em Naum 1:14).

3. **Sobreposição quase nula** (1 de 13 issues pego pelos dois), mas os catches
   exclusivos do cross-check eram ou falsos positivos ou coisas que o dono do
   projeto **não quer corrigidas** (o simple pode clarificar). Logo, o critério
   antigo ("dropar quando o audit provar que pega tudo") não se aplica: a
   decisão foi tomada por outro fundamento (legibilidade + reprodutibilidade).

## Regra derivada para a consolidação

O registro simple **pode clarificar** o sentido para compreensão de primeira
leitura: isso é o propósito do registro, não "conteúdo adicionado" a ser
removido. Um flag só é acionável se a clarificação **mudar ou contradizer** o
sentido da fonte. Ver também `decisions/Nah.md` (2.9, 3.13, mantidos) e a
memória de sessão `gate-audit-only`.
