---
topic_id: mth-expressions-change-subject
title: Algebraic Expressions and Change of Subject
jamb_objectives:
  - Simplify, factorise and expand algebraic expressions including fractions
  - Make a specified letter the subject of a formula
waec_objectives:
  - Manipulate algebraic expressions and simplify rational expressions
  - Rearrange formulas and substitute values
exam_weight: med
---

# Algebraic Expressions and Change of Subject

## 1. Canonical definition
An **algebraic expression** combines variables, constants and operations (e.g. $3x^2 - 5x + 2$). **Factorisation** writes it as a product of factors; **expansion** reverses this. **Change of subject** isolates a chosen letter on one side of an equation using inverse operations. The **subject** appears alone to power 1 on one side.

## 2. Key rules and formulas
- **Laws:** $a(b+c) = ab+ac$; $(a+b)^2 = a^2+2ab+b^2$; $(a-b)^2 = a^2-2ab+b^2$; $(a+b)(a-b) = a^2-b^2$.
- **Factorisation patterns:** common factor $ax+ay = a(x+y)$; difference of squares $x^2-y^2 = (x-y)(x+y)$; trinomial $x^2+bx+c$: find two numbers with product $c$, sum $b$; by grouping for $ax^2+bx+c$.
- **Fractions:** $\frac{a}{b} + \frac{c}{d} = \frac{ad+bc}{bd}$; simplify by cancelling common factors only: $\frac{2x+4}{2} = x+2$, NOT $x+4$.
- **Subject steps:** clear fractions/roots first, collect subject terms on one side, factorise out subject, divide. For $V = \frac{1}{3}\pi r^2 h$, $h = \frac{3V}{\pi r^2}$.
- **Square-root subjects:** if $s = \sqrt{\frac{u}{g}}$, square both sides: $s^2 = u/g \Rightarrow u = gs^2$.

## 3. Worked example (WAEC method)
**Q:** (a) Factorise $6x^2 + 7x - 5$. (b) Make $u$ the subject of $v^2 = u^2 + 2as$.

**Solution:** (a) Product $6 \times (-5) = -30$; two numbers product $-30$, sum $+7$: $+10, -3$ [M1]. $6x^2 + 10x - 3x - 5 = 2x(3x+5) - 1(3x+5)$ [M1] $= (2x-1)(3x+5)$ [A1]. (b) $u^2 = v^2 - 2as$ [M1], $u = \pm\sqrt{v^2-2as}$ [A1]. Accept positive root $u = \sqrt{v^2-2as}$ if speed context.

## 4. Three common JAMB distractor traps
1. **Cancelling terms:** $\frac{x+3}{3} \ne x+1$... actually it equals $x/3 + 1$. Distractor $x$ (cancelling 3s). Cancel factors, never terms.
2. **Sign in difference of squares:** $9x^2 - 16 = (3x-4)(3x+4)$, distractors give $(3x+4)^2$ or $(3x-4)^2$. Check middle term must vanish.
3. **Dropping $\pm$:** from $u^2 = 25$, options include only $5$. Full solution $u = \pm 5$ unless context restricts.

## 5. Quick revision checklist
- [ ] Expand then check by substitution (e.g. $x=1$).
- [ ] Factorise fully (common factor first).
- [ ] Subject isolated to power 1, coefficient 1.

## Quiz bank
### JAMB MCQ
1. Q: Expand $(2x-3)(x+4)$. A) $2x^2+5x-12$ B) $2x^2-5x-12$ C) $2x^2+11x-12$ D) $2x^2+5x+12$ | correct_index: 0 | Distractor: sign errors on $-12$ and middle term.
2. Q: Factorise $x^2-7x+12$. A) $(x-3)(x-4)$ B) $(x+3)(x+4)$ C) $(x-6)(x-1)$ D) $(x-12)(x+1)$ | correct_index: 0 | Distractor: correct magnitudes, wrong signs.
3. Q: Simplify $\frac{3x}{4} - \frac{x}{3}$. A) $\frac{5x}{12}$ B) $\frac{2x}{1}$ C) $\frac{2x}{7}$ D) $\frac{5x}{7}$ | correct_index: 0 | Distractor: subtracting denominators.
4. Q: Make $h$ subject of $V = \pi r^2 h$. A) $h = V/(\pi r^2)$ B) $h = V\pi r^2$ C) $h = \pi r^2/V$ D) $h = V - \pi r^2$ | correct_index: 0 | Distractor: multiplying instead of dividing.
5. Q: Make $t$ subject of $s = ut + \frac{1}{2}at^2$ (approx, $u=0$)? General: A) quadratic in t B) $t = s/u$ C) $t = 2s/a$ D) $t = s - ut$ | correct_index: 0 | Distractor: ignoring quadratic term. (For full: $t = \frac{-u+\sqrt{u^2+2as}}{a}$.)
6. Q: Simplify $\frac{x^2-9}{x+3}$. A) $x-3$ B) $x+3$ C) $x-9$ D) $2x$ | correct_index: 0 | Distractor: cancelling 3s gives $x^2/ x = x$ variants.
### WAEC step checks
1. Q: Simplify $\frac{2x+1}{3} - \frac{x-2}{4}$ and make $x$ subject of $y = \frac{2x+1}{3}$. marking_steps: [Common denominator 12, Simplify numerator, Rearrange $3y = 2x+1$ to $x = (3y-1)/2$] marks: 4
2. Q: Factorise $2x^2 + 5x - 12$ completely. marking_steps: [Find product -24 and sum +5, Split middle term, Group and factorise] marks: 3
### Fill blank
- Q: $(a+b)(a-b) =$ ____. Answer: $a^2-b^2$

```diagram
[
  {"type": "box", "x": 250, "y": 250, "label": "(2x-1)(3x+5) factors"},
  {"type": "arrow", "x": 550, "y": 300, "label": "expand check x=1"}
]
```
