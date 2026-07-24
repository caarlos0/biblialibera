# Correção retroativa: vocabulário essencial no registro simple (2026-07-24)

Sweep transversal que restaurou vocabulário bíblico essencial achatado pelo
registro simple, codificou as famílias de termos no glossário para impedir a
recorrência, e acrescentou duas notas de jogo de palavras em Isaías.

## Origem

A partir de uma pergunta do Lucas sobre a necessidade de dois registros em
português, revisamos o que distingue o `formal` do `simple`
(`docs/registers.md`). Disso saíram três acréscimos às definições canônicas e
ao guia de estilo pt:

- **formal**: bullet "Literary features" (preservar imagem, repetição,
  paralelismo e trocadilho, com nota quando o efeito não se reproduz).
- **simple**: "reter vocabulário bíblico essencial quando compreensível pelo
  contexto"; e "idiomatismo traduzido pelo sentido, não marcado" (distinto da
  conexão implícita explicitada, que vai marcada).

Para aplicar isso ao que já estava traduzido, rodamos um audit dedicado nas
duas dimensões novas.

## O que o audit mediu

16 livros, dois registros, com subagentes Sonnet read-only (fonte = único
árbitro; glossário vinculante como override). Resultado:

- **formal / recursos literários**: quase nulo retroativamente (2 casos em
  Isaías; os sítios clássicos já tinham nota do audit retroativo anterior,
  commit 85ee04f). Zero em Lucas.
- **simple / vocabulário essencial**: 90 flags, concentrados e **sistemáticos
  por família de palavra**, não aleatórios. O deriver do simple achatava
  sempre o mesmo punhado de famílias teológicas, em livros diferentes:
  - *eleos* / ἐλεέω → "pena" / "bondade" / "compaixão" (Mateus, Marcos,
    Lucas), sendo violação dura: o glossário fixa "misericórdia" nos dois
    registros;
  - *ruach* → "ânimo" / "coragem" / "coração" (Gênesis, Isaías, Salmos),
    também glossário-fixo;
  - *temor de Deus* (yare/yirah) → "respeito" / "medo";
  - *qadash* (verbo) → "preparar para adorar" / "separar";
  - *kavod* / δοξάζω → "honra" / "louvar";
  - *tsaddiq* / δίκαιος (adjetivo) → "certo" / "bom" / "correto";
  - avulsos: *shuv*, *sozo*, *egeiro*, *aman*, *emet*, *graça*, *profetizar*,
    *chanan/rachum* na súplica "tem misericórdia".

Livros que saíram limpos: Obadias, Naum, Rute, Habacuque, Filemom, Judas,
Tito.

## Decisões do Lucas

1. **Aplicar todos os 90 flags de vocabulário**, incluindo os de julgamento
   (glória, temor, justo etc.), não só as violações duras de glossário.
2. **Reverter a família *metanoia* no glossário**: μετάνοια / μετανοέω passam
   a "arrependimento" / "arrepender-se" também no simple (antes o simple usava
   "mudança de vida", linha 90 do glossário). Isso exigiu recheck de *metanoia*
   em todo o NT já traduzido, não só nos versículos sinalizados.
3. **Manter μεταμέλομαι distinto**: continua "mudar de ideia" no simple
   (remorso sem conversão, Mt 27.3); os flags de Mt 21.30 e 21.32 não foram
   aplicados, para não apagar a distinção que o glossário guarda de propósito.

## O que foi feito

- **Glossário** (`languages/pt/glossary.md`): revertida a linha *metanoia*;
  reforçadas as observações de *eleos* e *ruach* ("não achatar para ..."); e
  adicionadas 11 famílias (yare/yirah, qadash verbo, kavod, tsaddiq, emet,
  chanan/rachum, aman, e no NT dikaios, propheteuo, sozo, egeiro). Essa é a
  correção durável: o glossário vence preferência local e é injetado no prompt,
  então derivações futuras deixam de reintroduzir os mesmos achatamentos.
- **Textos** (`translations/pt/simple/` de Gênesis, Êxodo, Salmos, Isaías,
  Jonas, Sofonias, Mateus, Marcos, Lucas): 90 correções de vocabulário mais a
  varredura de *metanoia* (Marcos 1.4/1.15/6.12; Lucas 3.3/3.8/5.32/24.47) e a
  extensão de consistência da ressurreição em Lucas 9.8/9.19 (*anistemi* →
  "ressuscitar"; a metáfora do pródigo em 15.24/15.32 foi mantida como "voltou
  a viver"). Um editor Sonnet por livro, trocando apenas o termo sinalizado e
  mantendo o tom do simple.
- **Notas literárias** (`translations/pt/{formal,simple}/Isa.md`): Isa 63.1
  (Edom/adom, Bozra/vindima, preparando o lagar de 63.3) e Isa 22.5
  (mehumah/mevusah/mevukhah), nos dois registros conforme a política de notas.

## Verificação

- `npm run validate` OK nos 18 arquivos (9 livros × 2 registros).
- Grep confirmou zero resíduo de "mudar/mudança de vida" no NT e que os "tenha
  pena" remanescentes são *splanchnizomai* (Mc 9.22 etc.), corretos e fora de
  escopo.
- Registros formal e simple permanecem `status: checked` (o audit é o gate;
  a promoção a `reviewed` continua sendo revisão humana).
