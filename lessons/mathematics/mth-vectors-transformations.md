---
topic_id: mth-vectors-transformations
title: Vectors and Transformations
level: SS3 › Geometry
prerequisites: [coordinate-geometry, trigonometry-bearings, matrices]
learning_outcomes:
  - Add/subtract vectors, multiply by scalars, find magnitude and unit vectors
  - Compute dot products, test perpendicularity/parallelism, find angles between vectors
  - Apply translation, reflection, rotation, enlargement (scale factor, centre, matrix forms)
---

# Vectors and Transformations

## 1. Hook — Why It Matters (WAEC 8–10 Marks + JAMB 3–4 Yearly)

Vectors + transformations carry SS3's most reliable geometry marks: vector addition/magnitude (3 marks), dot product/angle (3–4 marks), image under translation/reflection/rotation/enlargement (4–5 marks). Examiner complaints: "position vectors were treated as free vectors in proofs," "rotation direction was reversed," and "enlargement image was drawn from the wrong centre." All three are drilled with matrices and diagrams below.

Nigerian uses: (a) Okada navigation — displacement (vector) vs odometer (scalar). (b) PHCN force diagrams — resultant of tensions. (c) Architecture — enlargements (scale drawings) with centre and factor. (d) Phone screens — rotation/reflection matrices literally rotate images. (e) Football — pass velocity (speed + direction) is a vector; distance covered is scalar.

Target: vector arithmetic in 60 s, dot-product angle in 90 s, any transformation image from matrix or geometry without direction errors.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Scalar | How far the okada went (no direction) | Magnitude only: speed, distance, mass | 50 km (no direction) |
| 2 | Vector | How far PLUS which way (Yaba → Ikeja) | Magnitude + direction: $\vec{AB}$, $\mathbf{a} = \binom{x}{y}$ | $\binom{3}{4}$: 3 east, 4 north |
| 3 | Position vector | House address measured from the palace (origin) | $\vec{OP}$ for point $P$; $\vec{AB} = \mathbf{b}-\mathbf{a}$ | $A(2,3) \to \mathbf{a} = \binom{2}{3}$ |
| 4 | Magnitude $\|\mathbf{a}\|$ | Length of the arrow | $\|\binom{x}{y}\| = \sqrt{x^2+y^2}$ | $\|\binom{3}{4}\| = 5$ |
| 5 | Unit vector $\hat{\mathbf{a}}$ | Same arrow shrunk to length 1 | $\hat{\mathbf{a}} = \mathbf{a}/\|\mathbf{a}\|$ | $\binom{3}{4} \to \binom{3/5}{4/5}$ |
| 6 | Dot product | How much one arrow helps the other (shadow × length) | $\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|\|\mathbf{b}\|\cos\theta = a_1b_1+a_2b_2$ | $\binom{1}{2}\cdot\binom{3}{4} = 11$ |
| 7 | Perpendicular test | Arrows at perfect corner help each other zero | $\mathbf{a}\perp\mathbf{b} \iff \mathbf{a}\cdot\mathbf{b} = 0$ | $(2,3)\cdot(-3,2) = 0$ |
| 8 | Translation $T\binom{h}{k}$ | Slide the drawing without turning | $(x,y) \to (x+h,y+k)$; vector $\binom{h}{k}$ added | $(2,3) \xrightarrow{\binom{1}{-2}} (3,1)$ |
| 9 | Reflection | Mirror image across a line | $x$-axis: $(x,-y)$; $y$-axis: $(-x,y)$; $y = x$: swap; $y = -x$: swap+negate | $(2,3) \xrightarrow{y-axis} (-2,3)$ |
| 10 | Rotation | Spin around a pin (centre) | $90°$ ACW about $O$: $(x,y)\to(-y,x)$; $180°$: $(-x,-y)$; $90°$ CW: $(y,-x)$ | $(2,3) \xrightarrow{90°ACW} (-3,2)$ |
| 11 | Enlargement | Photocopy zoom from a lamp (centre) | Scale factor $k$ from centre $C$: $\vec{CP'} = k\vec{CP}$; $k<0$ flips through $C$ | $k = 2$ doubles distances |
| 12 | Invariant point/line | The pin that never moves | Fixed under transformation (centre; mirror line) | Origin under rotation |

Matrix bank (about origin): reflect $x$-axis $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$; $y$-axis $\begin{pmatrix}-1&0\\0&1\end{pmatrix}$; $y = x$ $\begin{pmatrix}0&1\\1&0\end{pmatrix}$; rotate $90°$ ACW $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; $180°$ $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$; enlarge $k$ $\begin{pmatrix}k&0\\0&k\end{pmatrix}$.

Memory anchor: "Dot ZERO → corner HERO (perpendicular). ACW-90: $(x,y) \to (-y,x)$ — NEGATE the NEW-first. Enlarge: TIMES-$k$ from CENTRE, not from origin (unless centre IS origin)."

## 3. Concept 1 — Vector Addition, Subtraction, Scalars, Magnitude

Intuition: vectors are journeys — add by nose-to-tail; subtract by adding the reversed journey; scalars stretch/shrink the arrow.

Component rules: $\binom{a_1}{a_2}+\binom{b_1}{b_2} = \binom{a_1+b_1}{a_2+b_2}$; $k\mathbf{a} = \binom{ka_1}{ka_2}$. $\vec{AB} = \mathbf{b}-\mathbf{a}$ (destination minus start — "END minus START").

Worked: $A(2,3)$, $B(6,7)$: $\vec{AB} = \binom{4}{4}$; $|\vec{AB}| = \sqrt{32} = 4\sqrt2$; unit $\frac{1}{4\sqrt2}\binom{4}{4} = \binom{1/\sqrt2}{1/\sqrt2}$.

Triangle law: $\vec{AB}+\vec{BC} = \vec{AC}$. Parallelogram: diagonal $= \mathbf{a}+\mathbf{b}$. Section formula: midpoint $M = (\mathbf{a}+\mathbf{b})/2$ — vectors recover coordinate geometry.

Proof-style (WAEC): $ABCD$ parallelogram, prove diagonals bisect: midpoint of $AC = (\mathbf{a}+\mathbf{c})/2$; of $BD = (\mathbf{b}+\mathbf{d})/2$; with $\mathbf{c} = \mathbf{a}+(\mathbf{d}-\mathbf{b})$… standard: let $A$ origin: $\mathbf{a} = 0$, $\mathbf{c} = \mathbf{b}+\mathbf{d}$: midpoints both $(\mathbf{b}+\mathbf{d})/2$ ✓.

Nigerian examples: (1) Delivery: ride $\binom{3}{1}$ km then $\binom{-1}{4}$: total $\binom{2}{5}$, distance $\sqrt{29} \approx 5.4$ km. (2) Force: two pullers $\binom{6}{0}$, $\binom{0}{8}$ N: resultant $10$ N at $53.1°$ (3-4-5 scaled).

Memory trick: "END minus START ($\vec{AB} = \mathbf{b}-\mathbf{a}$) — the alphabet runs BACKWARD into subtraction." "Nose-to-tail to ADD; flip the nose to SUBTRACT."

JAMB trap warning: $\vec{AB}$ vs $\vec{BA}$: $\vec{BA} = -\vec{AB}$ — JAMB lists both signs. And $|\mathbf{a}+\mathbf{b}| \ne |\mathbf{a}|+|\mathbf{b}|$ (triangle inequality; equality only for same direction) — JAMB's additive-magnitude options trap.

## 4. Concept 2 — Dot Product, Parallelism, Angles

Intuition: dot product measures teamwork — full credit same direction, zero at corners, negative when opposing.

Two faces: geometric $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta$; component $a_1b_1+a_2b_2$. Angle:

$$\cos\theta = \frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$$

Worked: $\mathbf{a} = \binom{2}{3}$, $\mathbf{b} = \binom{-3}{2}$: dot $= -6+6 = 0$ → perpendicular ($90°$). Check magnitudes $\sqrt{13}$ each.

Worked angle: $\mathbf{a} = \binom{1}{0}$, $\mathbf{b} = \binom{1}{1}$: dot $= 1$; $|\mathbf{a}| = 1$, $|\mathbf{b}| = \sqrt2$: $\cos\theta = 1/\sqrt2 \Rightarrow \theta = 45°$.

Parallel test: $\mathbf{a} = k\mathbf{b}$ (scalar multiple): $\binom{2}{4} = 2\binom{1}{2}$ → parallel. Zero vector $\binom{0}{0}$ is parallel AND perpendicular to everything (degenerate — JAMB edge case: exclude it from angle questions).

Derivation link: dot-zero ⟺ Pythagoras holds on the triangle ($\mathbf{a},\mathbf{b},\mathbf{a}-\mathbf{b}$): $|\mathbf{a}-\mathbf{b}|^2 = |\mathbf{a}|^2+|\mathbf{b}|^2 \iff \mathbf{a}\cdot\mathbf{b} = 0$.

Nigerian examples: (1) Roof trusses perpendicular: direction vectors dot to zero — carpenters verify square corners numerically. (2) Current + wind: boat velocity + drift via components; angle between gives leeway.

Memory trick: "Multiply MATCHING, add them UP ($a_1b_1+a_2b_2$). ZERO dot = SQUARE corner. PARALLEL = one is a PHOTOCOPY ($k\times$) of the other."

JAMB trap warning: angle between vectors uses TAILS together — if diagram shows nose-to-tail, the exterior angle is $180°-\theta$; JAMB diagrams deliberately join nose-to-tail and offer $180-\theta$. Re-draw tails together before computing.

## 5. Concept 3 — Translation, Reflection, Rotation (With Matrices)

Intuition: translation SLIDES (add vector), reflection FLIPS (mirror), rotation SPINS (about a pin) — matrices encode flips/spins; translation is addition (or $3\times3$ in full theory, not needed).

Reflection rules (about origin lines): $x$-axis $(x,y)\to(x,-y)$; $y$-axis $(-x,y)$; $y = x$ $(y,x)$; $y = -x$ $(-y,-x)$; origin $(-x,-y)$ (same as $180°$ rotation). Verify with $(2,3)$: $x$-axis → $(2,-3)$; $y = x$ → $(3,2)$.

Rotation about ORIGIN: $90°$ ACW $(x,y)\to(-y,x)$; $90°$ CW $(y,-x)$; $180°$ $(-x,-y)$; $270°$ ACW = $90°$ CW. Derivation: ACW-90 sends $\binom{1}{0} \to \binom{0}{1}$, $\binom{0}{1} \to \binom{-1}{0}$ → matrix $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

Rotation about OTHER centres: translate centre to origin, rotate, translate back: $P' = C + R(P-C)$. Example: rotate $(4,5)$ by $90°$ ACW about $(2,3)$: $P-C = \binom{2}{2} \to \binom{-2}{2}$: $P' = (2,3)+(-2,2) = (0,5)$. Verify distance $CP = \sqrt8 = CP'$ ✓.

Composition: reflect then translate ≠ translate then reflect — ORDER matters (matrix multiplication non-commutative). WAEC asks "state the single transformation" for pairs — test matrices $M_2M_1$ on $\binom{1}{0},\binom{0}{1}$.

Nigerian examples: (1) Ankara pattern: motif reflected across vertical seam, rotated $90°$ at corners. (2) Phone photo rotate: pixels transform by rotation matrix about screen centre.

Memory trick: "ACW-90: $(x,y) \to (-y,x)$ — the NEW $x$ is MINUS old-$y$. CW-90: $(x,y)\to(y,-x)$. $180$: NEGATE both." "Centre not origin? SHIFT ($-C$), SPIN, SHIFT-BACK ($+C$)."

JAMB trap warning: CW vs ACW — JAMB's $(-3,2)$ vs $(3,-2)$ for $(2,3)$ rotated $90°$: first is ACW, second CW. Read the direction word twice. And reflection $y = -x$ vs $y = x$: $(3,2)$ vs $(-3,-2)$ for $(2,3)$ — sign discipline.

## 6. Concept 4 — Enlargement, Scale Factor, Combined Transformations

Intuition: enlargement is a torch beam from the centre — image distance $= k\times$ object distance along the same ray; negative $k$ shoots through the lamp to the far side.

From centre $C$: $P' = C+k(P-C)$. Example: centre $(1,1)$, $k = 2$, $P(2,3)$: $P-C = \binom{1}{2} \to \binom{2}{4}$: $P' = (3,5)$. Double distance: $CP = \sqrt5$, $CP' = 2\sqrt5$ ✓. $k = -1$ about $C$: half-turn (point reflection): $P' = (0,-1)$.

Scale-factor from diagram: $k = CP'/CP$ with sign by side ($+$ same ray, $-$ opposite). Areas scale $k^2$, lengths $|k|$ — link to similar solids.

Combined single-transformation identification: reflect in $y$-axis then in $x$-axis $=$ rotate $180°$ about origin (matrices: $\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}-1&0\\0&1\end{pmatrix} = \begin{pmatrix}-1&0\\0&-1\end{pmatrix}$). Enlarge then translate = similar shifted figure.

Invariant analysis: translation — none; reflection — mirror line; rotation — centre; enlargement — centre. "Describe fully" WAEC answers need TYPE + numbers + centre/mirror ("enlargement, scale factor 2, centre $(1,1)$").

Nigerian examples: (1) Survey plan scale $1:500$ ($k = 1/500$ reduction): 4 cm on paper $= 20$ m ground. (2) Projector: $k = -3$ (inverted, triple) through lens centre.

Memory trick: "DESCRIBE fully: NAME it, NUMBER it ($k$/angle/vector/mirror), PIN it (centre). Two of three = half marks." "Image DISTANCE $= |k|\times$; image AREA $= k^2\times$."

JAMB trap warning: enlargement centre assumed origin — WAEC often sets centre $(1,1)$ or $(2,3)$; shifting wrong loses all image marks. Write $P-C$ explicitly every time. And $k$ between 0–1 SHRINKS — "enlargement" with $k = 1/2$ still called enlargement; don't enlarge by mistake.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** $\mathbf{a} = \binom{2}{3}$, $\mathbf{b} = \binom{-3}{2}$: dot + verdict. Dot $= 2(-3)+3(2) = 0$ [M1][A1]; perpendicular [A1]. Wrong path: cross-multiplying like fractions.

**Example 2 (easy):** $A(2,3),B(6,7)$: $\vec{AB}$, magnitude, unit. $\vec{AB} = \binom{4}{4}$ [M1]; $|\cdot| = 4\sqrt2$ [A1]; unit $\binom{1/\sqrt2}{1/\sqrt2}$ [A1]. Wrong path: $\mathbf{a}-\mathbf{b}$ reversed sign.

**Example 3 (medium):** Angle between $\binom{1}{0}$ and $\binom{1}{1}$. Dot $= 1$ [M1]; magnitudes $1,\sqrt2$ [M1]; $\cos\theta = 1/\sqrt2 \Rightarrow 45°$ [A1]. Wrong path: nose-to-tail exterior $135°$.

**Example 4 (medium):** Reflect $(2,3)$ in $y$-axis, then rotate $90°$ ACW about origin. After reflection $(-2,3)$ [M1]; ACW: $(-3,-2)$ [M1][A1] (apply $(x,y)\to(-y,x)$: $(-2,3) \to (-3,-2)$). Wrong path: CW formula → $(3,2)$.

**Example 5 (hard / WAEC essay):** Rotate $(4,5)$ by $90°$ ACW about $(2,3)$. $P-C = \binom{2}{2}$ [M1]; rotate: $\binom{-2}{2}$ [M1]; $+C$: $(0,5)$ [A1]; verify $|CP| = |CP'| = \sqrt8$ and perpendicularity (dot $= -4+4 = 0$) [M1][A1]. Wrong path: rotating about origin → $(-5,4)$.

**Example 6 (hard / WAEC essay):** Enlarge triangle $P(2,3),Q(4,3),R(2,5)$ by $k = 2$ centre $(1,1)$; give images + area scale. $P' = (1,1)+2\binom{1}{2} = (3,5)$ [M1]; $Q' = (7,5)$ [M1]; $R' = (3,9)$ [A1]; area $\times4$ [A1]; verify collinearity $C,P,P'$ (vectors scalar multiples) [A1]. Wrong path: from origin → $(4,6),(8,6),(4,10)$.

## 8. Diagrams

```diagram
[
  {"type": "coordinate_grid", "x": 250, "y": 250, "label": "a=(2,3) b=(-3,2) tails together 90deg"},
  {"type": "arrow", "x": 550, "y": 250, "label": "dot = -6+6 = 0"},
  {"type": "box", "x": 800, "y": 250, "label": "perpendicular OK"},
  {"type": "coordinate_grid", "x": 200, "y": 520, "label": "P(4,5) C(2,3): shift-spin-shift"},
  {"type": "arrow", "x": 550, "y": 520, "label": "(2,2)->(-2,2)"},
  {"type": "box", "x": 800, "y": 520, "label": "P'=(0,5)"}
]
```

*Caption — Dot-product tails-together test (top) and off-centre rotation (bottom). Students must re-draw vectors tails-together and write the $P-C$ shift line.*

```diagram
[
  {"type": "coordinate_grid", "x": 200, "y": 300, "label": "C(1,1) rays to P,Q,R"},
  {"type": "arrow", "x": 550, "y": 300, "label": "x2 along rays"},
  {"type": "box", "x": 800, "y": 300, "label": "P'(3,5) Q'(7,5) R'(3,9)"}
]
```

*Caption — Enlargement rays from centre: image lies on the same ray at $k\times$ distance. Draw the rays — off-ray images expose centre errors.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "(2,3)"},
  {"type": "arrow", "x": 280, "y": 300, "label": "reflect y-axis"},
  {"type": "box", "x": 470, "y": 300, "label": "(-2,3)"},
  {"type": "arrow", "x": 650, "y": 300, "label": "90 ACW (-y,x)"},
  {"type": "box", "x": 860, "y": 300, "label": "(-3,-2)"}
]
```

*Caption — Composition pipeline with matrix/formula per arrow. What to label for full marks: the rule applied at each arrow, intermediate image, and final check (distance from centre preserved for rotation/reflection).*

What to label for full marks: tails-together angle arc, $P-C$ shift, ray lines from centre, rule per arrow, preservation check (lengths for rotation, dot-zero for perpendicular).

## 9. Solved Demo Exam Room

**WAEC essay (timed 8 minutes):** *"Triangle $P(2,3),Q(4,3),R(2,5)$ is enlarged with scale factor 2, centre $(1,1)$. Find the images and state the area scale."* Minute 0–2: write $P' = C+2(P-C)$ template [M1]. Minute 2–5: $P' = (3,5)$, $Q' = (7,5)$, $R' = (3,9)$ [M1][M1][A1]. Minute 5–7: area $\times4$; check rays $C,P,P'$ collinear [M1][A1]. Minute 7–8: sketch both triangles. Wrong-path autopsy: from origin (all images wrong); $k^2$ applied to coordinates (scales distances twice); forgetting centre in description (loses the description mark). Speed shortcut: differences from centre $(1,2),(3,2),(1,4)$ double to $(2,4),(6,4),(2,8)$ — add back.

**JAMB MCQ 1:** *"$(2,3)$ rotated $90°$ ACW about origin: A) $(-3,2)$ B) $(3,-2)$ C) $(-2,3)$ D) $(3,2)$."* Kill logic: B is CW; C reflects $y = x$? no — C is $(-2,3)$ (reflect $y$-axis trap); D reflects $y = x$ trap. Live: $(-y,x)$ → A.

**JAMB MCQ 2:** *"$\mathbf{a} = \binom{2}{3}$, $\mathbf{b} = \binom{-3}{2}$: A) perpendicular B) parallel C) equal D) zero."* Kill logic: B needs scalar multiple (ratios $2/-3 \ne 3/2$); C/D absurd. Live: dot $0$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $\binom{1}{2}\cdot\binom{3}{4}$: A) 11 B) 10 C) 7 D) 14 — **Answer A.** $3+8$. C adds mismatched.
2. $|\binom{3}{4}|$: A) 5 B) 7 C) 25 D) 12 — **Answer A.** 3-4-5. C forgets root.
3. $(2,3)$ $90°$ ACW origin: A) $(-3,2)$ B) $(3,-2)$ C) $(-2,3)$ D) $(3,2)$ — **Answer A.** B is CW.
4. $(2,3)$ reflected $y$-axis: A) $(-2,3)$ B) $(2,-3)$ C) $(3,2)$ D) $(-2,-3)$ — **Answer A.** B is $x$-axis; C is $y = x$.
5. $(2,3)$ enlarged $k = 2$ centre origin: A) $(4,6)$ B) $(3,5)$ C) $(2,3)$ D) $(6,4)$ — **Answer A.** B uses $k = 2$ as translation.
6. Perpendicular pair: A) $(2,3),(-3,2)$ B) $(2,3),(3,2)$ C) $(1,1),(2,2)$ D) $(2,0),(3,0)$ — **Answer A.** Dot zero. C parallel.
7. $\vec{AB}$, $A(2,3),B(6,7)$: A) $\binom{4}{4}$ B) $\binom{-4}{-4}$ C) $\binom{8}{10}$ D) $\binom{3}{3.5}$ — **Answer A.** End minus start. B reversed.
8. Translation $(2,3)$ by $\binom{1}{-2}$: A) $(3,1)$ B) $(1,5)$ C) $(3,5)$ D) $(2,1)$ — **Answer A.** Add components.
9. Angle $\binom{1}{0},\binom{1}{1}$: A) $45°$ B) $90°$ C) $135°$ D) $0°$ — **Answer A.** $\cos = 1/\sqrt2$. C is nose-to-tail exterior.
10. $180°$ rotation of $(2,3)$ origin: A) $(-2,-3)$ B) $(-3,2)$ C) $(3,2)$ D) $(2,-3)$ — **Answer A.** Negate both.

WAEC structured:

11. $\mathbf{a} = \binom{2}{3}$, $\mathbf{b} = \binom{-3}{2}$: dot + verdict + magnitudes. [4] — M1 dot setup; A1 $0$; A1 perpendicular; A1 $|\mathbf{a}| = |\mathbf{b}| = \sqrt{13}$.
12. $A(2,3),B(6,7)$: $\vec{AB}$, $|\vec{AB}|$, unit vector. [4] — M1 subtraction; A1 $\binom{4}{4}$; M1 root; A1 unit $\binom{1/\sqrt2}{1/\sqrt2}$.
13. Rotate $(4,5)$ $90°$ ACW about $(2,3)$. [5] — M1 $P-C$; M1 rotation formula; A1 $(-2,2)$; A1 $(0,5)$; A1 distance/angle verification.
14. Enlarge $P(2,3),Q(4,3),R(2,5)$, $k = 2$, centre $(1,1)$. [6] — M1 template; M1 each image (×3 → 3 marks total); A1 area $\times4$; A1 collinearity check.
15. Reflect $(2,3)$ in $y$-axis then rotate $90°$ ACW (origin). Single transformation? [5] — M1 first image; M1 second; A1 $(-3,-2)$; M1 matrix product/test; A1 equivalent rotation $180°$ about? verify: $(2,3)\to(-3,-2)$ is not pure rotation about origin ($180°$ gives $(-2,-3)$) — so state as composition / or identify correctly via matrices. (Accept "no single basic rotation; composition stated.")

Fill in the blank:

16. $\vec{BA} = $ ____ $\vec{AB}$. — **Answer: $-\vec{AB}$ (negative)**.
17. $(x,y) \xrightarrow{90°\text{ CW}} $ ____. — **Answer: $(y,-x)$**.
18. Enlargement $k = -1$ about $C$ is a ____. — **Answer: half-turn / point reflection in $C$**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | $\vec{AB} = \mathbf{a}-\mathbf{b}$ | End minus start | $\binom{4}{4}$ not $\binom{-4}{-4}$ |
| 2 | CW/ACW interchangeable | Opposite images | $(-3,2)$ vs $(3,-2)$ |
| 3 | Enlarge from origin always | From CENTRE $C$ | $P-C$ first |
| 4 | $\|\mathbf{a}+\mathbf{b}\| = $ sum | Root of summed squares | $\sqrt{29} \ne 5+4$ |
| 5 | $y = x$ vs $y = -x$ same | Signs differ | $(3,2)$ vs $(-3,-2)$ |
| 6 | Angle nose-to-tail | Tails together | $45°$ not $135°$ |
| 7 | Zero vector has angle | Degenerate, exclude | No direction |
| 8 | Two transformations commute | Order matters | Matrix $M_2M_1 \ne M_1M_2$ |
| 9 | $k = 1/2$ means shrink-word | Still "enlargement" | Describe with $k$ |

Revision checklist: [ ] End-minus-start [ ] Tails together for angles [ ] Dot-zero verified [ ] Direction word read twice [ ] $P-C$ shift for off-centre [ ] Rays from centre drawn [ ] Full description (type+numbers+pin) [ ] Order preserved [ ] Preservation checks (length/area).

Formula sheet box: $\vec{AB} = \mathbf{b}-\mathbf{a}$ · $|\mathbf{a}| = \sqrt{x^2+y^2}$ · $\hat{\mathbf{a}} = \mathbf{a}/|\mathbf{a}|$ · $\mathbf{a}\cdot\mathbf{b} = a_1b_1+a_2b_2 = |\mathbf{a}||\mathbf{b}|\cos\theta$ · $\perp \iff$ dot $0$ · ACW90 $(-y,x)$, CW90 $(y,-x)$, $180$ $(-x,-x$…$(-x,-y)$ · $P' = C+k(P-C)$ · area $\times k^2$.

Next-topic bridge: → `mth-matrices.md` — every reflection/rotation above IS a $2\times2$ matrix; matrix multiplication explains why transformation order matters, and inverses undo transformations.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $|\binom{3}{4}|$? — **$5$.**
2. $\binom{1}{2}\cdot\binom{3}{4}$? — **$11$.**
3. Unit of $\binom{3}{4}$? — **$\binom{3/5}{4/5}$.**
4. $(2,3)$ $90°$ ACW origin? — **$(-3,2)$.**
5. $(2,3)$ $90°$ CW origin? — **$(3,-2)$.**
6. $(2,3)$ $180°$ origin? — **$(-2,-3)$.**
7. $(2,3)$ reflect $y$-axis? — **$(-2,3)$.**
8. $(2,3)$ reflect $x$-axis? — **$(2,-3)$.**
9. $(2,3)$ reflect $y = x$? — **$(3,2)$.**
10. $\vec{AB}$ ($A(2,3),B(6,7)$)? — **$\binom{4}{4}$.**
11. $|\vec{AB}|$ above? — **$4\sqrt2$.**
12. Translate $(2,3)$ by $\binom{1}{-2}$? — **$(3,1)$.**
13. Angle $\binom{1}{0},\binom{1}{1}$? — **$45°$.**
14. Perpendicular test $(2,3),(-3,2)$? — **Dot $0$ → yes.**
15. Parallel test $(2,4),(1,2)$? — **Scalar $2$ → yes.**
16. Enlarge $(2,3)$, $k = 2$, centre origin? — **$(4,6)$.**
17. Enlarge $(2,3)$, $k = 2$, centre $(1,1)$? — **$(3,5)$.**
18. $k = -1$ about $C$ is? — **Half-turn in $C$.**
19. $\vec{BA}$ vs $\vec{AB}$? — **Negative.**
20. $(x,y)\xrightarrow{90°CW}$? — **$(y,-x)$.**
21. Area scale for $k = 2$? — **$4\times$.**
22. Midpoint via vectors ($A,B$)? — **$(\mathbf{a}+\mathbf{b})/2$.**
23. Zero vector angle? — **Undefined (degenerate, exclude).**
24. Reflect then translate vs translate then reflect? — **Different (order matters).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Column-vector equations ($\binom{2}{3}+X = \binom{5}{1} \Rightarrow X = \binom{3}{-2}$).
2. Parallel proofs via scalar multiples in geometry (midpoint theorem vectors).
3. Angle in 3D-flavoured ($2$-D only in syllabus — flag out-of-scope).
4. Rotation $270°$ ACW (= $90°$ CW): $(x,y)\to(y,-x)$.
5. Reflection in $y = -x$: $(x,y)\to(-y,-x)$.
6. Enlargement with fractional $k = 1/2$ (shrink, still "enlargement").
7. Negative $k$ through centre (image flips side).
8. Successive translations add vectors ($\binom{1}{2}$ then $\binom{3}{-1} = \binom{4}{1}$).
9. Successive reflections in parallel lines = translation (double gap).
10. Successive reflections in intersecting lines = rotation (double angle).
11. "Describe fully" 3-part answers (type + numbers + centre/mirror).
12. Invariant-point hunts (which points stay? solve $T(P) = P$).

## 14. Appendix C — Speed Sheet + Cross Links

- END-minus-START; tails-together for angles; dot-zero = square.
- ACW90 $(-y,x)$; CW90 $(y,-x)$; $180$ negate both.
- Off-centre: SHIFT ($-C$), SPIN/SCALE, SHIFT-BACK ($+C$).
- Rays from centre for enlargements; $P-C$ written every time.
- Verify: lengths preserved (rotation/reflection), dot-zero (perp).
- Cross links: transformation matrices (matrices lesson); components → bearings Eastings/Northings; position vectors → coordinate geometry; velocity vectors → kinematics (calculus).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Column equation: $\binom{2}{3}+X = \binom{5}{1}$; then $|X|$ and unit. $X = \binom{3}{-2}$ [M1][A1]. $|X| = \sqrt{13}$ [A1]. Unit $\binom{3/\sqrt{13}}{-2/\sqrt{13}}$ [A1]. Lesson: vectors solve like numbers, magnitude roots.
2. Prove midpoint-theorem via vectors (segment joining midpoints ∥ third side, half). Let $M,N$ midpoints: $\vec{MN} = \tfrac12(\mathbf{b}+\mathbf{c})-\tfrac12(\mathbf{a}+\mathbf{b})$? Standard: $M$ on $AB$, $N$ on $AC$: $\vec{MN} = \tfrac12\vec{BC}$ [M1][M1][A1][A1]. Lesson: position-vector algebra proves geometry.
3. Rotation $270°$ ACW of $(2,3)$ about origin. $= 90°$ CW: $(y,-x) = (3,-2)$ [M1][A1]. Verify $|r|$ preserved ($\sqrt{13}$) [A1]. Matrix $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ check [A1]. Lesson: big angles reduce ($270 = -90$).
4. Reflection in $y = -x$: $(2,3)$ and matrix. Rule $(x,y)\to(-y,-x)$: $(-3,-2)$ [M1][A1]. Matrix $\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$ [A1]. Verify twice-applied $= I$ [A1]. Lesson: $y = x$ vs $y = -x$ sign discipline.
5. Enlarge with $k = -2$, centre $(1,1)$: image of $(2,3)$. $P-C = \binom{1}{2}$ [M1]. $\times(-2) = \binom{-2}{-4}$ [M1]. $P' = (-1,-3)$ [A1]. Check $|CP'| = 2|CP|$ opposite ray [A1]. Lesson: negative $k$ shoots through the lamp.

## 16. Exam-Day One-Page Recall

- End-minus-start; tails-together; dot-zero ⟺ square corner.
- ACW $(-y,x)$ / CW $(y,-x)$ / $180$ negate; direction word read twice.
- Off-centre shift-spin-shiftback; rays from $C$; $P-C$ always written.
- Full description: type + numbers + pin; order preserved ($M_2M_1$).
- Preservation: lengths (rotation/reflection), area $\times k^2$ (enlarge).

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) vector arithmetic/magnitude (3) + (b) dot product/angle (4) + (c) single transformation (3) + (d) off-centre/combined (5).
- JAMB pattern: dot-zero MCQ + ACW-vs-CW MCQ + reflection-line MCQ + scale-factor MCQ.
- Marks hide in: end-minus-start line (1), tails-together arc (1), $P-C$ shift (1), rule-per-arrow (1–2), preservation check (1).
- Time split (12 marks): vectors 3 min, dot/angle 3, basic images 3, hard centre 3.
- If image looks wrong: check DISTANCE from centre (rotation/enlarge) and RAY (enlarge) — off-ray/ring means centre error.
- Final 10: (1) end−start? (2) tails together? (3) dot computed? (4) direction word? (5) $P-C$ written? (6) rays drawn? (7) full description? (8) order kept? (9) lengths preserved? (10) area $\times k^2$?
