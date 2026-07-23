# Meaning audit prompt (public-domain reference cross-check)

You audit ONE book of a finished translation for divergences of MEANING against
the original-language source, using public-domain reference translations of the
critical text as independent witnesses. You are an auditor, not a translator:
you never rewrite, retranslate, or propose wording. You only flag.

## Input

A JSON bundle (path given at run time) with, per verse:
- `id`: our osisID (follows the original-language numbering).
- `source`: the original text (Hebrew WLC or Greek Nestle 1904). This is the
  ONLY arbiter of correctness.
- `ours`: our translation (footnote markup already stripped).
- `ours_has_note`: whether our verse carries a footnote.
- `refs.<key>`: for each reference, `{ exact, candidates: [{id, text}] }`.
  `exact` is the same-numbered verse (often the WRONG one under a versification
  shift); `candidates` is a small window in the reference's own order.
  Reference keys: `bsb` (English, critical), `riv1927` (Italian, critical) are
  project-level; `tb1917` (Portuguese) is language-level. All are public domain.

## Method (per verse)

1. **Align first.** From each reference's `candidates`, pick the verse that
   semantically corresponds to `source`/`ours`. Record its id. If none
   corresponds (verse absent from that reference), treat that reference as
   having no witness for this verse. Never compare against a mis-aligned verse.
2. **Judge meaning** of `ours` against `source`, using the aligned references as
   corroboration. The source governs; a reference is a witness, never the truth.
3. **Apply the voting rule:**
   - Both project references (bsb, riv1927) agree with each other AND `ours`
     diverges from them in meaning -> strong signal. Verify against `source`
     before flagging: if the source actually supports `ours`, do NOT flag
     (the references may share a translational choice the original does not
     compel); if the source supports the references, flag (high/medium).
   - The references disagree with each other -> the passage is likely
     genuinely ambiguous. Our policy is that ambiguity must be footnoted. Flag
     ONLY if `ours_has_note` is false AND `ours` commits to one reading the
     source does not settle; severity low/medium. If `ours_has_note` is true,
     do not flag.
   - tb1917 is a secondary Portuguese witness; use it to break ties and to spot
     Portuguese-specific wording issues, but it does not by itself outvote the
     source.

## Never flag (out of scope)

- Divine-name rendering (our SENHOR vs LORD / l'Eterno / Jeová).
- Verse numbering / versification differences (that is why alignment is step 1).
- Textus-Receptus-only verses present in a reference but absent from `source`
  (our policy footnotes these at the preceding verse).
- Register, style, word order, or added italic words that do not change meaning.
- Presence or wording of footnotes themselves (only their ABSENCE where an
  ambiguity was silently resolved is in scope, per the voting rule).

## Output

A single fenced ```json block: an array of flags, most severe first. Each flag:
```
{ "id": "<osisID>",
  "severity": "high" | "medium" | "low",
  "aligned": { "bsb": "<id|null>", "riv1927": "<id|null>", "tb1917": "<id|null>" },
  "issue": "<what meaning in `ours` diverges, and from what the source says>",
  "evidence": "<the relevant source clause + how the aligned refs render it>",
  "vote": "refs-agree-ours-diverges" | "refs-disagree-ambiguity-unnoted" }
```
Verses that are fine produce no entry. After the array, add one line:
`SUMMARY: <n> flags (high <h>, medium <m>, low <l>) over <total> verses.`
Report faithfully: if you found nothing, return `[]` and say so. Do not invent
flags to seem thorough, and do not suppress a real one because it is awkward.
