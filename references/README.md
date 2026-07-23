# Audit reference translations (project level)

Public-domain translations of the critical text used ONLY to audit meaning in
finished translations. They apply to every target language.

## Hard rule

Reference texts are never a translation source. Translators never copy from,
paraphrase, or translate these texts; translation always comes from the
original-language sources in `sources/` (WLC, Nestle 1904). The audit compares
a finished translation against these references verse by verse and FLAGS
divergences of meaning for a human/orchestrator to judge. A flag is a question,
not a correction.

Language-level references (in the target language itself) live in
`languages/<lang>/references/`; a language may have any number of them, under
the same rule.

## Corpora

| Dir | Translation | Language | Year | Textual basis (NT) | License | Source |
|---|---|---|---|---|---|---|
| `bsb/` | Berean Standard Bible | English | 2023 | eclectic critical text | Public domain (CC0) | [ebible.org/details.php?id=engbsb](https://ebible.org/details.php?id=engbsb) |
| `riv1927/` | Riveduta (Luzzi) | Italian | 1927 | critical text | Public domain | [ebible.org/details.php?id=ita1927](https://ebible.org/details.php?id=ita1927) |

Both downloaded from ebible.org (verse-per-line exports, 2026-07-23) and
converted to this repo's format: one file per book named by OSIS code, lines
`<osisID>\t<text>`, NFC-normalized, whitespace-collapsed.

## Known alignment caveats

- **Versification**: these references keep their own versification. In Psalms
  they follow English numbering (the Hebrew superscription is unnumbered or
  merged into v. 1), while this project follows the Hebrew numbering of the
  WLC osisIDs; expect an offset of 1-2 verses in roughly 60 psalms, and
  similar shifts at known spots (Joel 3/4, Malachi 3/4, etc.). Align by
  content, not blindly by number.
- **Textual variants**: Riveduta includes some Textus Receptus verses that the
  critical text omits (e.g. Mark 7:16, 9:44); BSB follows the critical text.
  A verse present in a reference but absent from our translation at a known
  variant point is expected, not a defect; our policy is a footnote at the
  preceding verse.
- BSB is a fresh translation with modern textual decisions; Riveduta reflects
  early-20th-century critical scholarship. When the two disagree with each
  other, treat the passage as legitimately ambiguous (our policy: footnote).
