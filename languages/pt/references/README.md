# Referências de auditoria (nível de idioma: português)

Traduções em português, em domínio público, usadas SOMENTE para auditar o
sentido das traduções prontas. Complementam as referências de nível de
projeto em `references/` (BSB, Riveduta 1927); um idioma pode ter quantas
referências forem úteis.

## Regra de ouro

Referência de auditoria nunca é fonte de tradução. Nada aqui é copiado,
parafraseado ou "consultado para escolher a redação"; a tradução vem sempre
do texto original (`sources/`). A auditoria compara verso a verso e APONTA
divergências de sentido para julgamento; um flag é uma pergunta, não uma
correção.

## Corpora

| Dir | Tradução | Ano | Base textual (NT) | Licença | Fonte |
|---|---|---|---|---|---|
| `tb1917/` | Tradução Brasileira | 1917 | crítica (em parte) | Domínio público | [github.com/damarals/biblias](https://github.com/damarals/biblias) (TB.json, 2026-07-23) |

Convertida para o formato do repositório: um arquivo por livro (código OSIS),
linhas `<osisID>\t<texto>`, NFC, espaços colapsados. Autenticidade verificada
por amostragem (uso de "Jeová", marca da edição de 1917).

## Ressalvas de alinhamento

- **Versificação**: a TB segue a numeração inglesa nos Salmos (título não
  numerado), enquanto os osisIDs do projeto seguem a numeração hebraica do
  WLC; offset de 1-2 versos em cerca de 60 salmos. Alinhar por conteúdo.
- **Variantes textuais**: a TB traz entre colchetes versos do Textus Receptus
  que o texto crítico omite (ex.: Marcos 7.16, 9.44). Presença lá e ausência
  aqui em ponto de variante conhecida é esperado, não defeito.
- A TB usa "Jeová" para o tetragrama; o projeto usa "SENHOR" (decisão no
  guia de estilo). Isso nunca é flag.
