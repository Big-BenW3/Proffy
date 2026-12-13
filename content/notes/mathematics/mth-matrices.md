---
topic_id: mth-matrices
title: Matrices and Determinants
jamb_objectives:
  - Add, subtract, multiply matrices and find determinants/inverses of 2x2
  - Solve simultaneous equations using matrices where applicable
waec_objectives:
  - Perform matrix operations and compute determinant and inverse
  - Use matrices to solve simultaneous linear equations
exam_weight: med
---

# Matrices and Determinants

## 1. Canonical definition
A **matrix** is a rectangular array of numbers with order $m \times n$ ($m$ rows, $n$ columns). Two matrices are equal iff same order and all entries equal. The **determinant** of $\begin{pmatrix}a & b \\ c & d\end{pmatrix}$ is $ad-bc$. A matrix is **singular** if determinant $= 0$ (no inverse); else **non-singular**. The **inverse** $A^{-1}$ satisfies $AA^{-1} = I$, where $I$ is the identity matrix.

## 2. Key rules and formulas
- **Addition/subtraction:** same order only, entry-wise. $\begin{pmatrix}1&2\\3&4\end{pmatrix}+\begin{pmatrix}5&6\\7&8\end{pmatrix} = \begin{pmatrix}6&8\\10&12\end{pmatrix}$.
- **Scalar:** $kA$ multiplies every entry.
- **Multiplication:** $(m \times n)(n \times p) = (m \times p)$. Entry $(i,j) =$ row $i$ $\cdot$ column $j$. NB: $AB \ne BA$ generally.
- **2x2 inverse:** if $A = \begin{pmatrix}a&b\\c&d\end{pmatrix}$, $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (swap diagonal, negate off-diagonal, divide by det).
- **Solving:** $AX = B \Rightarrow X = A^{-1}B$. For equations $ax+by=e$, $cx+dy=f$: $X = \begin{pmatrix}x\\y\end{pmatrix}$.
- **Determinant of singular:** if rows proportional, det $= 0$.

## 3. Worked example (WAEC method)
**Q:** Given $A = \begin{pmatrix}2&3\\1&4\end{pmatrix}$, $B = \begin{pmatrix}1&0\\2&1\end{pmatrix}$: (a) find $AB$. (b) Find $A^{-1}$.

**Solution:** (a) $AB = \begin{pmatrix}2\times1+3\times2 & 2\times0+3\times1 \\ 1\times1+4\times2 & 1\times0+4\times1\end{pmatrix}$ [M1] $= \begin{pmatrix}8&3\\9&4\end{pmatrix}$ [A1]. (b) $\det A = 2\times4-3\times1 = 5$ [M1]. $A^{-1} = \frac{1}{5}\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$ [A1]. WAEC: M1 for row-by-column expansion, M1 for determinant.

## 4. Three common JAMB distractor traps
1. **Adding different orders:** JAMB offers entry-wise "sum" of $2\times2$ and $2\times3$. Correct answer: "not possible/undefined".
2. **$AB = BA$ assumption:** options include transpose of correct product (i.e. $BA$). Order matters — compute in given order.
3. **Inverse without dividing:** option $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ (adjoint only). Must divide every entry by determinant.

## 5. Quick revision checklist
- [ ] Multiplication compatibility: inner dimensions match.
- [ ] Inverse: swap, negate, divide.
- [ ] Singular check before inverting.

## Quiz bank
### JAMB MCQ
1. Q: If $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $\det A$? A) -2 B) 10 C) 2 D) -10 | correct_index: 0 | Distractor: $1\times4+2\times3$ adds instead of subtracts.
2. Q: $A+B$ where $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$, $B=\begin{pmatrix}1&4\\2&1\end{pmatrix}$? A) $\begin{pmatrix}3&5\\2&4\end{pmatrix}$ B) $\begin{pmatrix}2&4\\0&3\end{pmatrix}$ C) $\begin{pmatrix}3&5\\2&3\end{pmatrix}$ D) $\begin{pmatrix}4&3\\5&2\end{pmatrix}$ | correct_index: 0 | Distractor: multiplies instead of adds.
3. Q: If $\det\begin{pmatrix}3&x\\2&5\end{pmatrix}=11$, $x$? A) 2 B) -2 C) 11/2 D) 1 | correct_index: 0 | Distractor: $15-2x=11 \Rightarrow$ sign error gives -2.
4. Q: Inverse of $\begin{pmatrix}4&1\\3&1\end{pmatrix}$? A) $\begin{pmatrix}1&-1\\-3&4\end{pmatrix}$ B) $\begin{pmatrix}1&1\\3&4\end{pmatrix}$ C) $\begin{pmatrix}4&-1\\-3&1\end{pmatrix}$ D) $\begin{pmatrix}-1&1\\3&-4\end{pmatrix}$ | correct_index: 0 | Distractor: adjoint without dividing by det=1... here det=1 so adjoint is answer; C forgets to swap.
5. Q: Which product is possible? $A$ is $2\times3$, $B$ is $3\times2$. A) AB is $2\times2$ B) AB is $3\times3$ C) BA impossible D) AB is $2\times3$ | correct_index: 0 | Distractor: outer vs inner dimension confusion.
6. Q: Singular matrix has determinant? A) 0 B) 1 C) -1 D) undefined | correct_index: 0 | Distractor: confuses with identity determinant.
### WAEC step checks
1. Q: Solve $2x+3y=8$, $x+2y=5$ using matrices. marking_steps: [Form AX=B with coefficient matrix, Find inverse of coefficient matrix, Multiply to get x=1,y=2] marks: 5
2. Q: Find $k$ if $\begin{pmatrix}k&2\\3&4\end{pmatrix}$ is singular. marking_steps: [Set determinant = 0, Solve 4k-6=0, State k=1.5] marks: 3
### Fill blank
- Q: Inverse of $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ has factor $1/($____$)$. Answer: $ad-bc$

```diagram
[
  {"type": "box", "x": 250, "y": 250, "label": "A = [a b; c d]"},
  {"type": "arrow", "x": 550, "y": 300, "label": "swap negate divide"},
  {"type": "box", "x": 800, "y": 350, "label": "A^-1 = adj/det"}
]
```
