# Bright Minds Tutorials — Quiz and Teaching-Content Standard

**Status:** Product and content requirements  
**Applies to:** Bright Minds Tutorials only  
**Repository:** `Somforge/bright-minds-tutorials-`

This document is the durable reference for how Bright Minds quizzes, marking, past-paper attribution, and teaching documents should work. Use it when changing the website, quiz builder, student assessment experience, or teaching materials. Do not apply these requirements to SomForge unless separately requested.

## 1. Core teaching principle

Bright Minds content must help beginners understand, not simply memorise answers.

Write as though **Ethan Makasa is personally teaching the student** and walking them through the work. The tone should be clear, natural, direct and engaging—not like a formal textbook.

Use the simplest English possible while keeping the academic meaning correct.

- Use short sentences and familiar words.
- Explain difficult terms immediately in ordinary English.
- Do not assume students already understand words such as *infinite*, *definite* or *indefinite*. Explain the idea in simple words first, then introduce the correct academic term.
- Explain calculations one step at a time.
- Never jump between steps without explaining why the next step is allowed.
- Use familiar examples where they help.
- Keep correct subject terminology, but explain it.
- Simple English must not mean shallow teaching. Explanations should still be complete and accurate.

## 2. Teaching-document standard

Every Bright Minds teaching document should:

1. Speak directly to the learner, as if Ethan is guiding them during a lesson.
2. Begin with the basic idea before moving to harder details.
3. Explain every new term in simple English.
4. Show worked examples step by step, explaining the reason for each step.
5. Use exam-oriented examples drawn from the actual papers available for the course.
6. Preserve mathematical notation accurately. Use properly typeset fractions, roots, indices, powers, matrices and other expressions—not plain-text approximations where proper notation is possible.
7. Include clear final answers and explanations of how they were reached.
8. Avoid unnecessarily complex English, unexplained jargon, and textbook-like paragraphs.

## 3. Use of past papers and source attribution

Past papers are a major source for Bright Minds quizzes and teaching examples.

- Prefer questions from the past papers uploaded for the relevant course.
- Keep the original question meaning and important conditions. Do not silently change the mathematics or subject being tested.
- Each question taken from a past paper should carry its source where that information is available.
- For the current collection, all papers come from the same university. Do not repeatedly display the university name on student-facing questions.
- Show a concise source label such as **MA110 — 2025**, **2022 Paper**, or **Question 4 — 2022**. Include the course code and year where they are known.
- Keep the institution/source information in the underlying question metadata so it can be identified internally and so future papers from other universities can be distinguished.
- When papers from other universities are added later, show the university name only when it is needed to distinguish the source.
- Where possible, retain the paper title, course, year, question number and page number in the source metadata.
- If a question has been adapted, label it as adapted from the source rather than presenting it as an exact copy.
- Never invent a paper year, question number or source. If the source is unknown, show that it is not yet confirmed rather than guessing.
- A quiz may combine questions from different papers. Each question should retain its own source attribution.

## 4. Two quiz modes

Every quiz should support two clearly selectable modes.

### A. Practice mode

- No countdown timer.
- Students can work at their own pace.
- Students can use the quiz to learn and revise.
- After answering, show the result and useful feedback according to the question type.
- Show a worked solution or explanation where one is available.
- For questions that require a proof or written method, show the full teaching solution; do not reduce the task to selecting an option.

### B. Exam practice mode

- A time limit must be set for the assessment by the administrator.
- Show the student the time allowed and a visible countdown while attempting the quiz.
- When the time reaches zero, automatically submit the attempt and mark the questions that can be marked automatically.
- Clearly show that the attempt ended because the time ran out.
- Do not apply a timer in Practice mode.
- The timer must use the assessment's configured duration; do not invent a default duration when creating an assessment.

The student should be able to identify which mode they are entering before starting.

## 5. Question types and marking

The quiz system must support different marking approaches because not every past-paper question can be fairly marked as a simple multiple-choice question.

### Automatically marked questions

Examples:
- Single-answer multiple-choice questions.
- Multiple-answer questions.
- Calculations with a clearly defined final answer, where reliable answer checking is possible.
- True/false questions, where appropriate.

The system should compare the student's response with the stored answer key and calculate the marks automatically.

For multiple-answer questions, the marking rule must be clear and consistent. Do not award full marks when the learner has selected an incomplete or incorrect set unless a separately defined partial-credit rule is configured.

### Written-answer questions

Questions that ask students to explain, prove, show that, derive, or give a method should allow a written response where the assessment supports it.

These questions need a marking guide or rubric. Do not pretend that an unreviewed written response has been automatically marked accurately.

Where automatic marking is not reliable, leave the response for teacher review and make that status clear.

### Step-by-step marking guides

For questions with working, allocate marks to meaningful steps. For example, a five-mark question might award marks for:

- Choosing the correct method.
- Showing the correct working.
- Reaching the required result.
- Giving a correct final conclusion.

The actual allocation must depend on the question and its official or teacher-prepared marking guide. Do not force every question into the same template.

## 6. Worked solutions and explanations

Some questions only need a concise explanation. Others—especially **prove**, **show that**, **explain** and multi-step calculation questions—need a full worked solution.

For a full solution:

1. State what the question wants the student to do, in simple words.
2. Identify the information or facts that will be used.
3. Show the first step.
4. Explain in simple English why that step is being done.
5. Continue one step at a time, showing the working clearly.
6. State the final result or conclusion.
7. For a proof, make sure the steps actually prove the statement; do not merely state the result.

Use simple English throughout. The explanation should be detailed enough that a beginner can follow it without needing someone to translate the wording.

A solution is a learning aid, not a substitute for marking. Keep the answer key, marking guide and student-facing explanation distinct where needed.

## 7. Results and feedback

- Show marks earned and total marks.
- Show the percentage when the assessment has a valid total mark.
- Give useful feedback, not just “correct” or “wrong”.
- For objective questions, explain why the correct answer is right and, where useful, why the learner's choice is not right.
- For written questions, show the marking breakdown after marking is complete.
- Clearly distinguish automatically marked results from responses awaiting teacher review.
- In Practice mode, make explanations and worked solutions available as part of learning. In Exam practice mode, reveal answers and solutions according to the assessment's configured review/release settings, so the exam is not unintentionally spoiled while it is still in progress.

## 8. Quiz-builder and data requirements

The quiz builder should make it possible for an administrator to:

- Choose Practice mode, Exam practice mode, or make both available.
- Set the time limit for Exam practice mode.
- Add different question types.
- Set marks for each question.
- Store the correct answer or answer key for objectively marked questions.
- Add a marking guide/rubric for written questions.
- Add a worked solution or explanation.
- Record the past-paper source and year for each question.
- Mark a question as an exact past-paper question or an adapted question.
- Preview the student experience before publishing.

The student experience should display a concise past-paper label (normally course/year) without repeating the current university name. Preserve institution details in metadata for future multi-university support.

## 9. Important implementation safeguards

- Do not claim a feature is implemented until it has been tested in the live Bright Minds student and admin flows.
- Keep automatic marking limited to question types the system can mark reliably.
- Do not silently discard written working or award marks without a defined rule.
- Do not show a timer in Practice mode.
- Do not start Exam practice mode without a configured time limit.
- On timeout, submit the current saved responses and mark what can be marked; written answers requiring review must remain pending review.
- Preserve source attribution when questions are copied, edited or imported from saved PDF extractions.
- Do not invent past-paper source details.
- Keep Bright Minds implementation separate from the SomForge portal and its database.

---

**Short version:** Bright Minds should teach in very simple English, sound like Ethan is personally guiding the learner, use real past-paper questions with concise course/year labels (without repeating the current university name), and offer both untimed Practice mode and timed Exam practice mode. Mark objective questions automatically, but use proper step-by-step marking guides and clear worked solutions for questions that require written reasoning or proof.
