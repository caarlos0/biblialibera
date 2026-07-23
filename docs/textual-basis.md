# Textual basis

Every Bible translation begins with a decision most readers never see: which
text, exactly, is being translated. The original autographs no longer exist;
what survives are thousands of manuscript copies that differ from one another
in small (and occasionally not so small) ways. Every translation therefore
rests on a **text-critical edition**: a scholarly reconstruction that weighs
those manuscripts and prints one continuous text, with the alternatives in an
apparatus.

This document states which editions Biblia Libera translates, why, and what that
choice implies, especially for readers coming from the Almeida tradition.

## The editions

| Corpus | Edition | Text type |
|--------|---------|-----------|
| Old Testament (Hebrew) | Westminster Leningrad Codex (WLC 4.20) | Masoretic Text |
| New Testament (Greek) | Nestle 1904 (Novum Testamentum Graece) | Critical text |
| Deuterocanon (Greek) | Swete, The Old Testament in Greek (1891-1912) | Septuagint, Codex Vaticanus base |

Provenance, normalization and licensing details live in `sources/README.md`.

## Why these editions

Two criteria, both non-negotiable for this project:

1. **Scholarly standard.** The WLC is the Masoretic Text as preserved in the
   Leningrad Codex, the base of virtually every modern Old Testament
   translation. Nestle 1904 is a critical edition in the same line of
   scholarship as the Nestle-Aland editions (currently NA28) that modern New
   Testament translations are made from.
2. **Public domain.** The project's output is freely licensed (CC BY 4.0),
   which requires source texts that are themselves free. The current
   Nestle-Aland and BHS/BHQ editions are under copyright; Nestle 1904, the
   WLC and Swete are not.

Nestle 1904 is the sweet spot: it reflects the critical (Alexandrian-leaning)
text that modern scholarship converged on, and it is old enough to be free.
Where it differs from NA28, the differences are minor compared with the gap
between either of them and the Textus Receptus.

## What this means in practice

### The New Testament follows the critical text, not the Textus Receptus

The Textus Receptus (the 16th-century printed Greek text behind the King
James Version and the Almeida Revista e Corrigida) was based on the few,
relatively late manuscripts available at the time. Since then, far older
witnesses have surfaced (Codex Sinaiticus, Codex Vaticanus, the papyri), and
critical editions weigh them accordingly.

This is not a novelty of this project. The modern translations most Brazilian
churches read (NVI, NAA, NTLH, Almeida Século 21, Bíblia de Jerusalém) are
all made from the critical text. Biblia Libera stands on the same textual basis
as the Bibles already in the pews.

### Some traditionally numbered verses are absent, and that is documented

Because the critical text judges certain verses to be later additions, they
are not part of the translated text. The verse numbering (fixed centuries ago
on the basis of the Textus Receptus) simply skips them. In Mark, already
translated, this affects 7:16, 9:44, 9:46, 11:26 and 15:28; other New
Testament books will show the same pattern as they are translated (e.g.
Matthew 17:21, 18:11, 23:14; Acts 8:37).

The policy is invariable: **every omission carries a footnote at the
preceding verse**, in the style "os manuscritos mais antigos não trazem o
versículo N", often quoting the omitted text so the reader loses nothing.
A reader comparing against an ARC will always find an explanation at the
exact spot, never a silent gap.

Special case: Mark 16. The oldest manuscripts end at 16:8; the traditional
longer ending (16:9-20) and the shorter ending (stored as verse 16.99) are
both translated, each with a footnote stating its manuscript status.

### Variants within verses are footnoted too

Where significant manuscripts diverge inside a verse, the translation renders
the source edition's text and footnotes the variant ("alguns manuscritos
trazem..."). Mark alone carries more than a dozen such notes (1:1 "Filho de
Deus", 1:41, 9:29 "e pelo jejum", 10:24, and others).

## What this project does not do

Biblia Libera does **no textual criticism of its own**. It does not collate
manuscripts, does not choose between manuscript families verse by verse, and
the translation pipeline never overrides the source edition. The text-critical
work was done by the editors of the WLC, Nestle 1904 and Swete; the pipeline's
obligation is fidelity to those editions, including their omissions and
bracketed readings, plus transparent notes.

This mirrors standard practice: human translation committees translate a
critical edition; they do not re-edit the Greek text.

## Textual variants versus translational ambiguity

Two different things get footnotes, and they should not be confused:

- **Textual variant**: the manuscripts disagree about which words are in the
  text ("alguns manuscritos trazem..."). Resolved by the source edition;
  surfaced in notes.
- **Translational ambiguity**: the text is certain, but the Hebrew or Greek
  admits more than one meaning ("ou: ..."). Resolved by the translator's
  judgment; the alternative is surfaced in notes.

Both follow the same principle stated in `docs/why.md`: nothing is resolved
silently, and notes are philological, never doctrinal.
