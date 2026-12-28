

## 14. Do not reuse failed drafts or prototypes as standards

Earlier Bright Minds MA110 Document Studio drafts and PDF-generation test documents were unsuccessful experiments. The user has explicitly rejected them as examples of acceptable content, teaching structure or design.

- **Do not use those drafts as templates, models, starting manuscripts or authoritative source material.**
- Do not copy their introductions, learning objectives, explanations, question selection, solutions, topic allocation, formatting or page layouts.
- Do not treat a previous test document as evidence that the new production standard has been met.
- Do not attempt to rescue or polish those drafts unless the user explicitly asks to inspect or recover a particular element.
- Build each new MA110 document afresh from the complete authoritative MA110 question bank, equation bank and original course/source materials, applying this current standard.
- Existing database drafts may remain stored for historical reference, but their presence does not imply approval or permission to reuse them.
- The current production standard in this file supersedes the content and design decisions embodied in those failed experiments.

**The new standard is the reference. The old drafts are not.**

## 15. Bright Minds teaching identity: teach understanding before procedure

Bright Minds must develop and continuously refine its own recognisable teaching approach. The purpose is not to make material look advanced or to imitate another teaching style. The purpose is to make difficult ideas understandable and help students become independent problem-solvers.

Apply these principles throughout MA110 and other Bright Minds tutorial materials:

1. **Introduce the underlying idea before the procedure.** Before presenting a formula, rule or sequence of steps, explain the principle that makes the method work.
2. **Teach recognition and decision-making.** Help students identify what kind of question they are facing, notice the important features, and decide which method is appropriate before they begin calculating.
3. **Explain why each important step is taken.** Do not present unexplained jumps, arbitrary multipliers or instructions that students are expected to memorise without understanding.
4. **Start simply and build carefully.** Begin with an accessible example that isolates the idea. Then increase the difficulty gradually, using examination-level questions only after the student has the necessary foundation.
5. **Reinforce central principles deliberately.** Revisit the same principle in later explanations, examples and questions, using slightly different wording or contexts. Repetition should strengthen understanding, not become empty duplication.
6. **Use questions to develop thinking.** Ask students to notice, compare, predict or explain where useful. For example: “Where does the recurring part begin?” or “What must line up before these equations can be subtracted?”
7. **Gradually remove support.** First demonstrate and explain; then solve with the student; then provide less guidance; finally let the student attempt a question independently.
8. **Keep difficulty purposeful.** Do not make an explanation or example unnecessarily complicated. Every increase in difficulty must prepare students for a real mathematical idea or examination demand.
9. **Connect teaching to the actual examination bank.** Use authentic questions to show where and how the principle is assessed. Preserve original wording, values and source details. Never invent a past-paper attribution.
10. **Check that the student can transfer the idea.** A topic is not adequately taught merely because a worked example has been completed. Students should be able to recognise a new question of the same type and choose a sensible starting method themselves.

A useful Bright Minds teaching sequence is:

**Understand the idea → recognise the pattern → choose the method → apply it with reasons → practise with decreasing support → solve independently.**

This is a flexible guide, not a rigid template. The order and number of examples should serve the mathematics and the student's understanding.

## 16. Worked teaching principle: recurring decimals

The recurring-decimal lesson must teach the reason for the multipliers before asking students to memorise them.

**Central principle:** Choose multipliers that make the recurring blocks line up in two equations. When the equations are subtracted, the identical recurring tails cancel.

First help students distinguish two situations:

### A. The recurring block begins immediately after the decimal point

Only two equations are needed:

- Equation 1: write the original number as (x).
- Equation 2: multiply by (10^n), where (n) is the number of digits in the recurring block.

The recurring blocks then line up. Subtract the equations to eliminate the recurring part.

Example:

[
x=2.143143143\ldots
]
[
1000x=2143.143143143\ldots
]

The recurring block has three digits, so the multiplier is (10^3=1000). Subtraction gives (999x=2141), hence (x=2141/999).

### B. Non-recurring digits come before the recurring block

Three equations are needed:

- Equation 1: write the original number as (x).
- Equation 2: multiply by (10^m), where (m) is the number of non-recurring digits after the decimal point. This moves the recurring block to begin immediately after the decimal point.
- Equation 3: multiply by (10^{m+n}), where (n) is the number of recurring digits. This shifts the recurring block by one complete cycle so that it lines up with Equation 2.

Subtract Equation 2 from Equation 3. The recurring tails cancel.

Example:

[
x=2.0722222\ldots
]
[
100x=207.22222\ldots
]
[
1000x=2072.22222\ldots
]

There are two non-recurring digits and one recurring digit. The multipliers are therefore (10^2) and (10^3). Subtraction gives (900x=1865), hence (x=373/180).

Keep returning to the same recognition questions throughout the lesson:

- Where does the recurring block begin?
- Are there non-recurring digits before it?
- How many places must the decimal move to bring the recurring block to the required position?
- Do the recurring parts now line up?
- Why will subtraction cancel them?

Do not teach this as a blind “two-equation rule” or “three-equation rule”. Teach students to inspect the number and understand why the required number of equations follows from the position of the recurring block.

A geometric-series solution may be taught separately when a question explicitly requests that method. Do not confuse that alternative with the alignment-and-subtraction method.

## 17. The standard is a living document

This standard must be improved as Bright Minds develops its teaching approach and as the user reviews lessons and identifies better ways to explain ideas.

- When a new teaching principle is agreed, add it to this file rather than leaving it only in chat.
- When revising a principle, preserve the useful reasoning and make the updated instruction clear.
- Apply improvements consistently to future documents and, where appropriate, revise work that has not yet been approved.
- Do not treat this standard as frozen or assume that the first version is perfect.
- Record meaningful changes in GitHub with a clear commit message so that the evolution of the Bright Minds standard is traceable.


## 18. Organize MA110 into exam-led teaching parts

MA110 material must not be organized as a generic list of broad syllabus topics. Build a clear sequence of numbered teaching parts around the recurring question patterns found in the actual examination papers and the prerequisites students need to understand them.

The user's proposed examples show the intended structure:
- **Part 1 — Sets of Numbers and Recurring Decimals**
- **Part 2 — Surds and Rationalising the Denominator**
- **Part 3 — Irrational Numbers and Proof by Contradiction**

These examples communicate the preferred style of organization; they are not automatically the final part titles or order. Determine the complete sequence only after auditing the actual question bank, all paper subparts and mathematical expressions, original source papers, notes and any equation bank.

For every part:
1. Group related examination question patterns into coherent, student-friendly subtopics.
2. Order the subtopics from the necessary foundational idea to progressively more demanding exam applications.
3. Arrange questions within each subtopic by the thinking skill required, with simple recognition and application before more complex variations.
4. Preserve exact source wording, values, conditions and available paper/year/question/part identifiers.
5. Maintain a stable question index using a hierarchy such as **Part → Subtopic → Question pattern → Source paper and question reference**. This must make each question easy to locate, retrieve, cross-reference and reuse in notes, quizzes and website tools.
6. Group repeated question patterns across different papers and list every verified source occurrence. Do not scatter equivalent questions randomly.
7. Cross-reference questions that genuinely test more than one skill instead of creating unnecessary duplicate records.
8. Keep a distinction between the part sequence used to teach students and the source-paper order used to preserve provenance.

The final planning artifact must be a part-by-part examination map containing each part's title, scope, subtopic sequence, recurring exam-question patterns, source-question references, prerequisites and teaching progression. Do not lock the part numbering until the full source audit and question mapping are complete. The structure should be understandable to students and practical for Bright Minds to maintain and search.


## 19. Produce documents one at a time, using two instruction layers

Bright Minds must not delay all document production until every topic, paper or subject has been completely audited. Work document by document. Continue improving the wider source audit in parallel, but begin a document as soon as its own scope and source evidence are sufficiently reliable.

Use two instruction layers:

### Layer A — Shared Bright Minds production standard

This applies to every Bright Minds document, across all subjects and fields. It governs the common visual identity, document quality, page design, typography, equation and diagram presentation, question-card conventions, source attribution, editing standards, quality assurance and final file formats.

The shared standard defines **how every document should look and how well it must be produced**. It does not force every subject to teach in the same order or use the same instructional pattern.

### Layer B — Topic-specific document brief

Create a separate brief for each individual document before writing its full manuscript. The brief defines **what this particular document teaches and how this topic should be taught**. It must specify:

1. Working title and document/part number.
2. Exact scope: what is included and what is deliberately excluded.
3. Student starting point and assumed prior knowledge.
4. Concepts, definitions, principles and relationships that must be explained.
5. Topic-specific teaching sequence, chosen to suit the actual subject rather than copied from a universal template.
6. Common misconceptions, difficult transitions and likely student errors to address.
7. The exact verified past-paper questions and source references selected for this document.
8. Supporting examples, diagrams, tables, graphs, demonstrations or equations required.
9. Practice progression, including where guidance should be reduced and independent practice begins.
10. Any unresolved source or academic issue that must be checked before publication.
11. A completion checklist specific to the topic.

A topic brief must be concise enough to guide production, but specific enough that another writer or future AI assistant can produce the same intended document without guessing.

### Document-by-document workflow

For each document, follow this cycle:

1. **Select one document.** Do not attempt to write several parts simultaneously.
2. **Prepare its topic-specific brief.** Use the shared standard plus the topic's actual question patterns and source materials.
3. **Verify the selected source material.** Check the original question wording, expressions, marks and attribution for every question intended for inclusion. If a source detail is unknown, label it honestly rather than inventing it.
4. **Write the complete teaching manuscript.** Focus on this document alone. Do not wait for unrelated topic audits to finish.
5. **Review the teaching.** Check conceptual correctness, progression, clarity, worked solutions, exam relevance and whether the student can transfer the method to unfamiliar questions.
6. **Produce the designed document.** Apply the shared visual standard and all approved brand assets.
7. **Quality-check the actual files.** Inspect the Word document and PDF page by page; confirm matching content, covers, layout, equations, references and readability.
8. **Approve and freeze the document.** Once accepted, treat it as the current approved version. Later improvements should be tracked as revisions rather than silently changing its scope.
9. **Move to the next document.** Reuse the shared standard, but create a new topic-specific brief.

Do not allow incomplete research on unrelated topics to block a document whose own content and sources are sufficiently verified. Conversely, do not fill gaps in the current document with guessed questions or invented source details.

### Shared design does not mean identical teaching

Keep the visual language consistent across subjects and fields, but allow topic-specific differences in the learning experience. Mathematics may need carefully sequenced algebraic working and graphs; Biochemistry may need pathway diagrams and clinical links; Anatomy may need labelled image placeholders, spatial relationships and regional organisation. The common identity remains Bright Minds, while the instructional design serves the topic.

### Start with a usable document, then improve the system

The aim is to establish a repeatable production process by completing real documents. Do not spend excessive time designing a universal framework before producing the first document. Capture improvements discovered during production in the shared standard and in the relevant topic brief.
