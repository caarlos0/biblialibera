# Source texts

Normalized verse-per-line files, one per book. Line format: `<osisID>\t<text>`.

`canon.json` classifies every book (testament, protocanonical / deuterocanonical /
New Testament, source corpus) and defines the editions that can be built from the
same translated text: `catholic` (73 books, deuterocanon interleaved), `protestant`
(66 books, also the Lutheran order) and `new-testament` (27 books). Build tools
must take the book list and ordering from this file, never hardcode them.

## wlc/ - Hebrew Old Testament

Westminster Leningrad Codex (WLC 4.20), 23,213 verses.

- Obtained from the Open Scriptures Hebrew Bible project: https://github.com/openscriptures/morphhb (`wlc/*.xml`)
- The WLC text itself is in the public domain.
- Normalization (`pipeline/normalize-wlc.js`): morphological segment markers removed; qere readings replace ketiv; maqqef, sof pasuq and paseq preserved.

## n4/ - Greek New Testament

Nestle 1904 (Eberhard Nestle, Novum Testamentum Graece, British and Foreign Bible Society), 7,943 verses.

- Obtained from the Biblical Humanities transcription: https://github.com/biblicalhumanities/Nestle1904 (`morph/Nestle1904.csv`)
- The Nestle 1904 text is in the public domain.
- Normalization (`pipeline/normalize-n4.js`): words rejoined per verse from the word-per-row CSV.

## lxx/ - Septuagint deuterocanon

Swete, *The Old Testament in Greek According to the Septuagint* (Cambridge,
1891-1912), 5,022 verses across the books required for the `catholic` edition
defined in `canon.json`.

- Obtained from the LXX-Swete-1930 transcription:
  https://github.com/eliranwong/LXX-Swete-1930
  (`01-Swete_word_with_punctuations.csv` + `00-Swete_versification.csv`)
- Licensing: the printed Swete text is in the public domain; the transcription
  data files are GPLv3, so the files under `lxx/` carry that notice (they are
  the only part of this repository not under CC BY 4.0).
- Normalization (`pipeline/normalize-lxx.js`): verses reassembled from the
  word-per-row CSV via the versification index; Swete's critical sigla and
  bracketed verse-number tokens removed; square brackets marking editorially
  doubtful words preserved.

Editorial decisions (all declared in `canon.json`):

- **Daniel, Susanna, Bel**: Theodotion's version (`DanTh.txt`, `Sus.txt`,
  `Bel.txt`), the text the churches received. The Prayer of Azariah is
  Daniel 3:24-90 inside `DanTh.txt`.
- **Tobit**: both recensions are provided. `Tob.txt` is GI (Codex Vaticanus,
  Swete's base text); `TobS.txt` is GII (Codex Sinaiticus), the base of
  modern Catholic editions. GII has a manuscript lacuna at 4:7-18 (and gaps
  at 11:12, 13:7-9) where GI supplies the text.
- **Esther**: `EsthGr.txt` is the complete Greek Esther with the additions
  folded into Swete's chapter/verse numbering (the book opens with
  Mordecai's dream, Addition A).
- **Baruch**: the Letter of Jeremiah is chapter 6 of `Bar.txt`, per the
  Vulgate arrangement.
- **Sirach**: the translator's prologue is chapter `praef`. Verses attested
  only in the GII recension (e.g. 1:5, 7; 26:19-27) are absent, matching
  Swete's text; numbering gaps inside the files are manuscript reality, not
  processing loss.

To regenerate, clone the repositories above and run the pipeline scripts as documented in each script header.
