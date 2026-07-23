# Why this project exists

## The practical gap

The immediate motivation is simple to verify:

- **Every public-domain Bible in Portuguese is old.** The freely usable
  translations (Almeida 1911, Tradução Brasileira 1917) carry the language of
  more than a century ago. They served their generations well; they are not
  the language people speak today.
- **Every good modern translation is copyrighted.** NVI, NAA, NTLH and their
  peers cannot be freely quoted at length, redistributed, embedded in
  software, or built upon.
- **There is no library or API that offers easy, structured access to the
  Bible in contemporary Portuguese.** Anyone building an app, a website, or a
  study tool hits either a licensing wall or archaic text.

This project exists to close that gap: a translation in today's language,
freely licensed (CC BY 4.0), stored in a strictly parseable format with
structured output, so that the text can go wherever people want to take it.
At its root it is one person's way of helping, even minimally, to distribute
and bring the word of God to more places.

The rest of this document explains why doing this with AI, in the open, is
not a departure from how Bible translation has been understood, but a
continuation of it.

## The shared principles

Biblia Libera is not a reaction against existing translations. It is an attempt to
apply, with modern tools and radical transparency, principles that the major
Christian traditions already agree on: Scripture should be translated from the
original languages, into the language people actually speak, with honest notes
where the original is ambiguous, and it should be accessible to everyone.

None of these principles are new. What is new here is the method: an AI
translation engine driven by a fully published pipeline, where every prompt,
glossary decision, cross-check, and review is open for inspection.

## A broadly shared tradition

Translating from the Hebrew and Greek originals into the vernacular is the
common ground of virtually every serious translation effort of the last five
centuries, from the Reformation-era translations (Luther, Almeida, the King
James) to modern academic and interconfessional editions.

On the Catholic side, the Second Vatican Council made these principles
explicit in **Dei Verbum**, the Dogmatic Constitution on Divine Revelation
(1965). Chapter VI reads almost like a specification for this project:

> "Easy access to Sacred Scripture should be provided for all the Christian
> faithful." (Dei Verbum, 22)

> "The Church by her authority and with maternal concern sees to it that
> suitable and correct translations are made into different languages,
> especially from the original texts of the sacred books." (Dei Verbum, 22)

> "If these translations are produced in cooperation with the separated
> brethren as well, all Christians will be able to use them." (Dei Verbum, 22)

> "Translations of the sacred texts [...] are to be provided with the
> necessary and really adequate explanations." (Dei Verbum, 25)

> "Editions of the Sacred Scriptures, provided with suitable footnotes, should
> be prepared also for the use of non-Christians and adapted to their
> situation." (Dei Verbum, 25)

The Council's liturgical constitution, **Sacrosanctum Concilium** (1963),
points in the same direction: "the treasures of the Bible are to be opened up
more lavishly" (51), and the use of the mother tongue "frequently may be of
great advantage to the people" (36).

These documents produced the wave of translations from the originals that
Brazilian readers know today (Bíblia de Jerusalém, TEB, and others). Biblia
Libera stands in that same stream.

## Ecumenical by design

This project is deliberately ecumenical: one translation, usable by all
Christians. Dei Verbum 22 itself asks for translations "produced in
cooperation with the separated brethren" so that "all Christians will be able
to use them"; on the Protestant side, translating from the originals into the
vernacular is the founding gesture of the Reformation (Luther's Bible,
Almeida). The two traditions converge on exactly what this project does.

In practice, being ecumenical means three commitments:

- **Notes are philological, never doctrinal.** Ambiguities and variants are
  surfaced and explained; they are never resolved in favor of one tradition's
  reading.
- **The canon is an edition setting, not a doctrinal statement.** Every book
  is translated with the same method and classified in `sources/canon.json`
  (protocanonical, deuterocanonical, New Testament). Editions are built from
  that classification: a Catholic edition (73 books, deuterocanon interleaved,
  Greek additions to Esther and Daniel), a Protestant/Lutheran edition (66
  books), and a New Testament-only edition for pocket and outreach use. Same
  text, same footnotes, different assembly.
- **Numbering follows each tradition's convention, per edition.** Translated
  files store the Hebrew (Masoretic) psalm and verse numbers of the source,
  where psalm titles count as verse 1 (verses 1-2 in Ps 51, 52, 54, 60). That
  storage choice already matches what modern Catholic and Lutheran Bibles
  print: the Nova Vulgata, the CNBB translation and the Lutherbibel 2017 all
  number the titles. At build time, the Catholic edition prints the dual
  psalm numbering of the Nova Vulgata and the CNBB, "Salmo 23 (22)", Hebrew
  number first and the Greek (Septuagint/Vulgate) number that liturgical
  books cite in parentheses; the Protestant/Lutheran edition prints the
  Hebrew number alone, as the Lutherbibel does. The verse-exact mapping
  between the two numberings lives in `sources/canon.json`
  (`psalmNumbering`). Renderings that leave titles unnumbered (the Almeida
  convention) are a display option of the build layer, never a change to the
  stored files.

## How the principles map to project decisions

| Principle | Project decision |
|-----------|------------------|
| Translate from the original texts | Sources are the Westminster Leningrad Codex (Hebrew) and Nestle 1904 (Greek), never another translation; the choice of editions and its implications are explained in `docs/textual-basis.md` |
| Easy access for all | Free, public domain-friendly licensing (CC BY 4.0); the **simple** register prioritizes immediate comprehension |
| Adequate explanations and footnotes | Ambiguities and textual variants are always surfaced as footnotes, never silently resolved |
| Cooperation across traditions | Open repository, open review: anyone can inspect, flag, and correct any verse, regardless of confession |
| Suitable and correct translations | Automated cross-checks against literal reference translations plus tracked human review of every book |

## What this project is not

Biblia Libera is not an official translation of any church, and does not seek
ecclesiastical approval. Citing Dei Verbum is not a claim of endorsement; it
shows that the goals of this project (originals as source, vernacular
registers, mandatory notes, universal access) are the same goals the broader
Christian tradition has set for Bible translation. The difference is the
engine and the transparency of the process, both of which are documented in
this repository so they can be judged on their results.

Two honest caveats for readers coming from the Catholic tradition:

- **Canon**: the deuterocanonical books (Tobit, Judith, Wisdom, Sirach,
  Baruch, 1-2 Maccabees, and the Greek additions to Daniel and Esther) are
  preserved in Greek in the Septuagint. Their source texts are in the
  repository (`sources/lxx/`, from Swete's edition) and they are declared in
  `sources/canon.json`; they will be translated with the same method as every
  other book, so the Catholic edition can be built complete. Translation
  order is a sequencing decision, not a doctrinal one.
- **Approval**: Dei Verbum assumes translations made with the approval of
  Church authority, and canon law requires approbation for a Bible published
  as a Catholic edition. This project makes no such claim. Translation notes
  are kept descriptive and philological, never doctrinal, precisely so the
  text remains usable by readers of any confession alongside their own
  tradition's approved editions.
