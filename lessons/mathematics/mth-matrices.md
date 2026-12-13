---
topic_id: mth-matrices
title: Matrices and Determinants
level: SS2 › Algebraic Processes
prerequisites: [linear-quadratic-equations, basic-arithmetic]
learning_outcomes:
  - Add, subtract, multiply matrices by scalar and by matrices (order matters)
  - Compute 2x2 and 3x3 determinants (Sarrus/cofactor), find inverse of 2x2
  - Solve simultaneous equations with inverse-matrix and Cramer's rule
---

# Matrices and Determinants

## 1. Hook — Why It Matters (WAEC 6–8 Marks + JAMB 3 Yearly)

Matrices deliver WAEC's most mechanical marks: multiplication (2–3 marks), $2\times2$ determinant/inverse (3 marks), $3\times3$ determinant (3 marks), simultaneous equations by matrix/Cramer (4–5 marks). JAMB asks ~3 yearly. Examiner complaints: "matrix multiplication was done element-wise," "adjoint signs were not alternated," and "inverse was attempted on a singular matrix." All three die here.

Nigerian uses: (a) WAEC grading — mark tables are matrices; weighting is matrix multiplication. (b) POS networks — rotation/reflection of screen graphics are $2\times2$ matrices. (c) Trade — price×quantity tables collapse via multiplication. (d) Transport — route-transition tables. (e) Betting accumulators — combined odds as products.

Target: multiply any compatible pair in 90 s, $2\times2$ inverse in 60 s, $3\times3$ determinant by Sarrus in 2 min, and solve any 2-variable system by inverse or Cramer.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Matrix | Yam table: rows (ridges) and columns (lines) | Rectangular array; order $m\times n$ (rows × columns) | $\begin{pmatrix}2&3\\1&4\end{pmatrix}$ is $2\times2$ |
| 2 | Order / compatibility | Dance pairing: inner numbers must match | $A_{m\times n}B_{n\times p} = C_{m\times p}$; $n$ must match | $2\times3$ times $3\times2$ → $2\times2$ |
| 3 | Scalar multiplication | Season every dish equally | $kA$: multiply EVERY entry | $2\begin{pmatrix}1&2\\3&4\end{pmatrix} = \begin{pmatrix}2&4\\6&8\end{pmatrix}$ |
| 4 | Matrix multiplication | Each guest tastes each dish (row meets column) | $C_{ij} = \sum_k A_{ik}B_{kj}$ (row×column dot) | $\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix} = \binom{17}{39}$ |
| 5 | Identity $I$ | Mirror — changes nothing | $I = \begin{pmatrix}1&0\\0&1\end{pmatrix}$; $AI = IA = A$ | Neutral element |
| 6 | Zero matrix | Empty barn — kills everything | All entries 0; $A+0 = A$ | Additive identity |
| 7 | Determinant $\|A\|$ | The secret number deciding solvability | $2\times2$: $ad-bc$; zero → singular (no inverse) | $\begin{vmatrix}2&3\\1&4\end{vmatrix} = 5$ |
| 8 | Singular matrix | Locked door with no key | $\|A\| = 0$; no inverse; system has 0/∞ solutions | $\begin{pmatrix}2&4\\1&2\end{pmatrix}$ singular |
| 9 | Adjoint (adjugate) | Swap-and-negate dance partner | $2\times2$: swap $a,d$; negate $b,c$ | $\text{adj}\begin{pmatrix}a&b\\c&d\end{pmatrix} = \begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ |
| 10 | Inverse $A^{-1}$ | Undo button for matrices | $AA^{-1} = I$; $A^{-1} = \frac{1}{\|A\|}\text{adj}(A)$, $\|A\|\ne0$ | Solves $AX = B \Rightarrow X = A^{-1}B$ |
| 11 | Transpose $A^T$ | Flip over the diagonal stair | Rows↔columns: $(A^T)_{ij} = A_{ji}$ | $\begin{pmatrix}1&2\\3&4\end{pmatrix}^T = \begin{pmatrix}1&3\\2&4\end{pmatrix}$ |
| 12 | Cramer's rule | Price-tag method: replace columns with answers | $x = \Delta_x/\Delta$, $y = \Delta_y/\Delta$ ($\Delta = \|A\|$) | Determinants ratio |

Memory anchor: "ROWS-ways (across), COLUMNS-lift (down). Multiply: ROW-meets-COLUMN (dot them). Inverse: SWAP $a,d$; NEGATE $b,c$; DIVIDE by determinant."

## 3. Concept 1 — Addition, Scalars, Multiplication (Order Matters)

Intuition: add cup-to-cup (same positions); multiply by row-shaking-hands-with-column. $AB \ne BA$ — order is content.

Addition: same order only: $\begin{pmatrix}2&3\\1&4\end{pmatrix}+\begin{pmatrix}5&-1\\0&2\end{pmatrix} = \begin{pmatrix}7&2\\1&6\end{pmatrix}$. Different orders CANNOT add — JAMB lists the "added anyway" trap.

Multiplication fully worked: $A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B = \begin{pmatrix}5&6\\7&8\end{pmatrix}$:

$$AB = \begin{pmatrix}2(5)+3(7) & 2(6)+3(8)\\1(5)+4(7) & 1(6)+4(8)\end{pmatrix} = \begin{pmatrix}31&36\\33&38\end{pmatrix}$$

Reverse: $BA = \begin{pmatrix}5(2)+6(1) & 5(3)+6(4)\\7(2)+8(1) & 7(3)+8(4)\end{pmatrix} = \begin{pmatrix}16&39\\22&53\end{pmatrix} \ne AB$. Non-commutativity PROVED numerically — quote it in WAEC ("matrix multiplication is not commutative").

Matrix×vector (systems preview): $\begin{pmatrix}2&3\\1&4\end{pmatrix}\binom{x}{y} = \binom{2x+3y}{x+4y}$ — each row is one equation's LHS.

Powers: $A^2 = AA$ (same rule); $A^0 = I$ (by convention); verify $AI = A$.

Nigerian examples: (1) Price table $\begin{pmatrix}400&500\end{pmatrix}\binom{3}{2} = 2200$ naira (3 bags rice + 2 beans). (2) Marks: weights row × scores column = final grade.

Memory trick: "Add CUP-to-cup (same seats). Multiply: LEFT-row DOT RIGHT-column — point across, multiply pairs, add." "Inner dimensions MUST kiss ($2\times\underline{3}\cdot\underline{3}\times2$); outer give answer size."

JAMB trap warning: element-wise multiplication ($\begin{pmatrix}2\cdot5&3\cdot6\\…\end{pmatrix}$) — JAMB lists it; always row×column. And $A+B$ with different orders is UNDEFINED — "cannot be evaluated" is the answer, not a computed matrix.

## 4. Concept 2 — Determinants: $2\times2$, $3\times3$ (Sarrus + Cofactor)

Intuition: determinant is the scale factor of the transformation (area multiplier); zero means the matrix flattens space (singular — no undo).

$2\times2$: $\begin{vmatrix}a&b\\c&d\end{vmatrix} = ad-bc$. Example: $\begin{vmatrix}2&3\\1&4\end{vmatrix} = 8-3 = 5$. Sign discipline: $bc$ SUBTRACTED as a block.

Sarrus ($3\times3$): copy first two columns right; sum DOWN-diagonals minus UP-diagonals. Fully:

$$\begin{vmatrix}1&2&3\\0&1&4\\5&6&0\end{vmatrix}: \text{down: } 1(1)(0)+2(4)(5)+3(0)(6) = 0+40+0 = 40$$

$$\text{up: } 3(1)(5)+1(4)(6)+2(0)(0) = 15+24+0 = 39 \Rightarrow \Delta = 40-39 = 1$$

Cofactor (works any size; WAEC accepts): expand along row 1: $\Delta = a_{11}C_{11}+a_{12}C_{12}+a_{13}C_{13}$ with checkerboard signs $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}}$. Zeros simplify — expand along the row/column with MOST zeros.

Singular test first: $\begin{pmatrix}2&4\\1&2\end{pmatrix}$: $4-4 = 0$ → no inverse; "not invertible" is the complete answer (don't attempt adjoint).

Nigerian examples: (1) Area of triangle from coordinates via $2\times2$ determinant: $A = \tfrac12|x_1(y_2-y_3)+\ldots|$. (2) Exchange-rate table invertibility — zero determinant means rates inconsistent.

Memory trick: "Sarrus: copy TWO columns, DOWN-minus-UP (\\\\ minus ////). Cofactor: CHESSBOARD signs (+−+/−+−/+−+)." "Singular = ZERO determinant = NO inverse — check FIRST, 5 seconds."

JAMB trap warning: sign errors on $ad-bc$ with negatives: $\begin{vmatrix}-2&3\\1&-4\end{vmatrix} = 8-3 = 5$ — compute $(-2)(-4) = +8$ carefully. And Sarrus only for $3\times3$ — JAMB offers "Sarrus on $2\times2$" nonsense in theory questions.

## 5. Concept 3 — Inverse of $2\times2$ and Solving Systems

Intuition: inverse is the undo button — wrap the system as $AX = B$, multiply by $A^{-1}$ on the LEFT.

Formula: $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Full system: $2x+3y = 7$, $x+4y = 6$:

$$A = \begin{pmatrix}2&3\\1&4\end{pmatrix},\ \Delta = 5,\ A^{-1} = \frac15\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$$

$$X = A^{-1}B = \frac15\begin{pmatrix}4&-3\\-1&2\end{pmatrix}\binom{7}{6} = \frac15\binom{28-18}{-7+12} = \frac15\binom{10}{5} = \binom{2}{1}$$

So $x = 2$, $y = 1$. Verify: $4+3 = 7$ ✓, $2+4 = 6$ ✓.

LEFT-multiplication only: $X = A^{-1}B$ (column on right); $BA^{-1}$ is wrong order — dimensions may even fail.

Cramer's rule twin: $\Delta = 5$; $\Delta_x = \begin{vmatrix}7&3\\6&4\end{vmatrix} = 28-18 = 10 \Rightarrow x = 2$; $\Delta_y = \begin{vmatrix}2&7\\1&6\end{vmatrix} = 12-7 = 5 \Rightarrow y = 1$. Replace the $x$-column with answers for $\Delta_x$.

Nigerian examples: (1) Two-goods pricing: yams/cassava from two market-day bills — inverse solves both prices at once. (2) Forex: two transactions in USD/GBP → rates via $A^{-1}$.

Memory trick: "SWAP $a,d$; NEGATE $b,c$; DIVIDE by $\Delta$. LEFT-multiply ($A^{-1}B$), never right." "Cramer: eXchange X-column for $\Delta_x$."

JAMB trap warning: singular system ($\Delta = 0$) — JAMB asks "solve" where no unique solution exists; answer: "no unique solution" (parallel lines). Attempting division by zero is the trap. Also $A^{-1}B$ vs $BA^{-1}$ — JAMB lists the right-multiplied vector.

## 6. Concept 4 — Transpose, Identity Tricks, $3\times3$ Systems, Verification

Intuition: transpose flips the table; $I$ is the do-nothing; verification ($AA^{-1} = I$; substitute into originals) is the examiner's love language.

Transpose rules: $(A^T)^T = A$; $(AB)^T = B^TA^T$ (order flips!); symmetric $A^T = A$. Use: verify hand-computed products.

Identity applications: $A^2-3A+2I$ style polynomial questions — replace $2$ with $2I$: $\begin{pmatrix}a&\ldots\end{pmatrix}$ compute termwise. If $A = \begin{pmatrix}2&0\\0&3\end{pmatrix}$ (diagonal): $A^2 = \begin{pmatrix}4&0\\0&9\end{pmatrix}$ — powers act entrywise ONLY for diagonal.

$3\times3$ systems (WAEC essay extension): Cramer's rule extends ($\Delta,\Delta_x,\Delta_y,\Delta_z$ as $3\times3$ determinants); or elimination first (faster by hand). Strategy: use elimination for numbers, Cramer when asked explicitly ("by Cramer's rule" — method marks depend on determinants shown).

Verification protocol: (1) $AA^{-1} = I$ check ($2\times2$ instant); (2) substitute $(x,y)$ into BOTH originals; (3) determinant non-zero stated. Three checks, 30 seconds, full reliability marks.

Nigerian examples: (1) WAEC table: confirm mark-weighting matrix times scores reproduces totals ($AX = B$ check). (2) Stock: opening + deliveries − sales matrices must equal closing (addition audit).

Memory trick: "TRANSPOSE flips (rows become columns). VERIFY twice: inverse-times-original $= I$; answers in BOTH equations."

JAMB trap warning: $(AB)^{-1} = B^{-1}A^{-1}$ (order flips) — JAMB's $A^{-1}B^{-1}$ option traps. And "find $A^T$" of non-square: shape flips ($2\times3 \to 3\times2$) — answers keeping shape are traps.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Add $\begin{pmatrix}2&3\\1&4\end{pmatrix}+\begin{pmatrix}5&-1\\0&2\end{pmatrix}$. Cup-to-cup: $\begin{pmatrix}7&2\\1&6\end{pmatrix}$ [A1]. Scalar $2A = \begin{pmatrix}4&6\\2&8\end{pmatrix}$ [A1]. Wrong path: adding different-order matrices.

**Example 2 (easy):** Determinant $\begin{vmatrix}2&3\\1&4\end{vmatrix}$. $8-3 = 5$ [M1][A1]. Hence invertible [A1-note]. Wrong path: $8+3 = 11$ (adding instead of subtracting).

**Example 3 (medium):** Multiply $AB$ above ($A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B = \begin{pmatrix}5&6\\7&8\end{pmatrix}$). Four dots: $\begin{pmatrix}31&36\\33&38\end{pmatrix}$ [M1][M1][A1]. Show $BA = \begin{pmatrix}16&39\\22&53\end{pmatrix} \ne AB$ [A1]. Wrong path: element-wise $\begin{pmatrix}10&18\\7&32\end{pmatrix}$.

**Example 4 (medium):** Inverse of $A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$. $\Delta = 5$ [M1]; adjoint $\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$ [M1]; $A^{-1} = \frac15(\ldots)$ [A1]; verify $AA^{-1} = I$ [A1]. Wrong path: forgetting $1/\Delta$.

**Example 5 (hard / WAEC essay):** $3\times3$ determinant $\begin{vmatrix}1&2&3\\0&1&4\\5&6&0\end{vmatrix}$ by Sarrus + cofactor check. Sarrus down $40$, up $39$: $\Delta = 1$ [M1][M1][A1]. Cofactor row 1: $1(0-24)-2(0-20)+3(0-5) = -24+40-15 = 1$ ✓ [M1][A1]. Wrong path: sign-board ignored ($+2$ instead of $-2$).

**Example 6 (hard / WAEC essay):** Solve $2x+3y = 7$, $x+4y = 6$ by inverse-matrix AND Cramer. Inverse route: $X = \binom{2}{1}$ [M1][M1][A1]. Cramer: $\Delta = 5$, $\Delta_x = 10$, $\Delta_y = 5$: $x = 2$, $y = 1$ [M1][A1]. Verify both [A1-hygiene]. Wrong path: $X = BA^{-1}$ order.

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 200, "label": "A 2x3 B 3x2"},
  {"type": "arrow", "x": 330, "y": 200, "label": "inner 3=3 OK"},
  {"type": "box", "x": 540, "y": 200, "label": "row DOT column"},
  {"type": "arrow", "x": 720, "y": 200, "label": "outer 2x2"},
  {"type": "box", "x": 880, "y": 200, "label": "C 2x2"},
  {"type": "box", "x": 200, "y": 430, "label": "det = ad-bc = 5"},
  {"type": "arrow", "x": 500, "y": 430, "label": "swap a,d negate b,c /5"},
  {"type": "box", "x": 780, "y": 430, "label": "A-1 verify xI"}
]
```

*Caption — Compatibility check (top) and $2\times2$ inverse pipeline (bottom). Students must write the inner-dimensions kiss and verify $AA^{-1} = I$.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "3x3 + copy 2 cols"},
  {"type": "arrow", "x": 330, "y": 300, "label": "down \\\\ sum 40"},
  {"type": "box", "x": 550, "y": 300, "label": "up //// sum 39"},
  {"type": "arrow", "x": 720, "y": 300, "label": "40-39"},
  {"type": "box", "x": 890, "y": 300, "label": "det = 1"}
]
```

*Caption — Sarrus with copied columns: three down-arrows summed, three up-arrows summed, subtract. Mark each diagonal product — markers trace them.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "AX=B"},
  {"type": "arrow", "x": 280, "y": 300, "label": "LEFT x A-1"},
  {"type": "box", "x": 480, "y": 300, "label": "X=A-1 B"},
  {"type": "arrow", "x": 660, "y": 300, "label": "substitute"},
  {"type": "box", "x": 870, "y": 300, "label": "(2,1) both OK"}
]
```

*Caption — Matrix-solution pipeline: wrap, left-multiply, substitute-verify. What to label for full marks: $\Delta\ne0$ statement, $A^{-1}$ line, and both verification ticks.*

What to label for full marks: dimensions kiss, each dot product, $\Delta$ value, adjoint line, $AA^{-1} = I$ check, both-equation ticks.

## 9. Solved Demo Exam Room

**WAEC essay (timed 8 minutes):** *"Given $A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B = \binom{7}{6}$: (a) $|A|$ (b) $A^{-1}$ (c) solve $AX = B$."* Minute 0–2: (a) $\Delta = 8-3 = 5$ [M1][A1]. Minute 2–4: (b) adjoint + $1/5$ [M1][A1]. Minute 4–6: (c) $X = A^{-1}B = \binom{2}{1}$ [M1][A1]. Minute 6–8: verify $AA^{-1} = I$ and both equations ✓. Wrong-path autopsy: element-wise "multiplication" for (c); right-multiply $BA^{-1}$; singular panic (here $\Delta = 5 \ne 0$ — proceed). Speed shortcut: adjoint read-off (swap 2↔4, negate 3,1) in one line.

**JAMB MCQ 1:** *"If $A = \begin{pmatrix}2&4\\1&2\end{pmatrix}$, $A^{-1}$ is: A) does not exist B) $\frac14\begin{pmatrix}2&-4\\-1&2\end{pmatrix}$ C) $\begin{pmatrix}2&-4\\-1&2\end{pmatrix}$ D) $\begin{pmatrix}1/2&1/4\\1&1/2\end{pmatrix}$."* Kill logic: any computed inverse divides by $\Delta = 0$ — impossible. Live: $4-4 = 0$ → A. All other options divide by zero.

**JAMB MCQ 2:** *"$\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix} =$ A) $\binom{17}{39}$ B) $\binom{5}{24}$ C) $\binom{6}{8}$ D) $(17\ 39)$."* Kill logic: B element-wise; C adds; D row-vector shape (answer must be $2\times1$). Live: rows dot $\binom{5}{6}$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $\begin{vmatrix}2&3\\1&4\end{vmatrix}$: A) 5 B) 11 C) −5 D) 8 — **Answer A.** $8-3$. B adds.
2. $A$ above invertible? A) yes B) no C) sometimes D) zero matrix — **Answer A.** $\Delta = 5\ne0$.
3. $\binom{\text{product}}$ $\begin{pmatrix}1&2\\3&4\end{pmatrix}\binom{5}{6}$: A) $\binom{17}{39}$ B) $\binom{5}{24}$ C) $\binom{6}{8}$ D) $(17\ 39)$ — **Answer A.** Row-dot-column.
4. Singular: A) $\begin{pmatrix}2&4\\1&2\end{pmatrix}$ B) $\begin{pmatrix}2&3\\1&4\end{pmatrix}$ C) $I$ D) $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ — **Answer A.** $4-4 = 0$.
5. $A^{-1}$ of $\begin{pmatrix}2&3\\1&4\end{pmatrix}$: A) $\frac15\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$ B) $\frac15\begin{pmatrix}2&-3\\-1&4\end{pmatrix}$ C) $\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$ D) $\frac15\begin{pmatrix}4&3\\1&2\end{pmatrix}$ — **Answer A.** Swap $a,d$ + negate + divide. B forgets swap.
6. $AB$ vs $BA$ ($2\times2$): A) generally unequal B) always equal C) $AB = 0$ D) $AB = I$ — **Answer A.** Non-commutative.
7. $2A$ for $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$: A) $\begin{pmatrix}2&4\\6&8\end{pmatrix}$ B) $\begin{pmatrix}2&2\\3&4\end{pmatrix}$ C) $\begin{pmatrix}1&2\\6&8\end{pmatrix}$ D) $\begin{pmatrix}2&4\\3&4\end{pmatrix}$ — **Answer A.** Every entry.
8. $A_{2\times3}B_{?}$ compatible: A) $3\times n$ B) $2\times n$ C) $n\times2$ D) any — **Answer A.** Inner must be 3.
9. Cramer $x = $: A) $\Delta_x/\Delta$ B) $\Delta/\Delta_x$ C) $\Delta_x\Delta$ D) $\Delta_y/\Delta$ — **Answer A.**
10. $(AB)^T$: A) $B^TA^T$ B) $A^TB^T$ C) $AB$ D) $(AB)^{-1}$ — **Answer A.** Order flips.

WAEC structured:

11. $A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$: $|A|$, $A^{-1}$ with verification. [5] — M1 det; A1 $5$; M1 adjoint; A1 inverse; A1 $AA^{-1} = I$.
12. Multiply $AB$ and $BA$ for above $2\times2$ pair; comment. [5] — M1 four dots $AB$; A1 $\begin{pmatrix}31&36\\33&38\end{pmatrix}$; M1 $BA$; A1 $\begin{pmatrix}16&39\\22&53\end{pmatrix}$; A1 $AB\ne BA$.
13. Sarrus determinant $\begin{vmatrix}1&2&3\\0&1&4\\5&6&0\end{vmatrix}$. [4] — M1 copied columns; M1 down sum $40$; M1 up sum $39$; A1 $1$.
14. Solve $2x+3y = 7$, $x+4y = 6$ by inverse matrix. [5] — M1 $A^{-1}$; M1 left-multiply; M1 arithmetic; A1 $x = 2$; A1 $y = 1$.
15. Same system by Cramer's rule. [4] — M1 $\Delta,\Delta_x,\Delta_y$; A1 values $5,10,5$; A1 $x = 2$, $y = 1$; A1 verification.

Fill in the blank:

16. $A^{-1} = \frac{1}{|A|}$____. — **Answer: $\text{adj}(A)$ (adjoint)**.
17. $A_{2\times3}B_{3\times4}$ has order ____. — **Answer: $2\times4$**.
18. $\begin{pmatrix}2&4\\1&2\end{pmatrix}$ is ____ (no inverse). — **Answer: singular ($|A| = 0$)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Element-wise multiplication | Row-dot-column | $\binom{17}{39}$ |
| 2 | Adjoint without sign change | Swap $a,d$; negate $b,c$ | $\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$ |
| 3 | Inverse of singular | No inverse if $\Delta = 0$ | "Does not exist" |
| 4 | Right-multiply $BA^{-1}$ | LEFT: $X = A^{-1}B$ | Order is content |
| 5 | Add different orders | Undefined | State impossibility |
| 6 | Forget $1/\Delta$ | Divide every entry | $\frac15(\ldots)$ |
| 7 | $(AB)^{-1} = A^{-1}B^{-1}$ | $= B^{-1}A^{-1}$ | Order flips |
| 8 | Sarrus on $2\times2$ | $3\times3$ only (or cofactor) | $ad-bc$ for $2\times2$ |
| 9 | $\Delta$ sign with negatives | Parenthesise products | $(-2)(-4) = +8$ |

Revision checklist: [ ] Dimensions kissed [ ] Row-dot-column [ ] $\Delta$ computed + singular checked [ ] Adjoint swap-negate [ ] $1/\Delta$ applied [ ] Left-multiply [ ] $AA^{-1} = I$ verified [ ] Both equations verified [ ] Shape of answer correct.

Formula sheet box: $C_{ij} = \sum_k A_{ik}B_{kj}$ · $|A|_{2\times2} = ad-bc$ · Sarrus: copy 2, down−up · $A^{-1} = \frac{1}{\Delta}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ · $X = A^{-1}B$ · Cramer $x = \Delta_x/\Delta$ · $(AB)^T = B^TA^T$, $(AB)^{-1} = B^{-1}A^{-1}$.

Next-topic bridge: → `mth-vectors-transformations.md` — every transformation matrix multiplies exactly as drilled here; determinants give the area scale factor ($|k|^2$ enlargements), and $A^{-1}$ undoes transformations.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $| \begin{smallmatrix}2&3\\1&4\end{smallmatrix} |$? — **$5$.**
2. Singular example? — **$\begin{pmatrix}2&4\\1&2\end{pmatrix}$ ($4-4 = 0$).**
3. Adjoint of $\begin{pmatrix}a&b\\c&d\end{pmatrix}$? — **$\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.**
4. $A^{-1}$ of $\begin{pmatrix}2&3\\1&4\end{pmatrix}$? — **$\frac15\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$.**
5. $2\times3$ times $3\times2$ → ? — **$2\times2$.**
6. Row-dot-column for $\binom{17}{39}$? — **Rows of $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ dot $\binom{5}{6}$.**
7. $X = A^{-1}B$ or $BA^{-1}$? — **$A^{-1}B$ (left).**
8. Cramer $x = $? — **$\Delta_x/\Delta$.**
9. $(AB)^T$? — **$B^TA^T$.**
10. $(AB)^{-1}$? — **$B^{-1}A^{-1}$.**
11. Sarrus: down sum, up sum ($1,2,3/0,1,4/5,6,0$)? — **$40$, $39$, $\Delta = 1$.**
12. Transpose shape $2\times3$ → ? — **$3\times2$.**
13. $I_{2}$? — **$\begin{pmatrix}1&0\\0&1\end{pmatrix}$.**
14. $A+0$? — **$A$.**
15. Incompatible add verdict? — **"Cannot be evaluated" (orders differ).**
16. $2A$ for $\begin{pmatrix}1&2\\3&4\end{pmatrix}$? — **$\begin{pmatrix}2&4\\6&8\end{pmatrix}$.**
17. $\Delta$ with negatives ($\begin{smallmatrix}-2&3\\1&-4\end{smallmatrix}$)? — **$8-3 = 5$.**
18. Solve $2x+3y = 7$, $x+4y = 6$? — **$(2,1)$.**
19. $\Delta = 0$ verdict? — **No unique solution (parallel/coincident).**
20. $A^TA$ symmetric? — **Yes, always ($(A^TA)^T = A^TA$).**
21. Trace of $\begin{pmatrix}2&3\\1&4\end{pmatrix}$? — **$6$ ($2+4$).**
22. $A^2$ means? — **$AA$ (row-dot-column with itself).**
23. Diagonal-matrix powers? — **Entrywise ($\begin{smallmatrix}2&0\\0&3\end{smallmatrix}^2 = \begin{smallmatrix}4&0\\0&9\end{smallmatrix}$).**
24. $AX = B$ with singular $A$? — **0 or infinitely many solutions — check consistency.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Worded matrix (price table × quantity vector).
2. $3\times3$ by cofactor along zero-richest row/column.
3. Upper/lower triangular determinant (= product of diagonal).
4. "Find $k$ for singularity" ($\Delta(k) = 0$ solve).
5. Inverse of diagonal ($1/$diagonal entries).
6. $A^2-3A+2I = 0$ polynomial (replace scalar with $I$).
7. Simultaneous with FRACTIONAL coefficients (clear first).
8. "Show $AB\ne BA$" numerically (compute both).
9. Transpose properties proof ($(AB)^T = B^TA^T$ on $2\times2$).
10. Encoding/decoding Hill-cipher style (multiply, mod 26) as extension.
11. System with parameter ("for which $k$ unique solution?" — $\Delta\ne0$).
12. Verify $AA^{-1} = I$ explicitly (reliability mark).

## 14. Appendix C — Speed Sheet + Cross Links

- Inner-dimensions kiss; outer give answer size.
- $\Delta$ first (singular check, 5 seconds); adjoint swap-negate; divide.
- Left-multiply; verify $AA^{-1} = I$ + both equations.
- Sarrus copy-2-columns; cofactor chessboard signs.
- Shapes: answer of $A_{m\times n}x$ is $m\times1$.
- Cross links: matrices → transformation matrices (vectors); determinants → area scale ($|k|^2$); $A^{-1}$ → undoing transformations; systems → simultaneous equations (algebra).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Find $k$ for singularity: $A = \begin{pmatrix}k&2\\3&6\end{pmatrix}$. $\Delta = 6k-6 = 0$ [M1]. $k = 1$ [A1]. At $k = 1$: rows dependent ($R_2 = 3R_1$) → 0/∞ solutions [A1][A1]. Lesson: parameter-singularity is one equation.
2. Upper-triangular $3\times3$ determinant: $\begin{vmatrix}2&5&9\\0&3&7\\0&0&4\end{vmatrix}$. $= 2\times3\times4 = 24$ [M1][A1]. Verify by Sarrus ($48+0+0-0-0-0 = 48$? recompute: down: $2(3)(4)+5(7)(0)+9(0)(0) = 24$; up: $9(3)(0)+2(7)(0)+5(0)(4) = 0$: $24$ ✓) [M1][A1]. Lesson: triangular → diagonal product (but verify once).
3. Solve with fractions: $\tfrac12x+\tfrac13y = 4$, $\tfrac14x-\tfrac16y = 1$ by matrix. Clear: $3x+2y = 24$, $3x-2y = 12$ [M1]. $A = \begin{pmatrix}3&2\\3&-2\end{pmatrix}$, $\Delta = -12$ [M1]. $A^{-1} = -\tfrac1{12}\begin{pmatrix}-2&-2\\-3&3\end{pmatrix}$; $X = \binom{6}{3}$ [A1][A1]. Check ✓ [hygiene]. Lesson: clear denominators BEFORE matrices.
4. Show $A^TA$ symmetric for $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$. $A^T = \begin{pmatrix}1&3\\2&4\end{pmatrix}$ [M1]. $A^TA = \begin{pmatrix}10&14\\14&20\end{pmatrix}$ [M1][A1]. Equals its transpose ✓ [A1]. Lesson: Gram matrices are symmetric exemplars.
5. For which $k$ does $kx+2y = 5$, $3x+ky = 7$ have a unique solution? $\Delta = k^2-6\ne0$ [M1]. $k\ne\pm\sqrt6$ [A1]. At $k = \sqrt6$: parallel (check ratios $k/3 = 2/k \ne 5/7$: $6/6$? $k/3 = \sqrt6/3$, $2/k = 2/\sqrt6 = \sqrt6/3$ equal; $5/7$ differs → no solution) [M1][A1]. Lesson: $\Delta = 0$ + inconsistent → parallel.

## 16. Exam-Day One-Page Recall

- Dimensions kiss (inner), answer takes outers; row-dot-column.
- $\Delta$ first; swap-negate-divide; LEFT-multiply $X = A^{-1}B$.
- Verify $AA^{-1} = I$ and both equations; shapes checked ($m\times1$).
- Sarrus copy-2/down−up; cofactor chessboard; triangular = diagonal product.
- Singular verdict in words ("no unique solution"), never divide by zero.
