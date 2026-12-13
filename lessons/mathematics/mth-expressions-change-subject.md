---
topic_id: mth-expressions-change-subject
title: Algebraic Expressions and Change of Subject
level: SS1 › Algebraic Processes
prerequisites: [fractions-decimals, bodmas, indices]
learning_outcomes:
  - Expand brackets, factorise (common factor, grouping, quadratics, difference of squares)
  - Simplify algebraic fractions and apply laws of indices in algebra
  - Change the subject of linear, quadratic-root, fractional and radical formulas
---

# Algebraic Expressions and Change of Subject

## 1. Hook — Why It Matters (WAEC Q1–Q3 Bank + JAMB 3–5 Yearly)

Factorisation and change-of-subject are the two most examined SS1 algebra skills: WAEC sets at least one of each every diet (Paper 1 objectives + Paper 2 essay parts), and JAMB asks 3–5 yearly. Examiner refrain: "candidates expanded instead of factorising" and "failed to take square roots of both sides when the subject appeared squared." Both are fatal and both are fixed here.

Nigerian uses: (a) POS business — profit $P = S - C - 0.5\%S$; making $S$ the subject tells you the sales target for a desired profit. (b) Tailoring — cloth area $L\times W$ minus waste; factorising $2\pi r(h+r)$ prices "material + sewing" as one unit rate. (c) Fuel — $v = u + at$ rearranged to $t = (v-u)/a$ answers "how long to reach 80 km/h." (d) Betting — "odds-on" stake formulas are fractional subjects.

Target: factorise any SS1-level expression on sight, and change any subject (including roots and fractions) with inverse operations in exact reverse order.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Expand | Open a folded ankara — everything inside shows | Multiply brackets out: $a(b+c) = ab+ac$ | $(x+2)(x+3) = x^2+5x+6$ |
| 2 | Factorise | Fold the ankara back — find the common wrapper | Write as product of factors: reverse of expansion | $6x+9 = 3(2x+3)$ |
| 3 | Common factor | What both siblings collected from Grandma | Highest expression dividing all terms | $4x^2+6x = 2x(2x+3)$ |
| 4 | Grouping | Team up in pairs, then teams team up | Pair terms, factor each pair, extract common bracket | $ax+ay+bx+by = (a+b)(x+y)$ |
| 5 | Difference of two squares | Big square minus small square = frame shape | $a^2-b^2 = (a-b)(a+b)$ | $9x^2-16 = (3x-4)(3x+4)$ |
| 6 | Perfect square trinomial | A square hiding as three terms | $a^2\pm2ab+b^2 = (a\pm b)^2$ | $x^2+6x+9 = (x+3)^2$ |
| 7 | Algebraic fraction | Normal fraction wearing letters | Quotient of expressions; simplify by cancelling common FACTORS (never terms) | $\frac{2x^2}{4x} = \frac{x}{2}$ |
| 8 | Subject of formula | The VIP the whole equation serves | Variable isolated alone on one side | In $v = u+at$, $v$ is the subject |
| 9 | Inverse operation | Undo button: + undoes −, × undoes ÷, square undoes root | Operation reversing another; apply in reverse order to isolate | To undo $+3$ then $\times2$: $-3$… no — $\div2$ first, then $-3$ |
| 10 | Cross-multiply | Swing both denominators across the artisan bridge | If $\frac{a}{b} = \frac{c}{d}$ then $ad = bc$ ($b,d \ne 0$) | $\frac{x}{2} = \frac{6}{3} \Rightarrow 3x = 12$ |
| 11 | Extraneous root | A gatecrasher solution from squaring | Satisfies squared equation but not original (sign/domain violation) | $\sqrt{x} = -2$ has none |
| 12 | Rationalise | Chase the root out of the basement (denominator) | Multiply by conjugate to clear surds below the line | $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$ |

Memory anchor: "Factorising is Folding; expanding is Exploding." "Subject = Solo on one side." "Cancel FACTORS, never chop TERMS."

## 3. Concept 1 — Expanding and Factorising (FOIL, Common Factor, Grouping)

Intuition: expansion distributes like sharing meat at a naming ceremony — every outside item reaches every inside item.

FOIL derivation (First, Outer, Inner, Last):

$$(x+2)(x+3) = x\cdot x + x\cdot3 + 2\cdot x + 2\cdot3 = x^2+3x+2x+6 = x^2+5x+6$$

Common factor with indices:

$$4x^3+6x^2 = 2x^2(2x+3) \quad \text{because } 2x^2\cdot2x = 4x^3,\ 2x^2\cdot3 = 6x^2$$

Verify by re-expanding — compulsory 5-second check.

Grouping, all steps:

$$ax+ay+bx+by = a(x+y)+b(x+y) = (x+y)(a+b)$$

Why it works: $(x+y)$ is a common factor of the two pairs — factoring twice.

Difference of two squares proof:

$$(a-b)(a+b) = a^2+ab-ab-b^2 = a^2-b^2 \;\checkmark$$

So $49x^2-25y^2 = (7x-5y)(7x+5y)$. And $x^2+6x+9$: $a = x$, $b = 3$, $2ab = 6x$ ✓ → $(x+3)^2$.

Nigerian examples: (1) Market: 3 customers each buy $(2x+3)$ wraps at ₦$x$… total $3x(2x+3) = 6x^2+9x$ naira. (2) Farm: plot $(x+5)$ by $(x-2)$ metres: area $= x^2+3x-10$ m² — expansion prices fencing per square metre.

Memory trick: "FOIL is a handshake: every term outside shakes every term inside." For quadratics $x^2+bx+c$: "find two numbers that MULTIPLY to $c$ and ADD to $b$" (e.g. $x^2+5x+6$: 2 and 3).

JAMB trap warning: factorising $x^2-9$ as $(x-3)^2$ (perfect-square confusion) — $(x-3)^2 = x^2-6x+9 \ne x^2-9$. Difference of squares has NO middle term; perfect squares DO. And cancelling terms: $\frac{x+2}{2} \ne x$ — only factors cancel.

## 4. Concept 2 — Algebraic Fractions and Index Laws in Algebra

Intuition: letters obey the same fraction police as numbers — same LCD, same invert-multiply, plus the index laws for powers.

Simplify, showing factor-first:

$$\frac{x^2-9}{x+3} = \frac{(x-3)(x+3)}{x+3} = x-3 \quad (x \ne -3)$$

WRONG version exposed: $\frac{x+2}{2} \to x$: 2 is not a factor of the top — illegal chop. Correct: $\frac{2x+4}{2} = \frac{2(x+2)}{2} = x+2$.

Addition with LCD:

$$\frac{2}{x}+\frac{3}{x+1} = \frac{2(x+1)+3x}{x(x+1)} = \frac{5x+2}{x(x+1)}$$

Index laws applied: $\frac{4x^3y}{6xy^2} = \frac{4}{6}\cdot x^{3-1}\cdot y^{1-2} = \frac{2x}{3y}$.

Full index-law set used here: $a^m\cdot a^n = a^{m+n}$; $\frac{a^m}{a^n} = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0 = 1$; $a^{-n} = 1/a^n$.

Nigerian examples: (1) Data sharing: $\frac{x^2-4}{x-2}$ GB per person for $(x-2)$ people simplifies to $(x+2)$ GB each — factor first. (2) Painting: $\frac{2\pi rh+2\pi r^2}{2\pi r} = h+r$ — the $2\pi r$ wrapper cancels, leaving height plus radius.

Memory trick: "Factor FIRST, cancel SECOND, add with LCD always." Write the factored form on a separate line before any cancellation — markers award M1 for factored form even if cancellation slips.

JAMB trap warning: $\frac{x^2+5x+6}{x+2} = x+3$ requires factoring the top as $(x+2)(x+3)$; JAMB's distractor $x+5+6 = x+11$ (term-chopping) catches 30% yearly. Also domain traps: "simplify" with $x = -3$ excluded — JAMB asks "for which $x$ is it undefined?" → denominator $= 0$ value.

## 5. Concept 3 — Change of Subject (Linear, Fractional, Root, Radical)

Intuition: unwrap a parcel in REVERSE order of wrapping — last operation applied is the first undone. If $y = 2x+3$ was built by "$\times2$ then $+3$" reversed… actually built "$x \xrightarrow{\times2} 2x \xrightarrow{+3}$", unwrap "$y \xrightarrow{-3} \xrightarrow{\div2} x$":

$$y = 2x+3 \Rightarrow y-3 = 2x \Rightarrow x = \frac{y-3}{2}$$

Fractional subject — clear fractions FIRST:

$$v = \frac{u+2s/t}{1} \ldots \text{take } s = ut+\tfrac12at^2 \Rightarrow \text{make } a \text{ subject:}$$

$$s-ut = \tfrac12at^2 \Rightarrow 2(s-ut) = at^2 \Rightarrow a = \frac{2(s-ut)}{t^2}$$

Root/power subject — isolate the power, then root BOTH sides:

$$T = 2\pi\sqrt{\frac{l}{g}} \Rightarrow \frac{T}{2\pi} = \sqrt{\frac{l}{g}} \Rightarrow \frac{T^2}{4\pi^2} = \frac{l}{g} \Rightarrow l = \frac{gT^2}{4\pi^2}$$

Steps annotated: divide by $2\pi$ [M1], square both sides [M1], multiply by $g$ [A1].

Reciprocal-type (resistors/lenses):

$$\frac{1}{f} = \frac{1}{u}+\frac{1}{v} \Rightarrow \frac{1}{f} = \frac{v+u}{uv} \Rightarrow f = \frac{uv}{u+v}$$

Nigerian examples: (1) POS: monthly profit $P = 0.005S - 20000$ (commission minus rent); target $P = 60000$: $0.005S = 80000 \Rightarrow S = $ ₦16,000,000 sales needed. (2) Danfo speed: $v^2 = u^2+2as$ with $u = 0$: $s = v^2/2a$ — braking distance is speed-squared over twice deceleration.

Memory trick: "LOPSided rule — Last On, First Off: the last operation wrapping the subject is the first you undo." List operations outside→in, undo inside→out.

JAMB trap warning: when the subject appears twice (e.g. $y = \frac{x}{x+1}$ make $x$ subject): $y(x+1) = x \Rightarrow yx+y = x \Rightarrow y = x-yx = x(1-y) \Rightarrow x = \frac{y}{1-y}$ — JAMB's trap option $x = y(x+1)$ stops halfway. Collect subject terms on ONE side, factorise it out, then divide.

## 6. Concept 4 — Substitution, Word Translation and Checking

Intuition: a formula is a machine — substitution feeds it; evaluation runs it; checking runs it backwards.

Evaluate $s = ut+\tfrac12at^2$ with $u = 5$, $t = 4$, $a = 3$: $s = 20+\tfrac12(3)(16) = 20+24 = 44$. Show substitution line first (M1 in WAEC even if arithmetic fails).

Word translation drill: "Twice a number decreased by 7 equals 15" → $2x-7 = 15 \Rightarrow x = 11$. "Father is thrice son's age; sum is 48" → $3s+s = 48 \Rightarrow s = 12$, father 36.

Checking protocol: substitute answer into the ORIGINAL (not your rearranged version): if $x = \frac{y}{1-y}$ with $y = \tfrac12$, then $x = 1$; check: $\frac{1}{1+1} = \tfrac12$ ✓.

Nigerian examples: (1) Tailor: "length is 5 cm more than twice width; perimeter 46": $2(2w+5+w) = 46 \Rightarrow 3w+5 = 23 \Rightarrow w = 6$, $l = 17$. (2) Airtime vendor: "profit is 8% of sales minus ₦500 debt; profit ₦1,900" → $0.08S = 2400 \Rightarrow S = $ ₦30,000.

Memory trick: "Let it, Set it, Solve it, Check it" — define variables, set the equation, solve, check in the original words.

JAMB trap warning: JAMB word problems hide "less than" reversals: "7 less than twice $x$" is $2x-7$, not $7-2x$. And age problems with "in 5 years' time" shift BOTH people — forgetting one is the designed distractor.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Factorise $4x^3+6x^2$. HCF $= 2x^2$ [M1]; $= 2x^2(2x+3)$ [A1]. Check: expand → $4x^3+6x^2$ ✓. Wrong path: $2x(2x^2+3x)$ — incomplete (misses $x$ factor). Shortcut: take the SMALLEST power of each common letter.

**Example 2 (easy):** Make $x$ subject of $y = 2x+3$. Subtract 3: $y-3 = 2x$ [M1]; divide 2: $x = \frac{y-3}{2}$ [A1]. Wrong path: $x = \frac{y}{2}-3$ (wrong order — divided before subtracting).

**Example 3 (medium):** Factorise $x^2+5x+6$ and $9x^2-16$. Numbers: multiply 6, add 5 → 2,3 [M1]; $= (x+2)(x+3)$ [A1]. Difference: $(3x-4)(3x+4)$ [M1][A1]. Wrong path: $(x+6)(x-1)$ (adds to 5? $6-1 = 5$ ✓ but multiplies to $-6$ ✗ — check BOTH conditions).

**Example 4 (medium):** Simplify $\frac{x^2-9}{x+3}$. Factor top: $(x-3)(x+3)$ [M1]; cancel: $= x-3$ ($x \ne -3$) [A1]. Wrong path: $\frac{x^2}{x}+\frac{-9}{3} = x-3$ by luck — right answer, zero method marks, and fails on any other question. Always factor.

**Example 5 (hard / WAEC essay):** Make $l$ subject of $T = 2\pi\sqrt{l/g}$. Divide: $T/2\pi = \sqrt{l/g}$ [M1]; square: $T^2/4\pi^2 = l/g$ [M1]; multiply: $l = gT^2/4\pi^2$ [A1]. Check dimensions: $g(m/s^2)\times T^2(s^2) = m$ ✓ — length units confirm. Wrong path: squaring before isolating the root (squares the $2\pi$ wrongly) or dropping $\pm$ discussion (here $l > 0$ so fine).

**Example 6 (hard / WAEC essay):** Make $x$ subject of $y = \frac{x}{x+1}$. Multiply: $y(x+1) = x$ [M1]; expand: $yx+y = x$ [M1]; collect: $y = x-yx = x(1-y)$ [M1]; divide: $x = \frac{y}{1-y}$ [A1]. Verify $y = \tfrac12 \Rightarrow x = 1$: $\frac{1}{2} = \tfrac12$ ✓. Wrong path: stopping at $yx+y = x$ and "dividing by $y$" — the subject must appear ONCE before dividing.

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 180, "label": "(x+2)(x+3)"},
  {"type": "arrow", "x": 300, "y": 180, "label": "FOIL handshake"},
  {"type": "box", "x": 500, "y": 180, "label": "x^2+3x+2x+6"},
  {"type": "arrow", "x": 720, "y": 180, "label": "collect"},
  {"type": "box", "x": 880, "y": 180, "label": "x^2+5x+6"},
  {"type": "box", "x": 250, "y": 430, "label": "4x^3+6x^2 -> 2x^2(2x+3)"},
  {"type": "arrow", "x": 570, "y": 430, "label": "re-expand check"},
  {"type": "box", "x": 800, "y": 430, "label": "4x^3+6x^2 OK"}
]
```

*Caption — Expansion (top) and factorisation-check (bottom). Every factorisation must be re-expanded in the margin; the check line earns no direct mark but rescues the accuracy marks.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "y = x/(x+1)"},
  {"type": "arrow", "x": 330, "y": 300, "label": "x both sides: x1 clear"},
  {"type": "box", "x": 540, "y": 300, "label": "yx+y = x"},
  {"type": "arrow", "x": 700, "y": 300, "label": "collect+factor"},
  {"type": "box", "x": 870, "y": 300, "label": "x = y/(1-y)"}
]
```

*Caption — Twice-appearing subject protocol: clear fractions, collect subject terms one side, factorise the subject out, divide once. Students must show the factorisation line or lose M1.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "T = 2pi sqrt(l/g)"},
  {"type": "arrow", "x": 300, "y": 300, "label": "isolate root"},
  {"type": "box", "x": 490, "y": 300, "label": "T/2pi = sqrt(l/g)"},
  {"type": "arrow", "x": 680, "y": 300, "label": "square both"},
  {"type": "box", "x": 870, "y": 300, "label": "l = gT^2/4pi^2"}
]
```

*Caption — Radical-subject pipeline: isolate the root completely BEFORE squaring. What to label for full marks: the isolation line, the squaring line applied to both sides, and the final multiplication — plus a units/dimension check.*

What to label for full marks: factored-form line, cancellation strokes only on factors, subject-collection line, and the substitution-check line.

## 9. Solved Demo Exam Room

**WAEC essay (timed 6 minutes):** *"Make $t$ the subject of $s = ut+\tfrac12at^2$… (standard) / Hence evaluate…"* Full: $s-ut = \tfrac12at^2$ [M1]; $2(s-ut) = at^2$ [M1]; $t^2 = \frac{2(s-ut)}{a}$ [M1]; $t = \pm\sqrt{\frac{2(s-ut)}{a}}$, positive root for time [A1]. Minute plan: 0–1 clear $ut$; 1–3 clear the half; 3–5 root with ±; 5–6 reject negative (time $> 0$) and check units. Wrong-path autopsy: dividing by $t$ early ("$s/t = u+\tfrac12at$") strands $t$ in two places — never divide by the subject until it appears once.

**JAMB MCQ 1:** *"Factorise $6x^2-7x-3$: A) $(3x+1)(2x-3)$ B) $(6x+1)(x-3)$ C) $(3x-1)(2x+3)$ D) $(2x-1)(3x+3)$."* Kill logic: D has common factor in second bracket — never fully factorised, eliminate. Expand A mentally: $6x^2-9x+2x-3 = 6x^2-7x-3$ ✓ → A. B gives $-18x+x = -17x$ ✗. C gives $+9x-2x = +7x$ ✗ (sign flip trap).

**JAMB MCQ 2:** *"If $y = \frac{2x-1}{x+3}$, $x$ equals A) $\frac{3y+1}{2-y}$ B) $\frac{y+1}{2}$ C) $\frac{3y-1}{2}$ D) $\frac{1-3y}{2}$."* Kill logic: B ignores denominator — eliminate. Live: $y(x+3) = 2x-1 \Rightarrow yx+3y = 2x-1 \Rightarrow 3y+1 = 2x-yx = x(2-y) \Rightarrow x = \frac{3y+1}{2-y}$ → A. C/D are sign scrambles of the numerator.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. Expand $(x+2)(x+3)$: A) $x^2+5x+6$ B) $x^2+6x+5$ C) $x^2+5$ D) $2x+5$ — **Answer A.** FOIL: $3x+2x = 5x$; constant $6$.
2. Factorise $4x^3+6x^2$: A) $2x(2x^2+3x)$ B) $2x^2(2x+3)$ C) $2(2x^3+3x^2)$ D) $x^2(4x+6)$ — **Answer B.** Highest common factor $2x^2$; A/D incomplete.
3. $9x^2-16$: A) $(3x-4)^2$ B) $(3x-4)(3x+4)$ C) $(9x-4)(x+4)$ D) $(3x+4)^2$ — **Answer B.** No middle term → difference of squares, not a square.
4. $x^2+5x+6$: A) $(x+2)(x+3)$ B) $(x+6)(x-1)$ C) $(x+1)(x+6)$ D) $(x-2)(x-3)$ — **Answer A.** $2\times3 = 6$, $2+3 = 5$. B multiplies to $-6$.
5. $\frac{x^2-9}{x+3}$ ($x\ne-3$): A) $x-3$ B) $x+3$ C) $x-9$ D) $x^2-3$ — **Answer A.** Factor then cancel.
6. Subject of $y = 2x+3$ for $x$: A) $(y-3)/2$ B) $y/2-3$ C) $(y+3)/2$ D) $2y-3$ — **Answer A.** Subtract first, then divide.
7. $6x^2-7x-3$: A) $(3x+1)(2x-3)$ B) $(6x+1)(x-3)$ C) $(3x-1)(2x+3)$ D) $(2x-1)(3x+3)$ — **Answer A.** Middle $-9x+2x = -7x$ ✓.
8. $\frac{2x+4}{2}$: A) $x+4$ B) $x+2$ C) $2x+2$ D) $x$ — **Answer B.** Factor 2 first. A chops the term.
9. $ax+ay+bx+by$: A) $(a+b)(x+y)$ B) $(a+x)(b+y)$ C) $ab(x+y)$ D) $(a-b)(x-y)$ — **Answer A.** Group pairs.
10. $x = $ subject of $y = x/(x+1)$: A) $y/(1-y)$ B) $y(x+1)$ C) $y/(1+y)$ D) $(y+1)/y$ — **Answer A.** Collect, factor, divide.

WAEC structured:

11. Factorise fully (a) $3x^2-12$ (b) $x^2+7x+10$. [4] — M1 common factor 3 → $3(x^2-4)$; A1 $3(x-2)(x+2)$; M1 numbers 5,2; A1 $(x+5)(x+2)$.
12. Simplify $\frac{2}{x}+\frac{3}{x+1}$. [4] — M1 LCD $x(x+1)$; M1 numerators $2(x+1)+3x$; M1 $5x+2$; A1 $\frac{5x+2}{x(x+1)}$.
13. Make $l$ subject of $T = 2\pi\sqrt{l/g}$. [4] — M1 isolate root; M1 square both sides; M1 multiply by $g$; A1 $l = gT^2/4\pi^2$.
14. Make $x$ subject of $y = \frac{2x-1}{x+3}$. [5] — M1 clear denominator; M1 expand; M1 collect $x$ terms; M1 factorise $x$; A1 $x = \frac{3y+1}{2-y}$.
15. A father is thrice his son's age; sum is 48. Find their ages. [3] — B1 equations $f = 3s$, $f+s = 48$; M1 substitution; A1 $s = 12$, $f = 36$.

Fill in the blank:

16. $x^2-7x+12 = (x-3)(x-\_\_)$. — **Answer: 4**.
17. In $v = u+at$, $t = $ ____. — **Answer: $(v-u)/a$**.
18. $\frac{1}{f} = \frac{1}{u}+\frac{1}{v} \Rightarrow f = $ ____. — **Answer: $uv/(u+v)$**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Expand when asked to factorise | Read the verb; factor = product form | $6x+9 = 3(2x+3)$ |
| 2 | $(x-3)^2 = x^2-9$ | Square keeps middle term | $= x^2-6x+9$ |
| 3 | Cancel terms $\frac{x+2}{2} = x$ | Cancel factors only | $= x/2+1$ (no cancel) |
| 4 | Divide before subtracting | Reverse order: last-on-first-off | $x = (y-3)/2$ |
| 5 | Square before isolating root | Isolate root, then square | $T/2\pi$ first |
| 6 | Stop with subject twice | Collect, factor, divide | $x = y/(1-y)$ |
| 7 | Forget $\pm$ on square roots | $\pm$ unless context kills one | Time/length take $+$ |
| 8 | Skip verification | Re-expand / substitute back | 5-second check |
| 9 | Ignore domain ($x \ne -3$) | State exclusions | Denominator $\ne 0$ |

Revision checklist: [ ] Factor-first reflex on fractions [ ] FOIL middle term checked [ ] Both multiply+add conditions for quadratics [ ] Unwrap in reverse order [ ] Subject appears once before dividing [ ] ± considered [ ] Verification line written.

Formula sheet box: $(a-b)(a+b) = a^2-b^2$ · $(a\pm b)^2 = a^2\pm2ab+b^2$ · $ax+ay+bx+by = (x+y)(a+b)$ · $\frac{a}{b}+\frac{c}{d} = \frac{ad+bc}{bd}$ · subject twice: collect→factor→divide · root: isolate→square→solve.

Next-topic bridge: → `mth-linear-quadratic-equations.md` — factorisation becomes equation-solving the moment you write "$= 0$".

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. Expand $(x+4)(x-1)$? — **$x^2+3x-4$.**
2. Factorise $x^2+7x+10$? — **$(x+5)(x+2)$.**
3. $x^2-49$? — **$(x-7)(x+7)$.**
4. $x^2+10x+25$? — **$(x+5)^2$.**
5. HCF of $6x^2, 9x$? — **$3x$.**
6. $ax+ay+bx+by$? — **$(a+b)(x+y)$.**
7. $\frac{x^2-4}{x-2}$? — **$x+2$ ($x\ne2$).**
8. $\frac{2x+6}{2}$? — **$x+3$.**
9. Subject of $y = 5x-2$? — **$x = (y+2)/5$.**
10. Subject of $v = u+at$ ($t$)? — **$t = (v-u)/a$.**
11. $\frac{2}{x}+\frac{3}{x+1}$? — **$\frac{5x+2}{x(x+1)}$.**
12. $6x^2-7x-3$? — **$(3x+1)(2x-3)$.**
13. $l$ from $T = 2\pi\sqrt{l/g}$? — **$l = gT^2/4\pi^2$.**
14. $x$ from $y = x/(x+1)$? — **$x = y/(1-y)$.**
15. $f$ from $1/f = 1/u+1/v$? — **$f = uv/(u+v)$.**
16. Evaluate $s = ut+\tfrac12at^2$ ($u=5,t=4,a=3$)? — **$44$.**
17. "7 less than twice $x$"? — **$2x-7$.**
18. $9x^2-25y^2$? — **$(3x-5y)(3x+5y)$.**
19. $3x-7 = 11 \Rightarrow x$? — **$6$.**
20. Father $3s$, sum $48$: son? — **$12$.**
21. $x^2-7x+12$ missing factor? — **$(x-3)(x-4)$.**
22. $y = \frac{2x-1}{x+3} \Rightarrow x$? — **$\frac{3y+1}{2-y}$.**
23. $2\pi rh+2\pi r^2$ over $2\pi r$? — **$h+r$.**
24. $t$ from $s = ut+\tfrac12at^2$ (quadratic in $t$)? — **$t = \frac{-u+\sqrt{u^2+2as}}{a}$ (positive root for time).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Factorise $2x^2+5x+2$ ($a\ne1$, ac-method) — numbers multiply 4 add 5: $4,1$.
2. Difference of cubes ($x^3-8 = (x-2)(x^2+2x+4)$) as extension.
3. Subject with squares ($y = x^2+1 \Rightarrow x = \pm\sqrt{y-1}$).
4. Fractional subject with $x$ top AND bottom — collect carefully.
5. "Make $r$ subject of $A = \pi r^2$" — $r = \sqrt{A/\pi}$ (positive root).
6. Coupled substitution then factorise after clearing denominators.
7. Word: "5 more than thrice" vs "5 less than thrice" — operand order.
8. Age shift applies to BOTH people ("in 5 years" each).
9. Perimeter-word forming equations ($2(2w+5+w) = 46$).
10. Simplify-then-substitute ($x = 2$: $\frac{x^2-1}{x-1} = 3$ — simplify first, never $0/0$).
11. Index-laden algebra ($\frac{4x^3y}{6xy^2} = \frac{2x}{3y}$).
12. Prove identities ($(a+b)^2-(a-b)^2 = 4ab$) by expanding both sides.

## 14. Appendix C — Speed Sheet + Cross Links

- FOIL in one line; quadratics: multiply-to-$c$-add-to-$b$ pair hunt.
- $a^2-b^2$ radar: no middle term → difference of squares.
- Cancel factors, never terms; factor FIRST on sight.
- Last-On-First-Off unwrapping; subject twice → collect→factor→divide.
- Verify: re-expand / substitute into ORIGINAL.
- Cross links: factorisation → quadratic roots (linear-quadratic lesson); fractional algebra → surd rationalising (indices lesson); change-of-subject → rearranging kinematics ($v^2 = u^2+2as$).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Factorise $2x^2+5x+2$ and solve $2x^2+5x+2 = 0$. $ac = 4$: numbers $4,1$ [M1]. $2x^2+4x+x+2 = 2x(x+2)+1(x+2) = (2x+1)(x+2)$ [M1][A1]. Roots $x = -1/2, -2$ [A1]. Lesson: $a\ne1$ needs the ac-split.
2. Make $r$ the subject of $A = \pi r^2+2\pi rh$ (surface with height fixed). $A = \pi r(r+2h)$ [M1]. $r^2+2hr-A/\pi = 0$ [M1]. $r = -h+\sqrt{h^2+A/\pi}$ (positive) [A1][A1]. Lesson: factor first; quadratic formula finishes.
3. Simplify $\frac{x^2+3x+2}{x^2-1}\div\frac{x+2}{x-1}$. Factor all: $\frac{(x+1)(x+2)}{(x-1)(x+1)}\times\frac{x-1}{x+2}$ [M1][M1]. Cancel everything: $= 1$ ($x\ne\pm1,-2$) [A1][A1]. Lesson: factor EVERYTHING before touching division.
4. Tailor: length 5 cm more than twice width; perimeter 46. Find area. $l = 2w+5$ [M1]. $2(2w+5+w) = 46 \Rightarrow w = 6$, $l = 17$ [M1][A1]. Area $= 102$ cm² [A1]. Lesson: define, substitute, verify in words.
5. Prove $(a+b)^2-(a-b)^2 = 4ab$ and use it for $105^2-95^2$. Expand: $(a^2+2ab+b^2)-(a^2-2ab+b^2) = 4ab$ [M1][A1]. $105^2-95^2 = 4(105)(95)$? No: $a = 100$, $b = 5$: $= 4(100)(5) = 2000$ [A1]. Check: $11025-9025 = 2000$ ✓ [A1]. Lesson: identities compute faster than brute force.

## 16. Exam-Day One-Page Recall

- Read the verb: expand vs factorise vs solve vs make-subject.
- FOIL middle; quadratics: multiply-to-$c$ add-to-$b$; $a^2-b^2$ radar on.
- Cancel factors (never terms); factor first, cancel second.
- Unwrap reverse-order; subject twice → collect→factor→divide; isolate roots before squaring.
- Verify: re-expand or substitute into the ORIGINAL; state exclusions.
