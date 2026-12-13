---
topic_id: mth-linear-quadratic-equations
title: Linear and Quadratic Equations
jamb_objectives:
  - Solve linear equations, simultaneous equations and word problems
  - Solve quadratics by factorisation, completing square, formula and find roots/relations
waec_objectives:
  - Solve linear and simultaneous equations in two variables
  - Solve quadratic equations and apply sum/product of roots
exam_weight: high
---

# Linear and Quadratic Equations

## 1. Canonical definition
A **linear equation** has highest power 1 (e.g. $2x + 3 = 11$). **Simultaneous equations** are two linear equations in two unknowns with a common solution. A **quadratic equation** has form $ax^2 + bx + c = 0$ ($a \ne 0$); its solutions (roots) are $x$-intercepts of $y = ax^2+bx+c$. The **discriminant** $D = b^2-4ac$ determines root nature.

## 2. Key rules and formulas
- **Quadratic formula:** $x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$.
- **Completing square:** $x^2+bx+c = (x+b/2)^2 - (b/2)^2 + c$.
- **Sum/product:** for roots $\alpha, \beta$: $\alpha+\beta = -b/a$, $\alpha\beta = c/a$. Equation from roots: $x^2 - (\text{sum})x + \text{product} = 0$.
- **Discriminant:** $D > 0$ two real roots; $D = 0$ equal roots; $D < 0$ no real roots.
- **Simultaneous:** elimination (multiply to match coefficients) or substitution. For $ax+by=c$, $dx+ey=f$, verify solution satisfies both.
- **Word problems:** define variables, form equations, solve, check context (length $> 0$).

## 3. Worked example (WAEC method)
**Q:** Solve $2x^2 - 7x + 3 = 0$ by factorisation. Hence form equation with roots double these.

**Solution:** Product $2 \times 3 = 6$; numbers product 6 sum $-7$: $-6, -1$ [M1]. $2x^2-6x-x+3 = 2x(x-3)-1(x-3) = (2x-1)(x-3) = 0$ [M1]. $x = 1/2$ or $3$ [A1]. New roots $1, 6$: sum $7$, product $6 \Rightarrow x^2-7x+6=0$ [M1, A1]. WAEC: M1 split, M1 grouping, A1 both roots, M1/A1 new equation.

## 4. Three common JAMB distractor traps
1. **Forgetting to set $= 0$ first:** $x^2 = 5x$ — distractor $x = 5$ only. Correct: $x(x-5)=0 \Rightarrow x = 0$ or $5$. Never divide by $x$.
2. **Sign in formula:** for $-x^2+3x+4=0$, $a=-1$. Distractors use $a=1$. Either multiply by $-1$ first or substitute $a=-1$ carefully.
3. **Extraneous simultaneous solution:** options swap $x$ and $y$ values. Always substitute back into both original equations.

## 5. Quick revision checklist
- [ ] Try factorisation before formula (saves time).
- [ ] $D$ checked when asked for "real/equal roots".
- [ ] Roots verified by substitution.

## Quiz bank
### JAMB MCQ
1. Q: Solve $3x - 7 = 11$. A) 6 B) 4 C) 18/3... A) 6 B) 4 C) 5 D) 8 | correct_index: 0 | Distractor: $11-7=4$ ignores sign move.
2. Q: Solve $2x+y=7$, $x-y=2$. A) $x=3,y=1$ B) $x=1,y=3$ C) $x=3,y=4$ D) $x=4,y=-1$ | correct_index: 0 | Distractor: swapped values fail first equation.
3. Q: Solve $x^2-5x+6=0$. A) 2,3 B) -2,-3 C) 1,6 D) -1,-6 | correct_index: 0 | Distractor: sign-flipped roots solve $x^2+5x+6=0$.
4. Q: Roots 4 and -2. Equation? A) $x^2-2x-8=0$ B) $x^2+2x-8=0$ C) $x^2-2x+8=0$ D) $x^2+2x+8=0$ | correct_index: 0 | Distractor: sum sign error.
5. Q: Nature of roots of $x^2+4x+4=0$? A) equal real B) distinct real C) complex D) none | correct_index: 0 | Distractor: $D=16-16=0$ miscomputed as 32.
6. Q: Solve $x^2 = 9$. A) $\pm3$ B) 3 C) 9 D) $\pm9$ | correct_index: 0 | Distractor: single root 3 misses negative.
### WAEC step checks
1. Q: Solve $3x^2 - 10x - 8 = 0$ using formula, correct to 2 d.p. where needed. marking_steps: [Identify a,b,c and substitute, Simplify discriminant and roots, State both solutions] marks: 5
2. Q: Solve $\frac{2}{x} + \frac{3}{y} = 7$, $\frac{1}{x} - \frac{2}{y} = -1$ simultaneously. marking_steps: [Let u=1/x, v=1/y, Solve linear system, Back-substitute for x,y] marks: 5
### Fill blank
- Q: If roots are $\alpha,\beta$, $\alpha+\beta = -b/$____. Answer: $a$

```diagram
[
  {"type": "axes", "x": 400, "y": 300, "label": "y=x^2-5x+6 roots 2,3"},
  {"type": "circle", "x": 750, "y": 200, "label": "D = b^2-4ac"}
]
```
