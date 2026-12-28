# MA110 — Recurring Decimals: Understanding and Converting Them into Fractions

**Bright Minds Tutorials | Working lesson manuscript | Part 1 draft**  
**Status:** Teaching-content draft; not yet approved for final Word/PDF layout.

## Start with the idea

A recurring decimal is a decimal in which one digit, or a group of digits, repeats forever.

For example:

- \(0.3333\ldots\) has one recurring digit: 3.
- \(0.121212\ldots\) has two recurring digits: 12.
- \(2.143143143\ldots\) has three recurring digits: 143.

The dots mean that the pattern continues without ending.

Our task in this lesson is to write such a decimal as a fraction.

Before we calculate, understand one important idea:

**We choose a multiplier that shifts the recurring digits into the same position in two equations. When we subtract the equations, the matching recurring parts cancel.**

That is the whole reason the method works. Keep this idea in mind as we work through the examples.

## 1. First, see why multiplication helps

Consider:

\[
x=0.333333\ldots
\]

If we multiply by 10, every digit moves one place to the left:

\[
10x=3.333333\ldots
\]

Compare the two equations:

\[
\begin{aligned}
10x&=3.333333\ldots\\
x&=0.333333\ldots
\end{aligned}
\]

The recurring tails are identical. Subtracting the second equation from the first removes them:

\[
9x=3
\]

Therefore,

\[
x=\frac{3}{9}=\frac13.
\]

Notice what made this possible: multiplying by 10 moved the recurring 3 into the position where the two recurring tails matched.

We will use the same idea for longer recurring blocks.

## 2. When two equations are enough

Use two equations when the recurring block begins immediately after the decimal point.

### Example 1: One recurring digit

Convert \(0.\overline{6}\) into a fraction.

Let

\[
x=0.666666\ldots \tag{Equation 1}
\]

There is one recurring digit. Multiplying by 10 shifts the recurring 6 one place to the left:

\[
10x=6.666666\ldots \tag{Equation 2}
\]

Now the recurring parts line up. Subtract Equation 1 from Equation 2:

\[
\begin{aligned}
10x-x&=6.666666\ldots-0.666666\ldots\\
9x&=6\\
x&=\frac69=\frac23.
\end{aligned}
\]

Therefore,

\[
\boxed{0.\overline6=\frac23}
\]

**Why did we multiply by 10?** Because the recurring block contains one digit. We needed to shift it one place so the recurring tails would line up.

### Example 2: Two recurring digits

Convert \(0.\overline{12}\) into a fraction.

Let

\[
x=0.12121212\ldots \tag{Equation 1}
\]

The recurring block is 12. It contains two digits, so multiply by 100:

\[
100x=12.12121212\ldots \tag{Equation 2}
\]

The recurring tails now match:

\[
\begin{aligned}
100x-x&=12.121212\ldots-0.121212\ldots\\
99x&=12\\
x&=\frac{12}{99}\\
x&=\frac4{33}.
\end{aligned}
\]

Therefore,

\[
\boxed{0.\overline{12}=\frac4{33}}
\]

**Remember:** one recurring digit means multiply by 10; two recurring digits means multiply by 100; three recurring digits means multiply by 1,000. We are not memorising random multipliers. We are moving one complete recurring block.

## 3. When three equations are needed

Now consider a different kind of decimal:

\[
2.0722222\ldots
\]

The digit 2 repeats, but it does not begin immediately after the decimal point. The digits 0 and 7 come first and do not repeat.

If we multiply the original number by 10, the recurring block will not yet be in the same position as it is in the original equation. We first need to move past the two non-recurring decimal digits.

This is why we use three equations.

### Example 3: Two non-recurring digits before one recurring digit

Convert \(2.07\overline2\) into a fraction.

**Equation 1: Start with the original number.**

\[
x=2.0722222\ldots \tag{Equation 1}
\]

There are two non-recurring digits (0 and 7) before the recurring 2.

**Equation 2: Move the non-recurring digits past the decimal point.**

There are two non-recurring digits, so multiply by 100:

\[
100x=207.22222\ldots \tag{Equation 2}
\]

Now the recurring 2 begins immediately after the decimal point.

**Equation 3: Move one complete recurring block.**

The recurring block has one digit. We need a total shift of three places: two places for the non-recurring digits and one more for the recurring digit. Multiply the original equation by 1,000:

\[
1000x=2072.22222\ldots \tag{Equation 3}
\]

Now compare Equations 2 and 3. Their recurring tails match exactly.

Subtract Equation 2 from Equation 3:

\[
\begin{aligned}
1000x-100x&=2072.22222\ldots-207.22222\ldots\\
900x&=1865\\
x&=\frac{1865}{900}\\
x&=\frac{373}{180}.
\end{aligned}
\]

Therefore,

\[
\boxed{2.07\overline2=\frac{373}{180}}
\]

**The important point:** We did not choose 100 and 1,000 by guessing. We used 100 to move the two non-recurring digits, then 1,000 to move those two digits plus one full recurring digit.

## 4. How to decide what to do in an examination

Before writing any equation, inspect the decimal.

Ask yourself:

1. Where does the recurring block begin?
2. Are there any non-recurring digits after the decimal point before the recurring block?
3. How many digits are in the recurring block?

Then decide:

- If there are **no non-recurring digits before the recurring block**, use two equations.
- If there **are non-recurring digits before the recurring block**, use three equations: first move past the non-recurring digits, then move one full recurring block.

The reason for every multiplier is the same: **make the recurring parts line up so that subtraction removes them.**

## 5. Past-paper practice with worked solutions

The following questions are drawn from the structured MA110 question bank and the original scanned MA110 papers recovered during the wider source audit. Where the scan's paper year or question number is not visible, that limitation is stated rather than guessed. Some database records provide only a bank position, while some scanned source pages do not show the paper year. Preserve the available source details without inventing missing question numbers or years.

### Past-paper question A — MA110, 2015/2016

**Original wording:** “Express the recurring decimal in the form \(\frac ab\), where a and b are integers and \(b\ne0\).”

Given:

\[
x=2.\overline{143}=2.143143143\ldots
\]

The recurring block is 143, which contains three digits. It starts immediately after the decimal point, so two equations are enough.

\[
\begin{aligned}
x&=2.143143143\ldots &&\text{(Equation 1)}\\
1000x&=2143.143143143\ldots &&\text{(Equation 2)}
\end{aligned}
\]

Subtract Equation 1 from Equation 2:

\[
\begin{aligned}
999x&=2143.143143\ldots-2.143143\ldots\\
999x&=2141\\
x&=\frac{2141}{999}.
\end{aligned}
\]

The fraction is already in its simplest form.

\[
\boxed{2.\overline{143}=\frac{2141}{999}}
\]

### Past-paper question B — MA110, 2018

**Original wording:** “Express 0.121212… as \(\frac ab\) in its simplest form, where a,b are integers and \(b\ne0\).”

Let

\[
\begin{aligned}
x&=0.121212\ldots &&\text{(Equation 1)}\\
100x&=12.121212\ldots &&\text{(Equation 2)}
\end{aligned}
\]

The recurring block has two digits, so multiplying by 100 makes the recurring parts line up.

\[
\begin{aligned}
100x-x&=12.121212\ldots-0.121212\ldots\\
99x&=12\\
x&=\frac{12}{99}=\frac4{33}.
\end{aligned}
\]

\[
\boxed{0.121212\ldots=\frac4{33}}
\]

### Past-paper question C — MA110, 2018

**Original wording:** “Express 1.121212… as \(\frac ab\) in its simplest form, where a,b are integers and \(b\ne0\).”

The recurring block still begins immediately after the decimal point. The integer part being 1 does not change the method.

\[
\begin{aligned}
x&=1.121212\ldots &&\text{(Equation 1)}\\
100x&=112.121212\ldots &&\text{(Equation 2)}
\end{aligned}
\]

Subtract:

\[
\begin{aligned}
99x&=111\\
x&=\frac{111}{99}=\frac{37}{33}.
\end{aligned}
\]

\[
\boxed{1.121212\ldots=\frac{37}{33}}
\]

### Past-paper question D — MA110, Mathematical Methods (2018/2019)

**Original wording:** “Express 2.07 with the final 2 recurring as a fraction \(\frac ab\) in its simplest form, where a and b are integers and \(b\ne0\).”

The recurring part begins after two non-recurring digits. Use three equations:

\[
\begin{aligned}
x&=2.072222\ldots &&\text{(Equation 1)}\\
100x&=207.2222\ldots &&\text{(Equation 2)}\\
1000x&=2072.2222\ldots &&\text{(Equation 3)}
\end{aligned}
\]

Subtract Equation 2 from Equation 3:

\[
\begin{aligned}
900x&=1865\\
x&=\frac{1865}{900}\\
x&=\frac{373}{180}.
\end{aligned}
\]

\[
\boxed{2.07\overline2=\frac{373}{180}}
\]

### Past-paper question E — M110 Test 1, 23 February 2022

**Original wording:** “Express 3.3 with recurring 12 (3.3121212...) as a fraction \(\frac ab\) in simplest form, where a and b are integers and b is not equal to zero.”

Here, the first digit after the decimal point (3) is non-recurring. The recurring block is 12, which contains two digits.

\[
\begin{aligned}
x&=3.3121212\ldots &&\text{(Equation 1)}\\
10x&=33.121212\ldots &&\text{(Equation 2)}\\
1000x&=3312.121212\ldots &&\text{(Equation 3)}
\end{aligned}
\]

Why 10 and 1,000? One non-recurring digit means the first shift is one place. One non-recurring digit plus a two-digit recurring block means the second shift is three places.

Subtract Equation 2 from Equation 3:

\[
\begin{aligned}
990x&=3312.121212\ldots-33.121212\ldots\\
990x&=3279\\
x&=\frac{3279}{990}\\
x&=\frac{1093}{330}.
\end{aligned}
\]

\[
\boxed{3.3\overline{12}=\frac{1093}{330}}
\]

### Past-paper question F — Mathematics Test (year not recorded)

**Original wording:** “Express 1.171717... as a fraction \(\frac ab\) in its simplest form, where a and b are integers and b is not equal to zero.”

The recurring block is 17. It starts immediately after the decimal point, so use two equations:

\[
\begin{aligned}
x&=1.171717\ldots &&\text{(Equation 1)}\\
100x&=117.171717\ldots &&\text{(Equation 2)}
\end{aligned}
\]

Subtract:

\[
\begin{aligned}
99x&=116\\
x&=\frac{116}{99}.
\end{aligned}
\]

\[
\boxed{1.171717\ldots=\frac{116}{99}}
\]


### Additional source questions recovered from the scanned papers

The first structured-bank review did not contain every recurring-decimal question. The following items were recovered by inspecting the original scan pages. Their source references are retained even where the paper year or question number is not visible.

#### Past-paper question G — Mathematics Past Paper (2023/2024), bank position 1(ii)

**Original wording:** “Express 2.590, with the recurring bar over 90, as a fraction \\(\\frac ab\\) in its lowest terms.” (2.5 marks.) The full question's part (i) is a set-identity proof; this subpart must also be indexed under recurring decimals.

Let \\(x=2.5\\overline{90}\\):

\\[
\\begin{aligned}
10x&=25.909090\\ldots\\\\
1000x&=2590.909090\\ldots\\\\
990x&=2565\\\\
x&=\\frac{2565}{990}=\\boxed{\\frac{57}{22}}.
\\end{aligned}
\\]

#### Past-paper question H — MA110 Test 1, scan pages 34–35 (year not visible)

**Original wording:** “Express the following in the form \\(\\frac ab\\), where \\(a,b\\in\\mathbb Z\\) and \\(b\\ne0\\).” The paper gives two items:

1. \\(0.121212\\ldots\\) — already worked above as \\(4/33\\).
2. \\(1.3121212\\ldots\\) — a mixed recurring decimal.

For the second item, one digit (3) comes before the recurring block (12). Let \\(x=1.3121212\\ldots\\):

\\[
\\begin{aligned}
10x&=13.121212\\ldots\\\\
1000x&=1312.121212\\ldots\\\\
990x&=1299\\\\
x&=\\frac{1299}{990}=\\frac{433}{330}.
\\end{aligned}
\\]

\\[
\\boxed{1.3\\overline{12}=\\frac{433}{330}}
\\]

The same question set appears again at scan page 76. It is a duplicate scan and must not be counted as a second paper occurrence.

#### Past-paper question I — MA110 scan page 63 (paper identity and question number not visible)

**Original wording:** “Express the following in the form of \\(\\frac ab\\), where a and b are integers, \\(b\\ne0\\).”

Given \\(0.5333333\\ldots\\), one digit (5) is non-recurring and the digit 3 repeats:

\\[
\\begin{aligned}
x&=0.533333\\ldots\\\\
10x&=5.333333\\ldots\\\\
100x&=53.333333\\ldots\\\\
90x&=48\\\\
x&=\\frac{48}{90}=\\frac{8}{15}.
\\end{aligned}
\\]

\\[
\\boxed{0.5\\overline3=\\frac{8}{15}}
\\]

The scan page also contains a separate irrationality proof. Its paper identity and exact question reference must be recovered before the source is cited more specifically.

#### 2013 source cross-check — MA110 Test One, 28 June 2013, Question 1(b)

The paper asks students to express \\(1.171717\\ldots\\) in the form \\(a/b\\), where a and b are integers and \\(b\\ne0\\). This is the same mathematical item as Past-paper question F above, which is listed in the structured bank under a paper with year not recorded. Preserve both source references; do not count the same item twice when calculating the number of unique question patterns.

## 6. A different method when the question asks for a geometric series

One question in the deferred test explicitly asks for the sum to infinity of a geometric series. That instruction matters: here we should use the geometric-series method rather than silently replacing the requested method with subtraction.

### Past-paper question G — M110 Mathematical Methods I Deferred Test

**Original wording:** “Convert 5.777… (5 with recurring 7) to a fraction in its simplest form, using the sum to infinity of a geometric series.”

Separate the whole number from the recurring decimal:

\[
5.777\ldots=5+0.777\ldots
\]

Write the recurring part as a geometric series:

\[
0.777\ldots=0.7+0.07+0.007+\cdots
\]

This series has:

\[
a=0.7,\qquad r=0.1
\]

For a geometric series with \(|r|<1\), the sum to infinity is:

\[
S_\\infty=\frac{a}{1-r}
\]

Therefore,

\[
\begin{aligned}
0.777\ldots&=\frac{0.7}{1-0.1}\\
&=\frac{0.7}{0.9}\\
&=\frac79.
\end{aligned}
\]

Now add the whole number:

\[
5+\frac79=\frac{45}{9}+\frac79=\frac{52}{9}.
\]

\[
\boxed{5.777\ldots=\frac{52}{9}}
\]

This is a separate method. Students should recognise the instruction “using the sum to infinity of a geometric series” and respond accordingly.

### Additional geometric-series past-paper question — MA110 Test Two, 22 July 2022, Question 2(a)

**Original wording:** “Change the repeating decimal 3.7 to its reduced form \\(a/b\\), where a and b are integers and \\(b\\ne0\\), using sum to infinity of a geometric series.” (5 marks.) The recurring bar is over the 7 only, so the number is \\(3.\\overline7\\).

\\[
3.777\\ldots=3+0.777\\ldots=3+\\frac{0.7}{1-0.1}=3+\\frac79=\\boxed{\\frac{34}{9}}.
\\]

This question is separate from the deferred-test question (5.\\overline7). Both explicitly request the geometric-series method.

## 7. Check your understanding

Try these before looking back at the worked examples.

1. In \(0.\\overline{45}\), how many digits are in the recurring block? Which multiplier will make the recurring parts line up?
2. In \(4.06\\overline{3}\), how many non-recurring digits come before the recurring digit? How many equations will be needed?
3. Why do the recurring parts disappear when the equations are subtracted?
4. A student multiplies \(1.2\\overline{34}\) by 100 immediately. What has that multiplication achieved, and what shift is still needed to line up a complete recurring block?
5. Which method should be used if the question specifically says “using the sum to infinity of a geometric series”?

### Answers for self-check

1. Two recurring digits; multiply by 100.
2. Two non-recurring digits; use three equations.
3. Because the recurring tails are identical and are subtracted from each other.
4. It moves the two non-recurring digits past the decimal point; one complete two-digit recurring block still needs to be shifted for the second multiplication.
5. The geometric-series method.

## Closing reminder

Do not begin by asking, “Do I multiply by 10, 100 or 1,000?”

Begin by asking, “Where does the recurring block start, and what must I shift so that the recurring parts line up?”

Once you can answer that, the equations follow naturally.
