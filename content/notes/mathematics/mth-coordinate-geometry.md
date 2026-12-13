---
topic_id: mth-coordinate-geometry
title: Coordinate Geometry - Lines and Circles
jamb_objectives:
  - Find midpoint, distance, gradient and equation of a line
  - Determine parallel/perpendicular lines and equation of circle
waec_objectives:
  - Apply distance/midpoint/gradient formulas and line equations
  - Solve problems on parallel, perpendicular and tangent lines
exam_weight: med
---

# Coordinate Geometry - Lines and Circles

## 1. Canonical definition
**Coordinate geometry** locates points $(x,y)$ and describes loci algebraically. The **distance** between $P_1(x_1,y_1)$, $P_2(x_2,y_2)$ is $d = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. The **midpoint** is $\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$. The **gradient** $m = \frac{y_2-y_1}{x_2-x_1}$. Line forms: $y = mx+c$, $y-y_1 = m(x-x_1)$, $ax+by+c=0$.

## 2. Key rules and formulas
- **Parallel:** $m_1 = m_2$. **Perpendicular:** $m_1m_2 = -1$ (i.e. $m_2 = -1/m_1$). Horizontal $m=0$; vertical undefined ($x = k$).
- **Intercepts:** $x$-intercept set $y=0$; $y$-intercept set $x=0$ (equals $c$ in $y=mx+c$).
- **Collinearity:** three points collinear if gradients equal or area determinant $=0$.
- **Circle:** centre $(h,k)$ radius $r$: $(x-h)^2+(y-k)^2 = r^2$. General $x^2+y^2+2gx+2fy+c=0$ has centre $(-g,-f)$, $r = \sqrt{g^2+f^2-c}$.
- **Length/area on grid:** use distance for sides; collinearity/parallelism for shape identification (parallelogram, rhombus).

## 3. Worked example (WAEC method)
**Q:** A$(2,3)$, B$(8,11)$. (a) Find midpoint and distance AB. (b) Find equation of line perpendicular to AB through midpoint.

**Solution:** (a) Midpoint $= ((2+8)/2,(3+11)/2) = (5,7)$ [M1]. $d = \sqrt{(8-2)^2+(11-3)^2} = \sqrt{36+64} = 10$ [M1, A1]. (b) $m_{AB} = (11-3)/(8-2) = 8/6 = 4/3$ [M1]. Perp $m = -3/4$. Equation: $y-7 = -\frac{3}{4}(x-5) \Rightarrow 4y+3x = 43$ [A1]. WAEC: M1 per formula substitution.

## 4. Three common JAMB distractor traps
1. **Midpoint vs distance:** options swap $(5,7)$ with $10$. One is a point, other a length — check units.
2. **Perpendicular gradient sign:** for $m=2$, perp is $-1/2$, distractors give $+1/2$ or $-2$. Flip AND negate.
3. **Circle centre sign:** $x^2+y^2-4x+6y-12=0$ centre is $(2,-3)$ not $(-2,3)$. Centre $= (-g,-f) = (2,-3)$.

## 5. Quick revision checklist
- [ ] Gradient before equation.
- [ ] Perpendicular: reciprocal + sign change.
- [ ] Circle: complete square or $(-g,-f)$.

## Quiz bank
### JAMB MCQ
1. Q: Distance between (0,0) and (3,4)? A) 5 B) 7 C) 25 D) 1 | correct_index: 0 | Distractor: $3+4=7$ omits squares/root.
2. Q: Midpoint of (2,6),(8,2)? A) (5,4) B) (6,4) C) (5,2) D) (10,8) | correct_index: 0 | Distractor: sums without halving.
3. Q: Gradient of line $3y = 6x+9$? A) 2 B) 6 C) 3 D) 9 | correct_index: 0 | Distractor: reads coefficient of x before dividing.
4. Q: Line perpendicular to $y=3x+1$ through (0,0)? A) $y=-x/3$ B) $y=x/3$ C) $y=-3x$ D) $y=3x$ | correct_index: 0 | Distractor: same gradient (parallel).
5. Q: Centre of $(x-2)^2+(y+3)^2=25$? A) (2,-3) B) (-2,3) C) (2,3) D) (-2,-3) | correct_index: 0 | Distractor: sign-flip on both.
6. Q: Points (1,1),(2,2),(3,3) are? A) collinear B) triangle C) perpendicular D) parallel | correct_index: 0 | Distractor: assumes any 3 points form triangle.
### WAEC step checks
1. Q: Find equation of line through (1,2) and (3,8). marking_steps: [Compute gradient = 3, Substitute in y-y1=m(x-x1), Simplify to y=3x-1] marks: 4
2. Q: Show points A(1,1),B(4,2),C(3,5),D(0,4) form a square. marking_steps: [Compute 4 side lengths equal, Show diagonals equal/perpendicular, Conclude square] marks: 5
### Fill blank
- Q: If $m_1 m_2 = -1$, lines are ____. Answer: $perpendicular$

```diagram
[
  {"type": "coordinate_grid", "x": 300, "y": 300, "label": "A(2,3) B(8,11)"},
  {"type": "arrow", "x": 650, "y": 350, "label": "perp bisector m=-3/4"}
]
```
