---
topic_id: mth-vectors-transformations
title: Vectors and Transformations
jamb_objectives:
  - Add/subtract vectors, find magnitude, unit vector and scalar product
  - Identify translation, reflection, rotation, enlargement images
waec_objectives:
  - Perform vector operations and solve geometry problems with vectors
  - Apply transformation mappings on the Cartesian plane
exam_weight: med
---

# Vectors and Transformations

## 1. Canonical definition
A **vector** has magnitude and direction (e.g. displacement $\binom{3}{4}$ or $3\mathbf{i}+4\mathbf{j}$); a **scalar** has magnitude only. Vector **magnitude** $|\binom{x}{y}| = \sqrt{x^2+y^2}$. A **unit vector** has length 1. **Transformations** map $(x,y)$: translation (slide), reflection (mirror), rotation (turn), enlargement (scale from centre). **Congruent** images (translation/reflection/rotation) keep size; enlargement changes size by scale factor $k$.

## 2. Key rules and formulas
- **Operations:** $\binom{a}{b}+\binom{c}{d} = \binom{a+c}{b+d}$; $k\binom{a}{b} = \binom{ka}{kb}$; $|\mathbf{v}| = \sqrt{x^2+y^2}$; unit $\hat{\mathbf{v}} = \mathbf{v}/|\mathbf{v}|$.
- **Position/displacement:** $\overrightarrow{AB} = \mathbf{b}-\mathbf{a}$ (tip minus tail). Midpoint position $= (\mathbf{a}+\mathbf{b})/2$.
- **Scalar (dot) product:** $\mathbf{a}\cdot\mathbf{b} = a_1b_1+a_2b_2 = |\mathbf{a}||\mathbf{b}|\cos\theta$. Perpendicular iff dot $= 0$. Parallel iff one is scalar multiple.
- **Translations:** $(x,y) \to (x+h, y+k)$ by vector $\binom{h}{k}$.
- **Reflections:** in $x$-axis $(x,-y)$; $y$-axis $(-x,y)$; $y=x$ swap $(y,x)$; origin $(-x,-y)$.
- **Rotation $90^\circ$ anticlockwise about O:** $(x,y) \to (-y,x)$; clockwise $\to (y,-x)$; $180^\circ \to (-x,-y)$.
- **Enlargement centre O factor $k$:** $(x,y) \to (kx,ky)$; lengths $\times|k|$, areas $\times k^2$.

## 3. Worked example (WAEC method)
**Q:** Given $\mathbf{a} = \binom{2}{3}$, $\mathbf{b} = \binom{5}{-1}$: (a) find $|2\mathbf{a}-\mathbf{b}|$. (b) Image of P$(3,4)$ under reflection in $y$-axis followed by translation $\binom{1}{-2}$?

**Solution:** (a) $2\mathbf{a}-\mathbf{b} = \binom{4}{6}-\binom{5}{-1} = \binom{-1}{7}$ [M1]. Magnitude $= \sqrt{(-1)^2+7^2} = \sqrt{50} = 5\sqrt{2}$ [A1]. (b) Reflect: $(-3,4)$ [M1]. Translate: $(-3+1, 4-2) = (-2,2)$ [A1]. Order matters — reflect first.

## 4. Three common JAMB distractor traps
1. **$\overrightarrow{AB}$ vs $\overrightarrow{BA}$:** $\overrightarrow{AB} = \mathbf{b}-\mathbf{a}$; distractor gives $\mathbf{a}-\mathbf{b}$ (opposite direction).
2. **Reflection axis swap:** reflection in $x$-axis negates $y$; distractors negate $x$. Memorise: axis coordinate stays.
3. **Enlargement area factor:** lengths $\times 2 \Rightarrow$ area $\times 4$, distractors give $\times 2$. Square the scale factor for area.

## 5. Quick revision checklist
- [ ] Magnitude via Pythagoras; unit via divide.
- [ ] Dot $= 0 \Rightarrow$ perpendicular.
- [ ] Image coordinates transformed in given order.

## Quiz bank
### JAMB MCQ
1. Q: $|\binom{6}{8}|$? A) 10 B) 14 C) 48 D) 100 | correct_index: 0 | Distractor: $6+8$ sums; 100 forgets root.
2. Q: If $\mathbf{a}=\binom{1}{2}$, $3\mathbf{a}$? A) $\binom{3}{6}$ B) $\binom{4}{5}$ C) $\binom{1}{6}$ D) $\binom{3}{2}$ | correct_index: 0 | Distractor: adds instead of multiplies.
3. Q: Image of (2,5) under translation $\binom{-2}{1}$? A) (0,6) B) (4,6) C) (0,4) D) (-2,6) | correct_index: 0 | Distractor: subtracts $k$ or swaps.
4. Q: Image of (3,1) in y-axis? A) (-3,1) B) (3,-1) C) (1,3) D) (-3,-1) | correct_index: 0 | Distractor: x-axis rule.
5. Q: $\mathbf{a}\cdot\mathbf{b}$ for $\binom{2}{3}$, $\binom{4}{-1}$? A) 5 B) 11 C) 0 D) 14 | correct_index: 0 | Distractor: $2\times4+3\times1$ sign error.
6. Q: Enlargement scale 3, area 5 becomes? A) 45 B) 15 C) 10 D) 30 | correct_index: 0 | Distractor: multiplies by $k$ not $k^2$.
### WAEC step checks
1. Q: A(1,2), B(4,6). Find $\overrightarrow{AB}$, magnitude and unit vector. marking_steps: [Subtract to get (3,4), Magnitude = 5, Unit = (3/5,4/5)] marks: 4
2. Q: Triangle vertices (1,1),(3,1),(2,4). Find image under 90° clockwise rotation about origin. marking_steps: [Apply (x,y)->(y,-x) to each, List three images, Sketch/verify orientation] marks: 4
### Fill blank
- Q: Reflection of $(x,y)$ in line $y=x$ is (____, ____). Answer: $(y,x)$

```diagram
[
  {"type": "coordinate_grid", "x": 350, "y": 300, "label": "vector (3,4) |v|=5"},
  {"type": "arrow", "x": 700, "y": 350, "label": "reflect translate"}
]
```
