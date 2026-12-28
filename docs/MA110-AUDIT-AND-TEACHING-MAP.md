# MA110 Question-Bank Audit and Provisional Teaching Map

**Working audit date:** 28 December 2026  
**Scope:** Current structured MA110 question bank and registered course resources.

## Audit status

The structured question bank contains **194 question records across 9 papers**. This is not yet a complete audit of every uploaded MA110 source PDF: the resource register contains additional papers and notes that have not yet been extracted and cross-checked.

Three papers have no topic tags at all:
- MA110 – 2015/2016: 26 questions
- MA110 – 2018: 28 questions
- MA110 – Mathematical Methods (2018/2019): 26 questions

That is **80 untagged questions**. Their prompts and mathematical expressions have been inspected and must be included in the normalized topic index. Topic labels in the other papers also vary in granularity and need consolidation.

The nine structured papers are:
1. MA110 – 2015/2016 (26)
2. Test 1 (2017) (31)
3. MA110 – 2018 (28)
4. MA110 – Mathematical Methods (2018/2019) (26)
5. M110 Test 1 (23 February 2022) (17)
6. M110 Mathematical Methods I Deferred Test (20)
7. Mathematics Past Paper (2023/2024) (15)
8. Mathematical Methods I – Test 1 (2025/2026) (12; year appears in title although exam_year field is null)
9. Mathematics Test (Year unknown) (19)

A database status of “reviewed” indicates a transcription/review workflow state; it does not by itself certify pedagogical suitability, source attribution or correctness of a worked solution.


## Record-level indexes and scan reconciliation

The question-level index work is now committed:
- [Tagged question index — Batch 1](MA110-TAGGED-QUESTION-INDEX-BATCH-1.md): 51 records across three papers.
- [Tagged question index — Batch 2](MA110-TAGGED-QUESTION-INDEX-BATCH-2.md): 63 records across the remaining three papers.
- [Untagged question index — record level](MA110-UNTAGGED-QUESTION-INDEX-RECORD-LEVEL.md): 80 records across the three papers with missing tags.
- [Scanned archive reconciliation](MA110-SCANNED-ARCHIVE-RECONCILIATION.md): current scan-page inventory, known duplicates, scan-only sittings, recurring-decimal evidence and unresolved source identities.

All 194 structured records now have a record-level index. This does **not** mean all questions in the scanned archive have been captured. The scans show additional sittings, including 2022 Test Two, a 2021/22 sessional exam, a 2019 Test II, and a 15 August 2022 deferred test. Duplicate scans and additional standalone PDFs still require full question-level reconciliation. The unidentified final paper on scan pages 78–81 and the 2026 final sessional PDF remain outside the MA110 inventory until course identity is confirmed.

The original Set Theory Part 1 lecture note referenced as DOC-20261208-WA0011.pdf and a separate MA110 equation/formula bank were not located in the current Library search/listing. The rejected generated Sets-of-Numbers draft is not an acceptable substitute.

## Recurring-decimal findings

A full-prompt and mathematical-expression scan identified **eight recurring-decimal question records across six of the nine structured papers**. Seven are suitable for the alignment-and-subtraction approach; one explicitly asks for a geometric-series solution.

| Paper | Position in bank | Question / expression | Type |
|---|---:|---|---|
| MA110 – 2015/2016 | 2 | “Express the recurring decimal in the form a/b, where a and b are integers and b≠0.” \(2.\\overline{143}\) | Pure recurring |
| MA110 – 2018 | 12 | “Express 0.121212… as a/b in its simplest form…” | Pure recurring |
| MA110 – 2018 | 13 | “Express 1.121212… as a/b in its simplest form…” | Pure recurring |
| MA110 – Mathematical Methods (2018/2019) | 6 | “Express 2.07 with the final 2 recurring as a fraction a/b in its simplest form…” | Mixed recurring |
| M110 Test 1 (23 February 2022) | 6 | “Express 3.3 with recurring 12 (3.3121212...) as a fraction a/b in simplest form…” | Mixed recurring |
| M110 Mathematical Methods I Deferred Test | 1 | “Express 2.072, with the recurring bar over the final digit 2 only, as a fraction a/b in its simplest form.” | Mixed recurring |
| M110 Mathematical Methods I Deferred Test | 11 | “Convert 5.777… (5 with recurring 7) to a fraction in its simplest form, using the sum to infinity of a geometric series.” | Geometric series explicitly required |
| Mathematics Test (Year unknown) | 2 | “Express 1.171717... as a fraction a/b in its simplest form…” | Pure recurring |

Verified results:
- \(2.\\overline{143}=\\frac{2141}{999}\)
- \(0.\\overline{12}=\\frac{4}{33}\)
- \(1.\\overline{12}=\\frac{37}{33}\)
- \(2.07\\overline{2}=\\frac{373}{180}\) (appears in two papers)
- \(3.3\\overline{12}=\\frac{1093}{330}\)
- \(1.\\overline{17}=\\frac{116}{99}\)
- Geometric-series question: \(5.\\overline{7}=\\frac{52}{9}\)

**Frequency qualification:** The structured bank currently verifies recurring-decimal conversion questions in six of nine papers. The user reports they occur very frequently across the wider collection. The additional registered source PDFs have not yet all been extracted, so do not interpret six of nine as the frequency across every paper available to Bright Minds.

The 2023/2024 paper's ellipsis candidate is a geometric progression, not a recurring-decimal conversion question. An ellipsis alone is not enough to classify a question as recurring decimals.

## Bright Minds teaching principle: recurring decimals

**Central idea:** Choose multipliers that make the recurring blocks line up. When the equations are subtracted, the identical recurring tails cancel.

- If the recurring block starts immediately after the decimal point: Equation 1 is the original number; Equation 2 multiplies by \(10^n\), where \(n\) is the recurring-block length.
- If non-recurring decimal digits come first: Equation 1 is the original number; Equation 2 multiplies by \(10^m\), where \(m\) is the number of non-recurring decimal digits; Equation 3 multiplies by \(10^{m+n}\), where \(n\) is the recurring-block length. Subtract Equation 2 from Equation 3.

Keep asking: Where does the recurring block begin? Are there non-recurring digits before it? How many places must the decimal move? Do the recurring parts line up? Why will subtraction cancel them?

Do not teach this as a blind two-equation/three-equation rule. Students should inspect the number and understand why the equation count follows from the position of the recurring block. Teach geometric series separately when the question explicitly requests it.

## Teaching-part architecture: exam-led, not generic topic-led

**The broad list of mathematical topics above must not be treated as the final document structure.** Bright Minds documents should be divided into numbered teaching parts that follow the recurring patterns in the actual MA110 examination questions and the order in which students can understand them. Each part should gather related question types into a coherent unit, even when a conventional syllabus might place them under a different broad heading.

The user's proposed structure illustrates the intended approach:
- **Part 1 — Sets of Numbers and Recurring Decimals**
- **Part 2 — Surds and Rationalising the Denominator**
- **Part 3 — Irrational Numbers and Proof by Contradiction**

These are examples of the desired organization, not yet a locked final sequence. The remaining parts must be determined by inspecting all question prompts, subparts, mathematical notation, original papers, notes and any equation bank. Do not force every topic into a generic syllabus outline or assume the provisional list above is the final arrangement.

For each proposed part:
1. Identify the exact question patterns that belong together across the papers.
2. Group those patterns into clear subtopics students can recognise.
3. Arrange subtopics from the prerequisite idea to the more demanding examination application.
4. Select representative questions from different papers and order them by the mathematical thinking required, not simply by paper year or calculation length.
5. Preserve each question's original wording, values, source paper, year and question/part number wherever available.
6. Give every question a stable index entry such as **Part 2 → Rationalising the denominator → conjugate denominator**, with a source reference. This makes questions easy to locate, retrieve, cross-reference and reuse in later lessons, quizzes and website features.
7. Where the same question type appears in multiple papers, group the pattern and list all verified source occurrences rather than scattering near-identical examples without explanation.
8. Keep a question in more than one part only when it genuinely tests distinct skills; record the cross-reference rather than duplicating the source record.

The final structure must be a **part-by-part examination map**, not just a list of topic names. Each part should have: part title, scope, subtopic sequence, exam-question patterns, linked source questions, prerequisite links and teaching progression.

Do not finalize part numbering or publish the full sequence until the unextracted source resources have been checked and the 194 structured records have been mapped. The recurring-decimal part can continue to be developed as a working lesson, but its final placement and neighbouring parts must be confirmed in the complete map.

## Additional source materials awaiting extraction and comparison

The MA110 course-resource register lists:
- BM 2021–2022 Test 1 and 2
- BM MA 110 past papers collection
- BM MA 110 Test 1 2022
- BM MA 110 Test One 2013
- BM MA test one 2022 marked script
- BM Mathematics 2026 Final Sessional Exam
- Set theory Part 1 original lecture note

Only the 2022 Test 1 resource currently has an extraction marked reviewed. The others require extraction or direct inspection and comparison with the structured bank. Also check whether an independent equation/formula bank exists outside the current question-bank tables.

## Cover assets and production gate

Final Bright Minds documents must use the exact approved assets:
- Front cover: `IMG-20261128-WA0009.jpg`
- Back cover: `IMG-20261128-WA0012.jpg`

The exact-name matching assets have now been located as `IMG-20261128-WA0009.webp` and `IMG-20261128-WA0012.webp`. Both were visually inspected and confirmed as the approved Bright Minds front and back covers. Preserve the supplied artwork exactly; convert only the file format if required for Word/PDF embedding. Do not replace them with other cover designs.

## Next steps

1. Extract and inspect the remaining MA110 source PDFs and original notes.
2. Reconcile source questions against the 194 structured records; preserve original wording and do not invent years, question numbers or marks.
3. Normalize the topic tags and finish the question-to-topic index, including the 80 untagged questions.
4. Finalize the topic order and coherent document parts from actual exam coverage.
5. Develop the recurring-decimal lesson from first principles using the seven alignment-method records and the separately requested geometric-series question.
6. Independently verify every worked solution.
7. Produce matching editable Word and PDF documents after the full audit and approved cover assets are available.

## Provenance and quality rules

- Preserve source wording, values, conditions and attribution.
- Distinguish exact past-paper questions from adapted practice.
- Do not use rejected Document Studio drafts or PDF-generation tests as templates, content sources or teaching references.
- Do not publish to the live website unless explicitly requested.
- Keep this audit current as further source materials are inspected and verified.


## Verified Library recovery update — 28 December 2026

A recursive Library listing has now located the following registered MA110 source files:

- `BM MA 110 past papers .pdf` — 81 pages; scanned, no selectable text.
- `2021-2022 Test 1 and 2.pdf` — 38 pages; scanned, no selectable text.
- `MA 110 Test One 2013.pdf` — 2 pages; scanned, no selectable text.
- `MATHEMATICS 2026 FINAL SESSIONAL EXAM.pdf` — 6 pages; scanned, no selectable text.
- `MA test one 2022 marked script.pdf` — 15 pages; scanned, no selectable text.

The exact-name cover assets are also present in the Library as `IMG-20261128-WA0009.webp` and `IMG-20261128-WA0012.webp`. These appear to be the corresponding supplied front/back assets; their visual contents and fidelity still need confirmation before final production. Do not substitute the unrelated PNG cover designs.

The scanned papers require page-image inspection/OCR and reconciliation against the 194 structured records. Their presence is not evidence that their questions have already been audited. The 81-page compilation should be checked page by page for repeated papers and additional questions before adding records to the index.


## Additional scanned-paper evidence — 28 December 2026

The 81-page `BM MA 110 past papers .pdf` compilation has been OCR-processed across all pages, with selected pages visually checked. It contains repeated scans; pages 35 and 76 contain the same MA110 Test 1 question set and must not be counted as separate examination occurrences.

Newly confirmed source details:
- Scan pages 34–35: MA110 Mathematical Methods I Test 1. Question 3(a)(i) asks for (0.121212\\ldots) as (a/b); Question 3(a)(ii) asks for (1.3121212\\ldots) as (a/b), 1.5 marks each. Question 3(b) asks students to use the irrationality of \\(\\sqrt6\\) to prove \\(\\sqrt2+\\sqrt3\\) irrational (4 marks). The year is not visible in the inspected paper header.
- Scan page 63: (0.5333333\\ldots) must be expressed as (a/b); the next subpart proves \\(\\sqrt5+1\\) irrational given \\(\\sqrt5\\) irrational. The paper header and question number are not yet known.
- The 2021–2022 scan, page 2, confirms the 23 February 2022 Test One Question 2(a): (3.3\\overline{12}) as a fraction in simplest form (5 marks), matching the structured-bank record.
- The same scan, page 4, confirms MA110 Test Two, 22 July 2022, Question 2(a): convert (3.\\overline7) to a reduced fraction using the sum to infinity of a geometric series (5 marks). This additional source occurrence was not in the original eight-record recurring-decimal count.
- MA110 Test One, 28 June 2013, Question 1(b): (1.171717\\ldots) as (a/b); Question 1(c) rationalise a denominator; Question 3(d) prove \\(\\sqrt5-1\\) irrational.

These findings show that the original eight structured-bank recurring-decimal records are not the full evidence base. The 81-page compilation contains further examples and repeated copies. Do not publish a new total frequency until paper identities and duplicates have been reconciled. OCR-discovered expressions must be checked against the scan image before publication.

The 2026 final sessional scan contains several additional families, but its MA110 course attribution has not yet been confirmed; do not include it in the MA110 map until verified.
