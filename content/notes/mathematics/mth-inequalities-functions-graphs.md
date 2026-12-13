---
topic_id: mth-inequalities-functions-graphs
title: Inequalities, Functions and Graphs
jamb_objectives:
  - Solve linear/quadratic inequalities and represent on number line
  - Identify domain, range, inverse and composite functions; interpret graphs
waec_objectives:
  - Solve inequalities in one variable and graph solution sets
  - Evaluate functions and draw/interpret linear and quadratic graphs
exam_weight: med
---

# Inequalities, Functions and Graphs

## 1. Canonical definition
An **inequality** compares expressions with $<, >, \le, \ge$; its solution is a range (e.g. $x > 2$). A **function** $f: X \to Y$ assigns each input exactly one output. The **domain** is allowed inputs; **range** is resulting outputs. The graph of $y = f(x)$ plots $(x, f(x))$. For quadratics $y = ax^2+bx+c$, the graph is a parabola opening up if $a > 0$.

## 2. Key rules and formulas
- **Inequality flip:** multiplying/dividing by a negative reverses sign. $-2x > 6 \Rightarrow x < -3$.
- **Quadratic inequality:** solve $= 0$, sketch parabola, pick intervals. $x^2-3x-4 < 0 \Rightarrow (x-4)(x+1) < 0 \Rightarrow -1 < x < 4$ (between roots for $<0$ with $a>0$).
- **Number line:** open circle for $</>$, filled for $\le/\ge$.
- **Functions:** $(f+g)(x) = f(x)+g(x)$; composite $(f \circ g)(x) = f(g(x))$ (work inside-out); inverse $f^{-1}$ swaps $x,y$ and solves: if $y = 2x+3$, $x = (y-3)/2 \Rightarrow f^{-1}(x) = (x-3)/2$.
- **Quadratic graph features:** vertex at $x = -b/2a$; $y$-intercept $c$; $x$-intercepts are roots; axis of symmetry $x = -b/2a$.
- **Gradient:** $m = \frac{y_2-y_1}{x_2-x_1}$; equation $y = mx + c$.

## 3. Worked example (WAEC method)
**Q:** (a) Solve $2x - 5 < 3x + 1 \le 10$. (b) If $f(x) = 2x+1$, $g(x) = x^2$, find $fg(2)$.

**Solution:** (a) Left: $2x-3x < 1+5 \Rightarrow -x < 6 \Rightarrow x > -6$ (flip!) [M1]. Right: $3x+1 \le 10 \Rightarrow 3x \le 9 \Rightarrow x \le 3$ [M1]. Combined: $-6 < x \le 3$ [A1]. (b) $g(2) = 4$ [M1], $f(4) = 9$ [A1]. Note $fg$ means $f$ after $g$.

## 4. Three common JAMB distractor traps
1. **Missing flip:** $-3x \ge 9$ — distractor $x \ge -3$. Correct $x \le -3$.
2. **Composite order:** $fg(2)$ vs $gf(2)$. $f(g(2)) = 9$ but $g(f(2)) = 25$. JAMB swaps them as options.
3. **Domain of fraction/root:** $f(x) = 1/(x-2)$ — distractor domain "all real". Correct $x \ne 2$. For $\sqrt{x-1}$, $x \ge 1$.

## 5. Quick revision checklist
- [ ] Flip inequality on $\times/\div$ negative.
- [ ] Quadratic inequality via sign sketch, not just roots.
- [ ] Composite evaluated inside-out.

## Quiz bank
### JAMB MCQ
1. Q: Solve $4x - 3 > 9$. A) $x>3$ B) $x<3$ C) $x>2$ D) $x<2$ | correct_index: 0 | Distractor: arithmetic $12/6$ errors.
2. Q: Solve $-2x \ge 10$. A) $x \le -5$ B) $x \ge -5$ C) $x \le 5$ D) $x \ge 5$ | correct_index: 0 | Distractor: unflipped $x \ge -5$.
3. Q: Solve $x^2 - 5x + 6 \le 0$. A) $2 \le x \le 3$ B) $x \le 2$ or $x \ge 3$ C) $x \ge 3$ D) $x \le 2$ | correct_index: 0 | Distractor: gives $>0$ outer intervals.
4. Q: If $f(x) = 3x-2$, find $f^{-1}(7)$. A) 3 B) 19 C) 5/3 D) 7/3 | correct_index: 0 | Distractor: evaluates $f(7)=19$ instead of inverse.
5. Q: If $f(x)=x+1$, $g(x)=2x$, find $gf(3)$. A) 8 B) 7 C) 6 D) 5 | correct_index: 0 | Distractor: $fg(3) = 7$ order swap.
6. Q: Gradient through (1,2) and (5,10)? A) 2 B) 1/2 C) 8/4... A) 2 B) 8 C) 1/2 D) 4 | correct_index: 0 | Distractor: $(x/y)$ inverted slope.
### WAEC step checks
1. Q: Solve $x^2 - 2x - 8 < 0$ and show on number line. marking_steps: [Factorise to (x-4)(x+2), Identify critical values, State range -2<x<4 with sketch] marks: 4
2. Q: Given $f(x) = 2x^2-3$, find (a) $f(-2)$ (b) $x$ if $f(x)=15$. marking_steps: [Substitute -2 correctly, Set equation =15, Solve $x=\pm3$] marks: 4
### Fill blank
- Q: If $-x > 4$ then $x$ ____ $-4$. Answer: $<$

```diagram
[
  {"type": "axes", "x": 400, "y": 300, "label": "parabola y=x^2-5x+6"},
  {"type": "arrow", "x": 750, "y": 450, "label": "number line -2<x<4"}
]
```
