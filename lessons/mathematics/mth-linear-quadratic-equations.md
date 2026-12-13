---
topic_id: mth-linear-quadratic-equations
title: Linear and Quadratic Equations
level: SS2 › Algebraic Processes
prerequisites: [expressions-change-subject, fractions-decimals]
learning_outcomes:
  - Solve linear, simultaneous (elimination/substitution) and word equations
  - Solve quadratics by factorisation, completing square and formula
  - Use sum/product of roots and discriminant for nature and formation of equations
---

# Linear and Quadratic Equations

## 1. Hook — Why It Matters (WAEC 10+ Marks + JAMB 4–5 Yearly)

Linear/simultaneous/quadratic equations carry the heaviest algebra allocation in both exams: WAEC Paper 2 always contains a quadratic (formula or factorisation, 5 marks) plus simultaneous or word equations (5 marks), and JAMB asks 4–5 yearly. The Chief Examiner's top complaints: "candidates divided through by $x$ and lost a root," "substitution into the formula carried wrong signs for $b$ and $c$," and "word problems stated no equations, so no method marks were awarded." This lesson makes each error impossible.

Nigerian uses: (a) Pure-water/bread pricing — "how many bags for ₦1,400?" is $400x = 1400$. (b) Football tables — wins/draws from points is simultaneous. (c) Farm area — "3 m longer, 40 m²" is quadratic with a rejected negative root. (d) Betting — "both teams to score" combos solve simultaneous constraints. (e) Construction — projectile/trayectories and arch shapes are parabolas with discriminants deciding feasibility.

Target: linear in 30 s, simultaneous in 90 s, any quadratic in 2 min — with both roots defended and word answers context-checked.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Linear equation | One unknown, one answer — one lock, one key | $ax+b = 0$, $a\ne0$; exactly one root $x = -b/a$ | $3x-7 = 11 \Rightarrow x = 6$ |
| 2 | Simultaneous equations | Two locks needing one shared key pair | Two equations in two unknowns; solution satisfies BOTH | $x+y = 5$, $x-y = 1 \Rightarrow (3,2)$ |
| 3 | Elimination | Make twins fight until one disappears | Match a coefficient, add/subtract to kill one variable | $2x+y = 7$, $x-y = 2$: add → $3x = 9$ |
| 4 | Substitution | Send a replacement player in | Express one variable, plug into the other | $y = 7-2x$ into second |
| 5 | Quadratic | X runs twice — the bendy equation | $ax^2+bx+c = 0$, $a\ne0$; up to 2 roots | $x^2-5x+6 = 0 \Rightarrow 2,3$ |
| 6 | Root / zero | Where the ball lands on the ground | $x$ with LHS $= 0$; $x$-intercepts of the parabola | Roots 2,3 cross twice |
| 7 | Factorisation | Unpack the bend into two straight rails | Write $ax^2+bx+c$ as product of linears | $(x-2)(x-3) = x^2-5x+6$ |
| 8 | Completing the square | Build the missing corner to make a perfect square | $x^2+bx = (x+b/2)^2-(b/2)^2$ | $x^2+6x = (x+3)^2-9$ |
| 9 | Quadratic formula | The master key cut once, opening every quadratic | $x = \frac{-b\pm\sqrt{b^2-4ac}}{2a}$ | From $ax^2+bx+c = 0$ |
| 10 | Discriminant $D$ | The pregnancy scan — tells how many babies before birth | $D = b^2-4ac$: $>0$ two real, $=0$ equal, $<0$ no real | $x^2+4x+4$: $D = 0$ |
| 11 | Sum/product of roots | Read the answers off the question | $\alpha+\beta = -b/a$; $\alpha\beta = c/a$ | $2x^2-6x+3$: sum $3$ |
| 12 | Extraneous root | Gatecrasher at the party | Satisfies derived equation, not original | From squaring both sides |

Memory anchor: "Linear = Line (1 answer); Quadratic = Quad-bend (up to 2)." "Elimination = Exterminate one; Substitution = Swap one in." "Discriminant Discriminates: positive twins, zero clones, negative ghosts."

## 3. Concept 1 — Linear Equations and Word Translation

Intuition: a balance scale — whatever you do to one pan, do to the other; the $x$ must end up alone.

Inverse-operations drill: $3x-7 = 11$: undo $-7$ (add 7): $3x = 18$; undo $\times3$ (divide): $x = 6$. Fractional: $\frac{2x}{3}+4 = 10$: subtract: $\frac{2x}{3} = 6$; multiply 3: $2x = 18$; $x = 9$. Clearing denominators first is faster: multiply ALL by LCD.

Systems that linearise: $\frac{2}{x}+\frac{3}{y} = 7$, $\frac{1}{x}-\frac{2}{y} = -1$ — substitute $u = 1/x$, $v = 1/y$: $2u+3v = 7$; $u-2v = -1$. From second: $u = 2v-1$; into first: $2(2v-1)+3v = 7 \Rightarrow 7v = 9 \Rightarrow v = 9/7$, $u = 11/7$; back: $x = 7/11$, $y = 7/9$. Verify in originals — non-linear originals punish lazy checking.

Word translation protocol — Let/Set/Solve/Check: "A pure-water seller: bags at ₦400; how many for ₦1,400?" Let $n$ = bags: $400n = 1400 \Rightarrow n = 3.5$ — interpret: 3 full bags + 10 sachets (half bag), or "budget covers 3 bags with ₦200 change." Context interprets decimals.

Nigerian examples: (1) Age: "father thrice son, sum 48": $3s+s = 48 \Rightarrow s = 12$, father 36. (2) Transport: "Ada pays ₦150 more than twice Chidi; total ₦900": $2c+150+c = 900 \Rightarrow c = 250$, Ada 650.

Memory trick: "LET it (name variables + units), SET it (write equations BEFORE solving — markers pay for these), SOLVE it, CHECK it (in the words)."

JAMB trap warning: "7 less than twice $x$" is $2x-7$, not $7-2x$ — JAMB reverses operands deliberately. And "in 5 years" shifts EVERY person: father $f+5$, son $s+5$ — shifting one is the designed distractor.

## 4. Concept 2 — Simultaneous Equations (Elimination vs Substitution)

Intuition: two equations are two witnesses — elimination silences one variable so the other confesses; substitution sends one witness's testimony into the other's hearing.

Elimination, all steps: $\begin{cases}2x+y = 7\\x-y = 2\end{cases}$. $y$-coefficients $+1,-1$ already opposite → ADD: $3x = 9 \Rightarrow x = 3$ [M1][M1]; back into $x-y = 2$: $3-y = 2 \Rightarrow y = 1$ [A1]; verify in BOTH: $2(3)+1 = 7$ ✓, $3-1 = 2$ ✓ [A1-hygiene].

When coefficients differ: $\begin{cases}3x+2y = 12\\5x-3y = 1\end{cases}$ — kill $y$: multiply first by 3 ($9x+6y = 36$), second by 2 ($10x-6y = 2$), add: $19x = 38 \Rightarrow x = 2$; $y = 3$. Choice rule: kill the variable whose LCM is smallest (here 6 for $y$ vs 15 for $x$).

Substitution demo: $y = 7-2x$ into $x-y = 2$: $x-(7-2x) = 2 \Rightarrow 3x = 9$. Use substitution when one variable is already isolated (coefficient $\pm1$); elimination when matching is cheap.

Line-meets-curve (WAEC butcher): $y = x+1$ with $x^2+y^2 = 25$: substitute: $x^2+(x+1)^2 = 25 \Rightarrow 2x^2+2x-24 = 0 \Rightarrow x^2+x-12 = 0 \Rightarrow x = 3,-4$; $y = 4,-3$. Two points: secant. Zero solutions = miss; one = tangent ($D = 0$).

Nigerian examples: (1) League: 5 unbeaten games, 11 points ($3w+d$): $w+d = 5$, $3w+d = 11$ → subtract: $2w = 6$, $w = 3$, $d = 2$. (2) Market: 2 yams + 3 cassavas ₦1,500; 1 yam + 2 cassavas ₦900 → yam ₦300, cassava ₦300? Solve: double second ($2y+4c = 1800$), subtract first: $c = 300$, $y = 300$ — verify ✓.

Memory trick: "Opposite signs ADD, same signs SUBTRACT (to kill). Isolated variable → SUBSTITUTE; matched coefficients → ELIMINATE."

JAMB trap warning: swapped pair $(1,3)$ for $(3,1)$ — JAMB always lists the swap. Verify in BOTH originals; one-equation checks pass the swap 50% of the time. And fractional systems: NEVER clear denominators across two equations at once — linearise with $u,v$ first.

## 5. Concept 3 — Quadratics: Factorise, Complete Square, Formula (Derived)

Intuition: factorising splits the middle term using the product-sum lock ($ac$ and $b$); completing the square builds a perfect square; the formula is completing-the-square finished forever.

Factorisation drill — $2x^2-7x+3$: product $ac = 6$, need two numbers multiply 6, add $-7$: $-6,-1$. Split: $2x^2-6x-x+3 = 2x(x-3)-1(x-3) = (2x-1)(x-3) = 0 \Rightarrow x = \tfrac12, 3$. Always test: $(\tfrac12)$: $2(\tfrac14)-7(\tfrac12)+3 = \tfrac12-3.5+3 = 0$ ✓.

Completing the square — derivation of everything, no skipped line. $x^2+6x-7 = 0$: $x^2+6x = (x+3)^2-9$ (add $(6/2)^2 = 9$ inside, subtract outside). So $(x+3)^2-9-7 = 0 \Rightarrow (x+3)^2 = 16 \Rightarrow x+3 = \pm4 \Rightarrow x = 1,-7$.

General derivation (the formula's birth certificate). $ax^2+bx+c = 0$, divide $a$: $x^2+\frac{b}{a}x = -\frac{c}{a}$; add $(b/2a)^2$ both sides:

$$\left(x+\frac{b}{2a}\right)^2 = \frac{b^2-4ac}{4a^2} \Rightarrow x+\frac{b}{2a} = \pm\frac{\sqrt{b^2-4ac}}{2a}$$

$$\therefore \quad x = \frac{-b\pm\sqrt{b^2-4ac}}{2a}$$

Use it: $3x^2-10x-8 = 0$: $a = 3$, $b = -10$, $c = -8$ [write them!]; $x = \frac{10\pm\sqrt{100+96}}{6} = \frac{10\pm14}{6}$: $x = 4$ or $-\tfrac23$.

Nigerian examples: (1) Farm: $x(x+3) = 40 \Rightarrow x^2+3x-40 = 0 \Rightarrow (x+8)(x-5) = 0$ — reject $-8$ m (length $> 0$). (2) Tray: $(x-2)(x-5) = 0$ for cut-out squares — both positive, keep both, then pick by material size.

Memory trick: "Split the MIDDLE with product $ac$, sum $b$." "Formula chant: minus-b, plus-minus root, b-squared minus four-a-c, over two-a." Write $a,b,c$ WITH SIGNS before substituting — 80% of formula errors are sign errors.

JAMB trap warning: NEVER divide by $x$ ($x^2 = 5x \Rightarrow x = 0$ or $5$, not just 5) — factorise: $x(x-5) = 0$. And $\sqrt{196} = 14$ only (principal root inside formula; the ± outside already covers both) — writing $\pm14$ inside double-counts.

## 6. Concept 4 — Discriminant, Sum/Product, Formation, Hidden Quadratics

Intuition: $D$ scans the parabola's fate; sum/product read answers off coefficients; formation runs the machine backwards.

Discriminant table: $D > 0$ two distinct real (cuts twice); $D = 0$ equal (kisses once); $D < 0$ no real roots (misses). "Equal roots" + equation $x^2+kx+9 = 0$: $D = k^2-36 = 0 \Rightarrow k = \pm6$ — JAMB accepts both unless $k > 0$ stated.

Sum/product derivation: if roots $\alpha,\beta$: $a(x-\alpha)(x-\beta) = ax^2-a(\alpha+\beta)x+a\alpha\beta$. Compare: $-a(\alpha+\beta) = b \Rightarrow \alpha+\beta = -b/a$; $\alpha\beta = c/a$. Formation: $x^2-(\text{sum})x+\text{product} = 0$. Roots $4,-2$: sum 2, product $-8 \Rightarrow x^2-2x-8 = 0$.

Symmetric functions without solving: $\alpha^2+\beta^2 = (\alpha+\beta)^2-2\alpha\beta$. For $2x^2-6x+3 = 0$: sum $3$, product $3/2$: $\alpha^2+\beta^2 = 9-3 = 6$. Also $\frac{1}{\alpha}+\frac{1}{\beta} = \frac{\alpha+\beta}{\alpha\beta} = \frac{3}{3/2} = 2$.

Hidden quadratics: $2^{2x}-5(2^x)+6 = 0 \Rightarrow y = 2^x$: $y = 2,3 \Rightarrow x = 1, \log_2 3$. And $x-\sqrt{x}-6 = 0 \Rightarrow y = \sqrt{x}$: $y^2-y-6 = 0 \Rightarrow y = 3$ (reject $-2$: $\sqrt{x} \ge 0$) $\Rightarrow x = 9$.

Nigerian examples: (1) "Find $k$ for equal roots" —、正 JAMB 2021-style: $x^2+kx+9 = 0 \Rightarrow k = \pm6$. (2) Business: break-even $x^2-7x+6 = 0$ with doubled targets → formation $x^2-7x+6$ scaled (see worked examples in fractions lesson pattern).

Memory trick: "Sum = minus-b-over-a (MINUS!); product = c-over-a (CALM, no minus)." Formation: "$x^2$ minus sum-$x$ plus product equals zero."

JAMB trap warning: sum/product need the equation in $ax^2+bx+c = 0$ form FIRST — for $2x^2 = 6x-3$, $b = -6$ (move all left), not $+6$. And "roots differ by…" needs $(\alpha-\beta)^2 = (\alpha+\beta)^2-4\alpha\beta$ — JAMB lists $(\alpha+\beta)^2$ alone as trap.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Solve $3x-7 = 11$. $3x = 18$ [M1] $\Rightarrow x = 6$ [A1]. Check $18-7 = 11$ ✓. Wrong path: $3x = 11-7$ (same side error). Shortcut: target $x$ alone in two moves.

**Example 2 (easy):** Factorise and solve $x^2-5x+6 = 0$. Numbers multiply 6 add $-5$: $-2,-3$ [M1]; $(x-2)(x-3) = 0$ [M1]; $x = 2,3$ [A1]. Trap: answering only $x = 2$.

**Example 3 (medium):** Solve $2x+y = 7$, $x-y = 2$. Add (kill $y$) [M1]: $3x = 9 \Rightarrow x = 3$ [M1]; $y = 1$ [A1]; verify both [A1-hygiene]. Wrong path: $(1,3)$ swap. Shortcut: coefficients $\pm1$ opposite → add instantly.

**Example 4 (medium):** Solve $3x^2-10x-8 = 0$ by formula. $a = 3,b = -10,c = -8$ [M1]; substitute $x = \frac{10\pm\sqrt{100-4(3)(-8)}}{6}$ [M1]; $D = 196$, $\sqrt{} = 14$ [M1]; $x = 4$ or $-2/3$ [A1][A1]. Wrong path: $b = 10$ sign flip → $x = \frac{-10\pm\ldots}{6}$ garbage.

**Example 5 (hard / WAEC essay):** Solve $\frac{2}{x}+\frac{3}{y} = 7$, $\frac{1}{x}-\frac{2}{y} = -1$. Set $u = 1/x$, $v = 1/y$ [M1]; $2u+3v = 7$, $u-2v = -1$ [M1]; $u = 2v-1 \Rightarrow 2(2v-1)+3v = 7 \Rightarrow 7v = 9 \Rightarrow v = 9/7$, $u = 11/7$ [M1][M1]; $x = 7/11$, $y = 7/9$ [A1][A1]. Wrong path: clearing denominators across originals → cubic mess. Lesson: linearise FIRST.

**Example 6 (hard / WAEC essay):** Roots $\alpha,\beta$ of $2x^2-6x+3 = 0$; find (a) $\alpha^2+\beta^2$ (b) equation with roots $2\alpha,2\beta$. Sum $= 3$, product $= 3/2$ [M1]; (a) $9-2(3/2) = 6$ [M1][A1]; (b) new sum $6$, product $4(3/2) = 6$: $x^2-6x+6 = 0$ [M1][A1]. Wrong path: solving the quadratic then squaring decimals — loses exactness and time.

## 8. Diagrams

```diagram
[
  {"type": "axes", "x": 300, "y": 300, "label": "y=x^2-5x+6 roots 2,3"},
  {"type": "circle", "x": 650, "y": 180, "label": "D>0: cuts twice"},
  {"type": "box", "x": 650, "y": 330, "label": "D=0: kisses once"},
  {"type": "box", "x": 650, "y": 450, "label": "D<0: misses axis"},
  {"type": "coordinate_grid", "x": 250, "y": 520, "label": "lines 2x+y=7, x-y=2 cross (3,1)"},
  {"type": "arrow", "x": 600, "y": 520, "label": "verify in BOTH"},
  {"type": "box", "x": 820, "y": 520, "label": "(3,1) satisfies both"}
]
```

*Caption — Discriminant gallery (top) and simultaneous intersection (bottom). Parabola positions map to $D$ sign; the grid shows one crossing point satisfying both equations — the swap $(1,3)$ lies on neither line.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "3x^2-10x-8=0"},
  {"type": "arrow", "x": 300, "y": 300, "label": "a=3 b=-10 c=-8"},
  {"type": "box", "x": 520, "y": 300, "label": "(10+-14)/6"},
  {"type": "arrow", "x": 700, "y": 300, "label": "two branches"},
  {"type": "box", "x": 880, "y": 300, "label": "4 and -2/3"}
]
```

*Caption — Formula assembly line: state $a,b,c$ with signs, substitute once, simplify $D$, branch ±. Students must never skip the $a,b,c$ line — it is M1.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "hidden: 2^2x-5(2^x)+6"},
  {"type": "arrow", "x": 340, "y": 300, "label": "y=2^x"},
  {"type": "box", "x": 560, "y": 300, "label": "y^2-5y+6=0 -> 2,3"},
  {"type": "arrow", "x": 740, "y": 300, "label": "back-substitute"},
  {"type": "box", "x": 890, "y": 300, "label": "x=1, log2(3)"}
]
```

*Caption — Disguised-quadratic protocol: substitute, solve plain quadratic, return to original variable. What to label for full marks: the substitution line ($y = \ldots$), the factored line, and EACH back-substitution — markers split A-marks across them.*

What to label for full marks: $a,b,c$ line, $D$ value with nature verdict, substitution line, verification ticks in both originals.

## 9. Solved Demo Exam Room

**WAEC essay (timed 7 minutes):** *"Solve $3x^2-10x-8 = 0$ using the quadratic formula."* Minute 0–1: write $a = 3$, $b = -10$, $c = -8$ [M1]. Minute 1–3: substitute $x = \frac{10\pm\sqrt{100+96}}{6}$ [M1]. Minute 3–5: $D = 196 = 14^2$: $x = 24/6, -4/6$ [M1]. Minute 5–6: $x = 4$ or $-\tfrac23$ [A1][A1]. Minute 6–7: check $3(16)-40-8 = 0$ ✓. Wrong-path autopsy: illegal root-split $\sqrt{100+96} = 10+4\sqrt6$; dropping the $-8$ sign; dividing by 3 first then misreading $a$. Speed shortcut: test factorisation 20 s first ($3x^2-10x-8$: $ac = -24$, numbers $-12,+2$: $3x^2-12x+2x-8 = 3x(x-4)+2(x-4) = (3x+2)(x-4)$ — factorisation was available!).

**JAMB MCQ 1:** *"If $x^2 = 9$, $x =$ ? A) 3 B) ±3 C) 9 D) ±9."* Kill logic: A forgets the negative (most repeated JAMB trap ever); C/D confuse squaring with rooting. Live: $x = \pm\sqrt9 = \pm3$ → B.

**JAMB MCQ 2:** *"Equation with roots $4,-2$: A) $x^2-2x-8$ B) $x^2+2x-8$ C) $x^2-2x+8$ D) $x^2+2x+8$."* Kill logic: product must be $-8$ — eliminate D (product $+8$). Live: sum $2 \Rightarrow -2x$; product $-8$ → A. C has wrong product sign.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $3x-7 = 11$: A) 6 B) 4 C) 5 D) 8 — **Answer A.** $3x = 18$. C adds 7 wrongly ($3x = 4$? no: $11+7$).
2. $2x+y = 7$, $x-y = 2$: A) $(3,1)$ B) $(1,3)$ C) $(3,4)$ D) $(4,-1)$ — **Answer A.** Add: $3x = 9$. B is the swap — verify both.
3. $x^2-5x+6 = 0$: A) 2,3 B) −2,−3 C) 1,6 D) −1,−6 — **Answer A.** $(x-2)(x-3)$.
4. Roots $4,-2$: A) $x^2-2x-8$ B) $x^2+2x-8$ C) $x^2-2x+8$ D) $x^2+2x+8$ — **Answer A.** Sum 2, product −8.
5. Nature of $x^2+4x+4$: A) equal real B) distinct C) non-real D) linear — **Answer A.** $D = 0$.
6. $x^2 = 9$: A) ±3 B) 3 C) 9 D) ±9 — **Answer A.** Two roots.
7. $x^2 = 5x$: A) 0,5 B) 5 C) 0 D) ±5 — **Answer A.** $x(x-5) = 0$; never divide by $x$.
8. $D$ of $2x^2-3x+1$: A) 1 B) 17 C) −1 D) 5 — **Answer A.** $9-8 = 1$.
9. If $\alpha+\beta = 3$, $\alpha\beta = 3/2$: $\alpha^2+\beta^2$? A) 6 B) 9 C) 12 D) 3 — **Answer A.** $9-3 = 6$.
10. $k$ for equal roots $x^2+kx+9$: A) ±6 B) 6 C) −6 D) 36 — **Answer A.** $k^2 = 36$. B/C half-answers.

WAEC structured:

11. Solve $3x^2-10x-8 = 0$ by formula. [5] — M1 $a,b,c$ stated; M1 substitution; M1 $D = 196$; A1 $x = 4$; A1 $x = -2/3$.
12. Solve $\frac{2}{x}+\frac{3}{y} = 7$, $\frac{1}{x}-\frac{2}{y} = -1$. [6] — M1 $u,v$; M1 linear pair; M1 solve $u,v$; M1 back-substitute; A1 $x = 7/11$; A1 $y = 7/9$.
13. Roots $\alpha,\beta$ of $2x^2-6x+3 = 0$: find $\alpha^2+\beta^2$ and equation with roots $2\alpha,2\beta$. [5] — M1 sum/product; M1 identity; A1 6; M1 new sum/product; A1 $x^2-6x+6 = 0$.
14. Solve $y = x+1$, $x^2+y^2 = 25$. [5] — M1 substitution; M1 $2x^2+2x-24 = 0$; M1 factorise; A1 $x = 3,-4$; A1 $y = 4,-3$.
15. Farm $x$ by $(x+3)$ m, area 40 m². Find $x$. [4] — M1 equation $x^2+3x-40 = 0$; M1 factorise; A1 $x = 5,-8$; A1 reject $-8$, $x = 5$ m.

Fill in the blank:

16. $\alpha+\beta = -b/$____. — **Answer: $a$**.
17. $x(x-5) = 0 \Rightarrow x = $ ____. — **Answer: $0$ or $5$**.
18. Tangent line meets curve in ____ point(s) ($D = 0$). — **Answer: one (repeated)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Divide by $x$ ($x^2 = 5x \to 5$) | Factorise: $x = 0,5$ | $x(x-5) = 0$ |
| 2 | Wrong $b$ sign in formula | Write $a,b,c$ with signs | $b = -10$, so $-b = +10$ |
| 3 | Accept $(1,3)$ for $(3,1)$ | Verify in BOTH originals | Swap fails one equation |
| 4 | Solve without stating equations | B1 for equations first | No equations = no method marks |
| 5 | Keep negative lengths | Context rejects | Farm $x = 5$ only |
| 6 | One root for $x^2 = 9$ | Always ± | $x = \pm3$ |
| 7 | $\sqrt{a+b} = \sqrt a+\sqrt b$ in $D$ | Simplify $D$ first, then root | $\sqrt{196} = 14$ whole |
| 8 | Sum $= +b/a$ | Sum $= -b/a$ (MINUS) | Check with $(x-2)(x-3)$ |
| 9 | Read sum/product before $=0$ form | Move all left first | $2x^2-6x+3 = 0$ |

Revision checklist: [ ] Factorisation attempted first (20 s) [ ] $a,b,c$ with signs [ ] $D$ computed + nature stated [ ] Both originals verified [ ] Both roots listed [ ] Context (positive?) checked [ ] Word: equations stated for B1.

Formula sheet box: $x = \frac{-b\pm\sqrt{b^2-4ac}}{2a}$ · $D = b^2-4ac$ ($>0$: 2 real; $=0$: equal; $<0$: none) · $\alpha+\beta = -b/a$, $\alpha\beta = c/a$ · formation $x^2-(\text{sum})x+\text{product} = 0$ · $(\alpha-\beta)^2 = (\alpha+\beta)^2-4\alpha\beta$ · line+curve: substitute → 0/1/2 solutions.

Next-topic bridge: → `mth-inequalities-functions-graphs.md` — replace $=$ with $<,>$ and the parabola becomes a shaded region; roots become boundary points and $D$ decides whether the region exists.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $3x-7 = 11$? — **$x = 6$.**
2. $2x+y = 7$, $x-y = 2$? — **$(3,1)$.**
3. $x^2-5x+6 = 0$? — **$2, 3$.**
4. $x^2 = 9$? — **$\pm3$.**
5. $x^2 = 5x$? — **$0, 5$ (never divide by $x$).**
6. $D$ of $x^2+4x+4$? — **$0$ (equal).**
7. $D$ of $2x^2-3x+1$? — **$1$.**
8. Roots $4,-2$ → equation? — **$x^2-2x-8 = 0$.**
9. Sum/product of $2x^2-6x+3$? — **$3$, $3/2$.**
10. $\alpha^2+\beta^2$ (above)? — **$9-3 = 6$.**
11. $k$ for equal roots $x^2+kx+9$? — **$\pm6$.**
12. $3x^2-10x-8 = 0$? — **$4, -2/3$.**
13. $3x+2y = 12$, $5x-3y = 1$? — **$(2,3)$.**
14. $\alpha+\beta = -b/$? — **$a$.**
15. Formation with sum 7, product 6? — **$x^2-7x+6 = 0$.**
16. $1/\alpha+1/\beta$ given sum $s$, product $p$? — **$s/p$.**
17. $(\alpha-\beta)^2$ from $s,p$? — **$s^2-4p$.**
18. $3w+d = 11$, $w+d = 5$? — **$w = 3$, $d = 2$.**
19. $y = 2x+3$ meets $y = x^2$ where? — **$x^2-2x-3 = 0 \Rightarrow x = 3,-1$; points $(3,9),(-1,1)$.**
20. Tangent condition line+curve? — **$D = 0$.**
21. $x(x+3) = 40$? — **$x = 5$ (reject $-8$).**
22. $2^{2x}-5(2^x)+6 = 0$? — **$x = 1, \log_2 3$.**
23. Line $y = x+1$ with $x^2+y^2 = 25$? — **$(3,4),(-4,-3)$.**
24. $7/11$: verify $\frac{2}{x}+\frac{3}{y} = 7$? — **$x = 7/11$, $y = 7/9$: $22/7+27/7 = 49/7 = 7$ ✓.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Word: "consecutive integers product 56" — $n(n+1) = 56 \Rightarrow n = 7$.
2. Word: digit problems ("tens digit twice units, reversed differs by 27").
3. Partly-linear systems (one linear, one reciprocal — linearise with $u,v$).
4. Parameterised quadratics ("find $m$ for roots ratio 2:1" — use sum AND product).
5. "Roots differ by 3" — $(\alpha-\beta)^2 = 9 = s^2-4p$.
6. Fractional quadratic equations (multiply by LCD first).
7. Modulus-flavoured ($|x-2| = 3 \Rightarrow x = 5,-1$) as extension.
8. Completing square to vertex form ($x^2+6x+5 = (x+3)^2-4$).
9. Simultaneous three unknowns (eliminate pairwise).
10. "One root is double the other" — $3\alpha = s$, $2\alpha^2 = p$.
11. Reciprocal-root equations ($1/\alpha,1/\beta$: $px^2-sx+1 = 0$ scaled).
12. Graphical check: intersection of $y = x^2$ and $y = 2x+3$ confirms $(3,9),(-1,1)$.

## 14. Appendix C — Speed Sheet + Cross Links

- Back-substitute OPTIONS into quadratics (20-second JAMB kill).
- Try factorisation first (20 s cap), formula as fallback.
- $a,b,c$ with SIGNS before touching the formula.
- Verify in BOTH originals (simultaneous); context-check (lengths $>0$).
- Symmetric functions: $s = -b/a$, $p = c/a$ — never solve unless asked.
- Cross links: quadratics → inequalities (sign charts); $D$ → tangents (coordinate geometry); formation → polynomial roots (further maths); word equations → ratio/proportion setups.

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Solve $y = x+1$, $x^2+y^2 = 25$ (line meets circle). Substitute: $x^2+(x+1)^2 = 25$ [M1]. $2x^2+2x-24 = 0 \Rightarrow x^2+x-12 = 0$ [M1]. $x = 3,-4$; $y = 4,-3$ [A1][A1]. Check both in circle ✓ [hygiene]. Lesson: substitution turns geometry into quadratics.
2. Digit problem: tens digit twice units; reversed differs by 27. Number $10(2u)+u = 21u$ [M1]. $21u-(10u+2u) = 27 \Rightarrow 9u = 27 \Rightarrow u = 3$ [M1][A1]. Number $63$; check $63-36 = 27$ ✓ [A1]. Lesson: place value is $10t+u$, not $tu$.
3. "One root is double the other" for $x^2-9x+k = 0$: find $k$. Sum: $3\alpha = 9 \Rightarrow \alpha = 3$ [M1]. Roots $3,6$; product $k = 18$ [M1][A1]. Verify $9+18$? $3+6 = 9$ ✓ [A1]. Lesson: sum gives the roots, product gives $k$.
4. Consecutive integers product $240$: $n(n+1) = 240 \Rightarrow n^2+n-240 = 0$ [M1]. $(n+16)(n-15) = 0$: $n = 15$ (positive) [M1][A1]. Pair $15,16$; check $240$ ✓ [A1]. Lesson: context rejects negatives for counts.
5. Solve $\frac{x}{2}+\frac{x+1}{3} = 5$ and verify. LCD $6$: $3x+2x+2 = 30$ [M1]. $5x = 28 \Rightarrow x = 28/5 = 5.6$ [A1]. Check: $2.8+2.2 = 5$ ✓ [A1]. Lesson: clear denominators FIRST, verify in original.

## 16. Exam-Day One-Page Recall

- Factorise first (20 s); formula fallback with signed $a,b,c$.
- Simultaneous: match→add/subtract; verify in BOTH; watch the swap.
- $D$ nature verdict; sum $-b/a$, product $c/a$; formation $x^2-sx+p$.
- Never divide by $x$; line+curve: substitute → $0/1/2$ solutions.
- Word: B1 equations first; context kills impossible roots.

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) linear/word equation (3) + (b) simultaneous (5) + (c) quadratic method-stated (5) + (d) sum/product or formation (3–4).
- JAMB pattern: factorisation MCQ + back-substitute MCQ + sum/product MCQ + $x^2 = k$ (±) MCQ.
- Marks hide in: equation statements/B1 (1–2), $u,v$ substitution line (1), $a,b,c$ signs (1), $D$ simplification (1), verification ticks (1).
- Time split (14 marks): linear 2 min, simultaneous 4, quadratic 5, symmetric 3.
- If stuck on quadratic: formula after 20 s of failed factorising — never burn 5 minutes hunting factors.
- Final 10: (1) equations stated? (2) $a,b,c$ signed? (3) $D$ computed? (4) both roots? (5) both originals verified? (6) sum $-b/a$? (7) formation $x^2-sx+p$? (8) no division by $x$? (9) context checked? (10) word answer in words?
