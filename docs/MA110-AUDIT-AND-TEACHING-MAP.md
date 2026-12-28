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

## Provisional topic map

The current records support these broad teaching areas. The order and division into parts remain provisional until the other source PDFs and original notes are inspected.

1. Number systems, rational and irrational numbers, recurring decimals, proofs of irrationality.
2. Surds and radicals: simplification, operations and rationalising denominators.
3. Sets and intervals: notation, subsets, complements, union, intersection, Cartesian products, De Morgan's laws, set identities and number-line representation.
4. Binary operations: definition/closure, commutativity, associativity, identity/inverse where assessed, nested operations.
5. Algebraic manipulation and equations.
6. Quadratic equations and functions: completing the square, discriminants, roots and transformations of roots, vertices and extrema.
7. Polynomials: division, synthetic division, factor/remainder theorems, factorisation and polynomial equations.
8. Functions and mappings: domain/range, composition, inverse, one-to-one, onto, bijections, even/odd functions.
9. Function graphs: quadratic, modulus, radical, rational and piecewise graphs; intercepts and asymptotes.
10. Equations and inequalities: modulus, rational, quadratic and radical forms; interval notation, restrictions and checking.
11. Complex numbers: arithmetic, conjugates, solving for real components and proofs involving complex numbers.
12. Sequences and series: arithmetic/geometric progressions and sums; geometric-series conversion when explicitly assessed.
13. Optimisation and applications.
14. Matrices and coordinate geometry; establish their full scope from original papers.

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

These exact filenames were not located in the Library search performed during this audit. Do not replace them with other cover designs. Obtain the exact files before producing final branded Word and PDF deliverables.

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
