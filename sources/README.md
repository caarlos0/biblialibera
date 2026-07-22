# Source texts

Normalized verse-per-line files, one per book. Line format: `<osisID>\t<text>`.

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

To regenerate, clone the two repositories above and run the pipeline scripts as documented in each script header.
