# Church Fathers (Primary frame copy) — Build Notes

## Dec 27, 2026 — Full validation of every Father and writing

Sweep of the study's own data (partsOf replicated exactly), before any fix:
21 Fathers, 76 listed writings, 78 parts. Reading text stood in the data for
23 of 78 parts: exactly one reading work per Father (21 works, 49,319
characters), the Didache's one work divided across its three parts. The other
55 writings held no text in the data at all. Breakdowns stood for 76 of 78
parts; the two empty were Chrysostom's Paschal Homily and Jerome's Letter 52,
the two reading works that stood in no writings list. Provenance: this data
is identical in the Primary frame copy, the standalone Church Fathers study,
and the github-publish and final-output copies; no fuller workspace source
exists, so restoration came from CCEL.

Restored complete from the Ante-Nicene Fathers (Roberts and Donaldson) at
CCEL, shorter and genuine form, footnotes removed, held in EXTRA_READINGS
and matched to writings by title in partsOf:

- Ignatius of Antioch, Letter to the Smyrnaeans: 13 chapter boxes.
- Ignatius of Antioch, Letters to the Ephesians, Magnesians, Trallians, and
  Philadelphians: 60 chapter boxes, all four letters complete.
- Ignatius of Antioch, Letter to Polycarp: 8 chapter boxes.
- Polycarp of Smyrna, The Martyrdom of Polycarp: 22 chapter boxes.

Extraction QA: paragraph-restart check truncated two longer-version
paragraphs (Smyrnaeans ch. 6, Trallians ch. 6); 28 bare footnote-reference
numerals removed. Final: 103 boxes, 139 paragraphs, 20,001 words.

Composed breakdowns (new text, for Caleb's judgment), and the two works
entered in their Fathers' writings lists with READING_MATCH extended
(chrysostom:4, jerome:4):

- The Paschal Homily (Chrysostom).
- Letter 52, To Nepotian: On the Life of Clerics (Jerome).

After the fixes: 78 parts, Breakdowns 78 of 78 non-empty, Readings 27 of 78
non-empty (Ignatius 4 of 4, Polycarp 2 of 2). The remaining 51 writings stand
as survey entries with no reading text; they are named, with their classes,
in the Primary test ledger entry of Dec 27, 2026.

Frame header finding: the shell sets its frame title once at open time; this
page reports no titles, so in-frame navigation cannot update it. Shell item,
not fixed here.

## Dec 27, 2026 — Continuation: the discrete single works restored

The 51 writings left without Reading text by the pass above stood in three
classes. This pass restored the discrete single works and recorded precise
reasons for every entry that stands as a survey entry. All restored texts are
complete and unabridged, from the study's own translation set (Ante-Nicene
Fathers, Roberts and Donaldson; Nicene and Post-Nicene Fathers, Schaff) as
carried at CCEL, footnotes removed, held in EXTRA_READINGS and matched to
writings by title in partsOf, in the study's chapter-box form. Editorial
furniture standing on the CCEL pages (Arguments, translator synopses, chapter
title lines, running heads, page numbers, and the elucidations and
excursuses) was removed on the same terms as the earlier pass; nothing of any
work's own text was removed.

Restored (19 writings, 561,975 words in all):

- Clement of Rome, Second Clement (attributed): 20 chapter boxes, from the
  ancient homily as the Ante-Nicene Fathers, Vol. 7 prints it.
- Justin Martyr, Second Apology: 15 chapter boxes (ANF Vol. 1).
- Tertullian, On the Prescription of Heretics: 44 chapter boxes (ANF Vol. 3).
- Tertullian, Against Praxeas: 31 chapter boxes (ANF Vol. 3). The volume's
  closing Postscript is the translator's own preface reprinted and was not
  taken as part of the work.
- Clement of Alexandria, Exhortation to the Heathen: 12 chapter boxes
  (ANF Vol. 2).
- Cyprian, On the Lapsed: 36 section boxes (ANF Vol. 5).
- Cyprian, On Mortality and On Works and Alms: 52 section boxes, both
  treatises complete (ANF Vol. 5).
- Athanasius, Life of Antony: 45 boxes, Prologue to the end (NPNF Second
  Series, Vol. 4). The volume's own contents page for the Life, a list of
  its section headings with two editorial notes, stood as a separate page
  at CCEL and was not taken as a part of the work.
- Athanasius, Festal Letters: 30 boxes, the letters and fragments as the
  volume prints them, for the years 329 to 373 (NPNF Second Series, Vol. 4).
- Basil, On the Holy Spirit: 30 chapter boxes (NPNF Second Series, Vol. 8).
- Gregory of Nazianzus, Letters to Cledonius: the two letters, 101 and 102
  (NPNF Second Series, Vol. 7).
- Gregory of Nazianzus, Oration on Basil (Oration 43): 82 section boxes
  (NPNF Second Series, Vol. 7).
- Gregory of Nyssa, On the Making of Man: 31 boxes, the prefatory letter to
  Peter and thirty chapters (NPNF Second Series, Vol. 5).
- Chrysostom, Homilies on the Statues: 21 boxes, all twenty one homilies
  (NPNF First Series, Vol. 9). The editors' summary standing at the head of
  each homily in the volume was treated as furniture, as with Cyprian's
  Arguments.
- Chrysostom, On the Priesthood: 6 boxes, all six books (NPNF First Series,
  Vol. 9).
- Jerome, Letter 22, to Eustochium: 41 section boxes (NPNF Second Series,
  Vol. 6).
- Jerome, Letter 53, to Paulinus: 11 section boxes (NPNF Second Series,
  Vol. 6).
- Cyril, The Twelve Anathemas: 12 boxes, taken from the Anathematisms as
  printed with Cyril's third letter to Nestorius (NPNF Second Series,
  Vol. 14), without the notes and counter-anathematisms the volume prints
  beside them.
- Augustine, On Christian Doctrine and the Enchiridion: 273 boxes, the
  Preface and four books of the one and the 122 chapters of the other, both
  complete (NPNF First Series, Vols. 2 and 3).

After this pass: 78 parts, Breakdowns 78 of 78, Readings 46 of 78.

Survey entries standing, each with its reason (32 writings):

Multi-book works, for which no single reading text stands at this scale:
Justin, Dialogue with Trypho (142 chapters); Clement of Alexandria, The
Instructor (three books) and Miscellanies (seven books and a fragmentary
eighth); Origen, On First Principles (four books); Athanasius, Orations
Against the Arians (four orations); Gregory of Nyssa, Against Eunomius
(twelve books); Cyril, Commentary on John (twelve books); Augustine, The
City of God (twenty two books) and On the Trinity
(fifteen books); Gregory the Great, Morals on the Book of Job (thirty five
books).

Corpus and compilation entries, naming a whole body of writings for which no
single text exists: Tertullian, On Baptism and On Prayer (two distinct
treatises named as a pair; no one work bears the title); Origen, Commentaries
and Homilies (the whole exegetical corpus); Cyprian, The Letters (the whole
correspondence, some eighty letters); Basil, Letters and Homilies (the whole
correspondence, some 365 letters in the set, together with the homilies);
Chrysostom, Homilies on Matthew, John, and the Pauline Letters (hundreds of
homilies filling four volumes of the set); Jerome, The Vulgate (a whole Bible
translation, not a work that can stand as a reading) and Commentaries (the
whole commentary corpus); Augustine, The Anti-Pelagian Works and the Sermons
(two bodies named together); Leo, Sermons (the body of ninety six sermons)
and Letters (the whole correspondence); Ambrose, Letters and Funeral
Orations (the correspondence and the orations named as a body); Gregory the
Great, Homilies on Ezekiel and on the Gospels (two series named together,
twenty two and forty).

Discrete works the study's translation set does not carry at CCEL, so no
text can stand without leaving the set: Irenaeus, Proof of the Apostolic
Preaching (lost until its Armenian text was found in 1904, after the
Ante-Nicene Fathers had closed; the set carries no text of it); Origen, On
Prayer and the Exhortation to Martyrdom (the set carries only On First
Principles and Against Celsus for Origen); Basil, The Longer and Shorter
Rules (Second Series, Vol. 8 carries the Letters, On the Holy Spirit, and
the Hexaemeron only); Gregory of Nazianzus, Poems (the entry names the whole
poetic corpus, and Second Series, Vol. 7 carries the Orations and Letters
and no poems); Gregory of Nyssa, The Life of Moses (not carried in Second
Series, Vol. 5; its English translation is a modern work outside the set);
Ambrose, On the Holy Spirit and On the Sacraments (the first stands in
Second Series, Vol. 10, but the second does not; the volume carries On the
Mysteries, a different work, so no complete text of the entry as titled can
stand, and the one work was not substituted for the pair); Ambrose, Hymns
(no hymn collection stands in the set); Chrysostom, Baptismal Instructions
(the recovered instructions the study describes are not in the set; the two
Instructions to Catechumens in First Series, Vol. 9 are a different and
shorter pair and were not substituted under this title); Cyril, On Worship
in Spirit and in Truth (seventeen books, not carried in the set in any part);
Gregory the Great, Dialogues (Second Series, Vols. 12 and 13 carry the
Pastoral Rule, the Register of Epistles, and selections of the Morals; the
Dialogues are not in the set).

Extraction QA: every restored work was checked box by box (box counts
against the volumes' own chapter lists; first and last paragraphs read
against the works' known openings and endings; a duplicate-paragraph scan
found no repeated text within any work; a numeral scan found no footnote
reference or page number left standing; and a heading-duplication check
over every chapter box of every restored writing, run on the merged page,
found no box opening with a paragraph that repeats its heading). One judgment call is named for
Caleb: Against Eunomius stands in the multi-book survey class by its twelve
books, though the earlier ledger had listed it among the works awaiting
restoration.

Verification: full re-sweep (78 parts; Breakdowns 78 of 78; Readings 46 of
78, the 32 without being exactly the survey entries named above); render
execution of the page's own four pane functions over all 78 parts, zero
anomalies (the Didache's note stands on its first part only, by the standing
design of partsOf, as before); Letter to Polycarp's Reading renders 8,934
text characters, opening with the greeting and closing "Fare ye well in the
Lord," its QA state unchanged. Nothing published; no other study touched.
Full record: Primary test ledger, Dec 27, 2026 continuation entry.

Verification: full re-sweep, render execution of the page's own pane
functions for every part (no anomalies), and a phone-width probe drive to
Ignatius's document page. Caleb's phone is final proof at Ignatius of
Antioch, Letter to Polycarp, Reading tab. Full record: Primary test ledger,
Dec 27, 2026 entry.

## Modern English pass (Dec 27, 2026)

Every Reading text in this study (the 46 writings parts that carry text, restored and pre-existing alike, plus the eight entry passages) was modernized in-house from the Ante-Nicene / Nicene and Post-Nicene Fathers translations, by the method of the Dec 25 Confessions pass: the 266-form token map with its phrase rules and contextual rules, extended by 284 forms attested in this corpus (the -eth and second-person -est verb inventories of these translations, thyself, and a small set of archaic past forms), with hand-reviewed protections (the noun "art" stands; adjective "bare" stands, its four verb uses read "bore"; determiner "mine" reads "my", pronoun "mine" stands). Archaic pronouns and verb forms (thee, thou, thy, thine, ye, hath, doth, saith, thyself, and every -eth verb form) sweep to zero across all Reading texts. The settled retentions stand (wherefore, whatsoever, whosoever, thereunto, hitherto, and the whereby/wherein/thereof family; standing Latin; "Holy Ghost"). Nothing was reworded beyond the modernization; the diff is confined to Reading text leaves. These remain the ANF/NPNF translations modernized in-house; they are not a published modern translation. Chapter headings (the translations' own titles) were left untouched by this pass; sixteen archaic tokens stand in thirteen of them, recorded in the test ledger for a separate ruling. Units changed: 1,334 of 2,558 (35 of the 46 parts with text). Per-writing counts (units changed of units carrying text):

- Clement of Rome — First Epistle to the Corinthians: 3 of 6
- Clement of Rome — Second Clement (attributed): 20 of 23
- Ignatius of Antioch — Letter to the Romans: 10 of 14
- Ignatius of Antioch — Letter to the Smyrnaeans: 17 of 20
- Ignatius of Antioch — Letters to the Ephesians, Magnesians, Trallians, and Philadelphians: 64 of 83
- Ignatius of Antioch — Letter to Polycarp: 10 of 11
- Polycarp of Smyrna — Letter to the Philippians: 8 of 12
- Polycarp of Smyrna — The Martyrdom of Polycarp: 14 of 26
- The Didache — The Two Ways (chapters 1 to 6): 4 of 5
- The Didache — Baptism and the Lord’s Supper (chapters 7 to 10): 4 of 4
- The Didache — Church Order (chapters 11 to 16): 4 of 4
- Justin Martyr — First Apology: 5 of 9
- Justin Martyr — Second Apology: 4 of 15
- Irenaeus of Lyons — Against Heresies: 1 of 4
- Tertullian — The Apology: 1 of 5
- Tertullian — On the Prescription of Heretics: 24 of 46
- Tertullian — Against Praxeas: 30 of 31
- Clement of Alexandria — Exhortation to the Heathen (Protrepticus): 67 of 388
- Clement of Alexandria — Who Is the Rich Man That Shall Be Saved?: 0 of 3
- Origen — Against Celsus: 0 of 2
- Cyprian of Carthage — On the Unity of the Church: 2 of 4
- Cyprian of Carthage — On the Lapsed: 31 of 36
- Cyprian of Carthage — On Mortality and On Works and Alms: 44 of 52
- Athanasius of Alexandria — On the Incarnation: 0 of 5
- Athanasius of Alexandria — Life of Antony: 66 of 97
- Athanasius of Alexandria — Festal Letters: 145 of 166
- Basil of Caesarea — On the Holy Spirit: 77 of 139
- Basil of Caesarea — Hexaemeron: 0 of 2
- Gregory of Nazianzus — The Five Theological Orations: 0 of 2
- Gregory of Nazianzus — Letters to Cledonius: 7 of 20
- Gregory of Nazianzus — Oration on Basil: 22 of 83
- Gregory of Nyssa — On the Making of Man: 37 of 249
- Gregory of Nyssa — The Great Catechetical Oration: 0 of 2
- Ambrose of Milan — On the Duties of the Clergy: 0 of 2
- John Chrysostom — Homilies on the Statues: 324 of 375
- John Chrysostom — On the Priesthood: 76 of 131
- John Chrysostom — The Paschal Homily: 3 of 3
- Jerome — Letter 22, to Eustochium: 36 of 55
- Jerome — Letter 53, to Paulinus: 10 of 23
- Jerome — Letter 52, To Nepotian: On the Life of Clerics: 0 of 2
- Cyril of Alexandria — The Second Letter to Nestorius: 0 of 2
- Cyril of Alexandria — The Twelve Anathemas: 3 of 12
- Augustine of Hippo — Confessions: 4 of 4
- Augustine of Hippo — On Christian Doctrine and the Enchiridion: 157 of 377
- Leo the Great — The Tome (Letter 28, to Flavian): 0 of 2
- Gregory the Great — The Book of Pastoral Rule: 0 of 2

Audio note: the writings recordings of Ignatius, Polycarp, the Didache, Justin, Irenaeus, Tertullian, and Augustine were made from the pre-modernization wording of their reading works and are stale; Athanasius's reading work did not change. They join the generation list the audio sorting will produce; no audio was generated in this pass.

## Chapter headings modernized (Dec 27, 2026, Caleb's ruling)

The Modern English pass above left the chapter headings (the translations'
own titles) untouched, with sixteen archaic tokens standing in thirteen of
them, recorded for a separate ruling. Caleb ruled Dec 27, 2026: modernize
the chapter headings too. This pass swept every chapter heading in the
study, all 946 headings across every writing that carries text (READINGS,
READINGS2 as merged, and EXTRA_READINGS), for thee, thou, thy, thine, ye,
hath, doth, saith, thyself, and true -eth verb forms, by the same method
and token map as the Dec 25 pass, changing only the archaic forms and
nothing else about any heading's wording or meaning. The sweep found
archaisms in exactly the thirteen headings already named, and in no other:
the sixteen listed-kind tokens (thou 1, thee 1, ye 3, hath 2, -eth verbs 9),
plus the verb "Art" standing with "Thou" in the first of them, modernized
with it as the ruling's own example directs. The complete before-and-after
list:

- Augustine, Confessions: "Book 1, Chapter 1. Great Art Thou, O Lord" →
  "Book 1, Chapter 1. Great Are You, O Lord"
- Augustine, Confessions: "Book 10, Chapter 27. Late Have I Loved Thee" →
  "Book 10, Chapter 27. Late Have I Loved You"
- Ignatius, Letters to the Ephesians, Magnesians, Trallians, and
  Philadelphians: "Ephesians, Chapter 9. Ye Have Given No Heed to False
  Teachers" → "Ephesians, Chapter 9. You Have Given No Heed to False
  Teachers"
- Ignatius, Letters to the Ephesians, Magnesians, Trallians, and
  Philadelphians: "Magnesians, Chapter 12. Ye Are Superior to Me" →
  "Magnesians, Chapter 12. You Are Superior to Me"
- Clement of Rome, Second Clement (attributed): "Chapter 13. Disobedience
  causeth god’s name to be blasphemed" → "Chapter 13. Disobedience causes
  god’s name to be blasphemed" (only the verb changed; the heading's
  lowercase "god’s" stands exactly as it stood)
- Clement of Rome, Second Clement (attributed): "Chapter 18. The preacher
  confesseth his own sinfulness" → "Chapter 18. The preacher confesses his
  own sinfulness"
- Clement of Rome, Second Clement (attributed): "Chapter 19. He
  justifieth his exhortation" → "Chapter 19. He justifies his exhortation"
- Tertullian, On the Prescription of Heretics: "Chapter 8. Christ's Word,
  Seek, and Ye Shall Find, No Warrant for Heretical Deviations from the
  Faith. All Christ's Words to the Jews are for Us, Not Indeed as Specific
  Commands, But as Principles to Be Applied" → the same heading with "You
  Shall Find" in place of "Ye Shall Find", nothing else changed
- Tertullian, Against Praxeas: "Chapter 24. On St. Philip's Conversation
  with Christ. He that Hath Seen Me, Hath Seen the Father. This Text
  Explained in an Anti-Praxean Sense" → "Chapter 24. On St. Philip's
  Conversation with Christ. He Who Has Seen Me Has Seen the Father. This
  Text Explained in an Anti-Praxean Sense"
- Augustine, On Christian Doctrine and the Enchiridion: "Book 1, Chapter
  38. Love Never Faileth" → "Book 1, Chapter 38. Love Never Fails"
- Augustine, On Christian Doctrine and the Enchiridion: "Enchiridion,
  Chapter 32. The Freedom of the Will is Also the Gift of God, for God
  Worketh in Us Both to Will and to Do" → "Enchiridion, Chapter 32. The
  Freedom of the Will is Also the Gift of God, for God Works in Us Both to
  Will and to Do"
- Augustine, On Christian Doctrine and the Enchiridion: "Enchiridion,
  Chapter 63. The Peace of God, Which Reigneth in Heaven, Passeth All
  Understanding" → "Enchiridion, Chapter 63. The Peace of God, Which
  Reigns in Heaven, Passes All Understanding"
- Augustine, On Christian Doctrine and the Enchiridion: "Enchiridion,
  Chapter 77. If We Would Give Alms to Ourselves, We Must Flee Iniquity;
  For He Who Loveth Iniquity Hateth His Soul" → "Enchiridion, Chapter 77.
  If We Would Give Alms to Ourselves, We Must Flee Iniquity; For He Who
  Loves Iniquity Hates His Soul"

The capitalization rule for God was applied in headings as in texts: the
"You" of the two Confessions headings, whose referent is God, stands
capitalized. The false-positive protections held: the noun "art" stands
in "Book 4, Chapter 2. It is Lawful for a Christian Teacher to Use the Art
of Rhetoric", the one heading still containing "Art"; modern words ending
in -est or -st (Request, Honest, Attest, Protest, Rest, Greatest, and the
like) are not archaisms and stand; no heading contains a Nazareth or Seth
form. No heading in the study contains thy, thine, doth, saith, or thyself.
The settled retentions stand in headings as in texts: Wherein (eleven
headings), Thereof, and "Holy Ghost" (seven headings) are untouched, as
are all headings carrying them. Verification: a post-pass sweep of all
946 headings returns zero thee, thou, thy, thine, ye, hath, doth, saith,
thyself, and zero -eth verb forms; the heading count is unchanged at 946;
reversing the thirteen replacements reproduces the pre-pass file byte for
byte, proving the change is confined to those thirteen heading strings,
with no Reading text, Breakdown, Context, Sources, or data key changed;
the page's script passes a syntax check. Primary copy only; the
standalone was not touched by this pass.

## Five truncated works restored whole (Dec 27, 2026)

Per Caleb's word ("Restore all five to their whole texts"), the five pre-restoration READINGS works found short by the truncation audit now stand whole, from the Ante-Nicene Fathers as carried at CCEL, in the same manner as the earlier restorations: every chapter in the translation's own chapter division, footnotes removed, chapter boxes and headings in the study's form, the texts modernized in-house by the Dec 25 pass (the token map, the phrase rules, and the Fathers extension map, which gained six forms attested in these works: trembleth, reproveth, warreth, compelleth, perisheth, provoketh). These remain the ANF translations modernized in-house; they are not a published modern translation.

- Clement of Rome, First Epistle to the Corinthians: 3 boxes, 475 words (chapters 1, 20, and 42 to 44 only) → 59 boxes, 12,169 words. The letter stands whole, from its salutation (which opens the first box, "Greeting and Chapter 1") to its closing Amen. Note: the Ante-Nicene Fathers at CCEL divide the letter into fifty nine chapters, not the sixty five of the division the study's description names; the restored text follows the translation's own division, as the other restorations do. The writing's description (its Breakdown) still says "sixty five chapters"; it stands untouched by this pass and is named here for Caleb. Note replaced: "Given here complete, all fifty nine chapters."
- Ignatius of Antioch, Epistle to the Romans: 7 boxes, 1,257 words, condensed and garbled → 10 boxes, 1,791 words, the shorter and genuine form: the greeting from the letter's own head, then each chapter's text under its own heading, no duplication and no displacement (the longer form, printed after the shorter on each CCEL page, cut at the restart, as with the other Ignatian letters). The note already stood in the standing form ("Given here complete, all ten chapters, in the shorter and genuine form of the letter") and now stands true.
- Polycarp of Smyrna, Epistle to the Philippians: 6 boxes, 1,113 words → 14 boxes, 2,245 words, the greeting at its head. The note already stood in the standing form and now stands true.
- The Didache, or Teaching of the Twelve Apostles: 6 boxes, 1,161 words → 16 boxes, 3,002 words. The work's chapters now divide among its three parts at the parts' own boundaries (chapters 1 to 6, 7 to 10, 11 to 16; the partsOf ranges line updated to match, the only code change in this pass), and the note stands on the first part only, as before. The note already stood in the standing form and now stands true.
- Justin Martyr, First Apology: 4 boxes, 947 words (chapters 61, 65, 66, and 67 only) → 68 boxes, 19,857 words. Title corrected from "First Apology, Chapters 61, 65, 66, and 67" to "First Apology"; note replaced: "Given here complete, all sixty eight chapters." The three imperial epistles printed after the Apology at CCEL (of Hadrian, of Antoninus, and of Marcus Aurelius) are separate documents appended in the volume, not chapters of the Apology, and were not taken.

Nothing else changed: a parsed deep comparison against the pre-pass files shows ENTRIES, EXTRA_READINGS, READING_MATCH, PASSAGE_PART, and every other READINGS work identical; Breakdowns, Contexts (apart from the two notes replaced), and Sources untouched. The Primary and the standalone received identical replacements, and their five works are identical. Verification: chapter counts and word counts taken from the CCEL pages themselves before modernization (Clement 59 chapters and 12,168 words; Romans 10 and 1,791, the greeting included; Philippians 14 and 2,245; Didache 16 and 3,000; First Apology 68 and 19,852), and the shipped data proven equal to the modernization of that extraction, paragraph for paragraph (shipped counts 12,169; 1,791; 2,245; 3,002; 19,857, the small differences being the pass's own multiword substitutions); the pages' own readingPaneHTML and contextPaneHTML executed for all five works in both copies (Clement renders its 59 boxes and ends in the closing Amen; Romans renders 10 boxes with chapter 5's text standing once, under its own heading, and chapter 3's text under chapter 3; the Didache renders 6, 4, and 6 boxes across its parts; the Apology renders 68 boxes from "Chapter 1. Address"); the selection splitter takes a restored paragraph at the standing grain (units of one to three sentences, rejoining exactly); the archaic sweep over the whole corpus stands clean (2,679 reading units, 1,087 headings). Backups of both pre-pass files stand in hidden_files/fathers-restore-five/backups-2026-12-27/.

Audio note: the writings recordings for Ignatius, Polycarp, and the Didache were made from the condensed texts of Romans, the Philippians letter, and the Didache; the whole texts now stand, in modernized wording, so those recordings are stale on both grounds and belong to the generation list the audio sorting will produce. They were already counted stale after the Modern English pass; this settles their basis. Justin's recording stands on the same list from that pass, and the First Apology's text has now also been replaced entire. No audio was generated in this pass.

## Ignatian longer recension removed; all-Fathers duplication audit (Dec 27, 2026)

Per Caleb's finding (Dec 27, 18:27 CST) that the Letter to the Ephesians held both recensions spliced, extended by his word (18:29 CST) to every text-bearing writing in the study, and refined (18:30 CST) so that a repetition that is the author's own stands while what is not the author's comes out.

Ignatian letters. Every paragraph of the six letters not restored this morning was aligned against the Ante-Nicene Fathers text at CCEL, carried through the standing modernization; every paragraph matched one of the two forms the volume prints, exactly. Twenty seven paragraphs were the longer and later expanded form, each standing as the final paragraph of its chapter box: Ephesians chapters 2, 6, 7, 14, 18, 20 (6 paragraphs, 1,006 words); Magnesians chapters 7, 9 (2 paragraphs, 482 words); Trallians chapters 2, 3, 4, 5, 8, 11 (6 paragraphs, 1,064 words); Philadelphians chapters 1, 3, 4, 6, 9 (5 paragraphs, 2,100 words); Smyrnaeans chapters 1, 3, 5, 7, 11, 12 (6 paragraphs, 1,167 words); Letter to Polycarp chapters 4, 8 (2 paragraphs, 305 words). Total removed: 27 paragraphs, 6,124 words. Each letter's resulting word count equals the shorter recension's own extent at CCEL, computed independently from the CCEL pages through the same modernization: Ephesians 3,770 to 2,764; Magnesians 2,042 to 1,560; Trallians 2,526 to 1,462; Philadelphians 3,583 to 1,483; Smyrnaeans 2,941 to 1,774; Polycarp 1,583 to 1,278. Romans confirmed clean: 1,791 words, every paragraph the shorter form. No chapter box held only longer-form text, so no shorter text needed restoring; nothing of the shorter form was lost or reworded (in both copies, each changed box's surviving paragraphs are an exact prefix of its pre-pass paragraphs). The bundle's note, which already claimed the shorter and genuine form, now stands true of all seven letters.

Breakdowns. All twenty seven affected chapters' per-chapter Breakdowns were read against the shorter-form chapters. Seven leaned on material found only in the longer recension and were recomposed against the shorter text, to the standing standard: Smyrnaeans chapter 3; Magnesians chapters 7 and 9; Trallians chapter 11; Philadelphians chapters 3, 4, and 6. The remaining twenty stand, including Ephesians chapter 6, whose Breakdown carries no longer-only material, and Trallians chapter 3, whose bishop's meekness matter stands in the shorter form.

All-Fathers duplication audit. Method: within each of the 46 text-bearing writings, every paragraph pair was compared on normalized tokens (token-set Jaccard, containment, sequence ratio, longest common word run), each paragraph was checked for a repeated ten-word sequence inside itself, and a cross-paragraph scan flagged every pair sharing a verbatim run of eighteen or more words or three or more shared ten-word sequences; 29,730 raw flags were tiered and every flag above the noise floor was read. Outside the Ignatian letters the audit found no recension splicing, no passage keyed twice, and no duplicated block. Every substantial overlap is the author's own text, classified and kept: Scripture quotations the authors themselves repeat in their own arguments (the largest class; among them 1 Corinthians 6, quoted in both On Christian Doctrine and the Enchiridion, and 2 Corinthians 11, quoted and then re-quoted inside Augustine's own analysis in Book 4 of On Christian Doctrine, where the re-quotation stands in the source itself across consecutive sections); the authors' own formulas, each standing in its own unit (Chrysostom's homily-closing doxology across the Homilies on the Statues; Athanasius's festal dating announcements, salutation closings, and the volume's letter colophons in the Festal Letters; the Didache's thanksgiving refrain across its two Eucharistic prayers; Cyril's anathema form across the Twelve Anathemas); Augustine's own recapitulation opening Book 4 of On Christian Doctrine against Book 1; and the translations' own furniture (printed chapter argument lines in Basil and Gregory of Nyssa, dialogue speaker tags in On the Priesthood). Labeled cases under the Refrain, Correction, Clarification, Expansion rule: none. No case found fits the rule's terms, since no author's own restatement portion stands below its original within the same chapter box; the repetitions found are quotations, formulas in separate units, or recapitulations across books and works, each named here for Caleb's judgment. Every other text-bearing writing stands clean on this evidence.

Both copies received identical edits: the parsed data of the two files is identical after the pass, the character delta is identical (34,504 characters removed), and a parsed comparison against the pre-pass files shows exactly the 27 paragraphs removed and the 7 Breakdowns replaced, nothing else. The pages' own readingPaneHTML and breakdownPaneHTML were executed on both source copies: Ephesians chapter 6 renders the shorter form once and "stand before kings" is absent; none of the 27 removed paragraphs renders; all seven recomposed Breakdowns render; Romans renders its chapter 5 text once. Backups of both pre-pass files stand in hidden_files/fathers-recension-fix/backups-2026-12-27/.

Audio note: the Ignatian recordings were made from the spliced texts; the six letters now stand shorter by 6,124 words in total, so those recordings are stale on this ground also and belong to the generation list the audio sorting will produce. No audio was generated in this pass.
