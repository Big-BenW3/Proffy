---
topic_id: mth-coordinate-geometry
title: Coordinate Geometry - Lines and Circles
level: SS2 › Geometry
prerequisites: [linear-quadratic-equations, plane-geometry-circles, Pythagoras]
learning_outcomes:
  - Find midpoint, distance, gradient and equations of lines
  - Identify parallel/perpendicular lines; solve line-pair problems
  - Write and interpret circle equations (centre-radius form)
---

# Coordinate Geometry - Lines and Circles

## 1. Hook — Why It Matters (WAEC 6–8 Marks + JAMB 3 Yearly)

Coordinate geometry is WAEC's most predictable geometry bank: midpoint/distance/gradient (3 marks), line equation through points (3 marks), parallel/perpendicular conditions (2–3 marks), circle centre-radius (3 marks) — 10+ marks when combined. JAMB asks ~3 yearly. Examiner complaints: "perpendicular gradient was taken as negative instead of negative reciprocal," "circle centre signs were copied directly," and "distance formula dropped the square root." Fixed below.

Nigerian uses: (a) Surveying — plot boundaries from beacon coordinates; distance between pillars is Pythagoras. (b) Ride-hailing — fare scales with straight-line distance; ETA with gradient (speed). (c) Construction — perpendicular walls ($m_1m_2 = -1$); circular tanks $(x-h)^2+(y-k)^2 = r^2$. (d) Football — shot angle from coordinates; keeper positioning at midpoints.

Target: distance/midpoint/gradient in 45 s, any line equation in 60 s, circle facts (centre, radius, point-on?) in 60 s.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Coordinates $(x,y)$ | Estate address: street then house number | Ordered pair locating a point; $x$ horizontal, $y$ vertical | $A(2,3)$: 2 across, 3 up |
| 2 | Distance $d$ | Crow-flight between two houses | $d = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ | $(0,0)$–$(3,4)$: 5 |
| 3 | Midpoint $M$ | Halfway meeting point | $M = \left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$ | $(2,4),(6,8) \to (4,6)$ |
| 4 | Gradient $m$ | Steepness of the street | $m = \frac{y_2-y_1}{x_2-x_1} = \frac{\Delta y}{\Delta x}$ | $(0,0),(2,6)$: $m = 3$ |
| 5 | Intercept $c$ | Where the road crosses the main junction | $c = y$-value at $x = 0$ in $y = mx+c$ | $y = 3x+2$: $c = 2$ |
| 6 | Line equation forms | Same person, different clothes | $y = mx+c$; $y-y_1 = m(x-x_1)$; $ax+by+c = 0$ | Through $(1,2)$, $m = 3$: $y = 3x-1$ |
| 7 | Parallel lines | Railway tracks — never meet | Same gradient: $m_1 = m_2$ | $y = 2x+1 \parallel y = 2x-5$ |
| 8 | Perpendicular lines | Crossroads at perfect square corner | $m_1m_2 = -1$ ($m_2 = -1/m_1$); vertical↔horizontal | $m = 2 \perp m = -1/2$ |
| 9 | Circle (centre-radius) | Rope-and-peg tracing | $(x-h)^2+(y-k)^2 = r^2$, centre $(h,k)$, radius $r$ | $(x-2)^2+(y+3)^2 = 16$: $(2,-3)$, $r = 4$ |
| 10 | General circle form | Circle wearing a disguise | $x^2+y^2+2gx+2fy+c = 0$: centre $(-g,-f)$, $r = \sqrt{g^2+f^2-c}$ | $2g = -4 \Rightarrow h = 2$ |
| 11 | Collinear | Three people on one straight queue | Points on one line: equal gradients pairwise | $AB$ slope $=$ $BC$ slope |
| 12 | Locus reading | "All houses 5 km from the tower" | Set of points satisfying a condition; circle = constant distance | $\|PA\| = 5$ is a circle |

Memory anchor: "Distance = Pythagoras in disguise. Midpoint = Average each. Perpendicular = Flip and Negate ($2/3 \to -3/2$). Circle centre = OPPOSITE signs of $(x-h)$."

## 3. Concept 1 — Distance, Midpoint, Gradient (The Pythagoras Trio)

Intuition: distance is the hypotenuse of the $(\Delta x,\Delta y)$ right triangle; midpoint averages each street separately; gradient is rise-over-run.

Distance derivation — points $A(2,3)$, $B(6,7)$: $\Delta x = 4$, $\Delta y = 4$: $d = \sqrt{16+16} = \sqrt{32} = 4\sqrt2$. Show squares: $(x_2-x_1)^2+(y_2-y_1)^2$ then root — never "root then square."

Midpoint: $M = ((2+6)/2,(3+7)/2) = (4,5)$. Verify: $AM = \sqrt{8} = MB$ ✓.

Gradient: $m = (7-3)/(6-2) = 1$ — line at 45°. Sign logic: rising left→right $m > 0$; falling $m < 0$; flat $m = 0$; vertical undefined (division by zero — say so explicitly, it earns marks).

3-4-5 spotting: $(0,0)$ to $(3,4)$ is 5 — no calculator. $(1,2)$ to $(4,6)$: $\Delta = (3,4)$ → 5 again. WAEC plants triples; JAMB too.

Nigerian examples: (1) Survey beacons 300 m east, 400 m north apart: $d = 500$ m of fencing. (2) Meeting point between Yaba $(2,3)$ and Ikeja $(6,7)$ grid: midpoint $(4,5)$ — fair rendezvous.

Memory trick: "D-M-G: Distance needs SQUARES then ROOT; Midpoint MEANS average; Gradient GOES up-over-across." Order $(x_2-x_1)$ consistently — mixing gives sign flips.

JAMB trap warning: distance options $32$ vs $4\sqrt2$ vs $\sqrt{32}$ — all equal values, but "simplest surd form" demands $4\sqrt2$. And midpoint $(4,5)$ vs $(5,4)$ swap — JAMB lists it; average $x$'s for $x$.

## 4. Concept 2 — Equations of Lines (All Forms, All Conditions)

Intuition: a line needs a point + a direction (gradient) — like giving a danfo driver a landmark and a heading.

Point-gradient form: through $(x_1,y_1)$ with gradient $m$: $y-y_1 = m(x-x_1)$. Through $(1,2)$, $m = 3$: $y-2 = 3(x-1) \Rightarrow y = 3x-1$.

Two-point form: $A(2,3)$, $B(6,7)$: $m = 1$; $y-3 = 1(x-2) \Rightarrow y = x+1$. Verify $B$: $7 = 7$ ✓ — always check the unused point.

General form $ax+by+c = 0$: $y = x+1 \Rightarrow x-y+1 = 0$. Intercepts: $x = 0 \Rightarrow y = 1$; $y = 0 \Rightarrow x = -1$.

Parallel: through $(0,0)$ parallel to $y = 2x+1$: same $m = 2$: $y = 2x$. Perpendicular: through $(0,0)$ perpendicular to $y = 2x+1$: $m = -1/2$: $y = -x/2$. Verify product: $2\times(-1/2) = -1$ ✓.

Collinearity: $A(1,2),B(3,6),C(5,10)$: $m_{AB} = 2$, $m_{BC} = 2$ → collinear. Or area-of-triangle $= 0$ method.

Nigerian examples: (1) Road through roundabout $(2,1)$ parallel to existing $3x-y = 4$ ($m = 3$): $y-1 = 3(x-2) \Rightarrow y = 3x-5$. (2) Fence perpendicular to a wall of gradient $2/3$: use $m = -3/2$.

Memory trick: "Point + Slope = Plug into $y-y_1 = m(x-x_1)$. Parallel = Photocopy $m$. Perpendicular = Flip-and-negate ($a/b \to -b/a$)."

JAMB trap warning: perpendicular to $y = 2x+1$ is $m = -1/2$, NOT $m = -2$ (negation without reciprocal — the #1 error). And horizontal $y = 5$ ($m = 0$) is perpendicular to vertical $x = 3$ (undefined) — JAMB tests this edge; state it in words.

## 5. Concept 3 — Circles: Centre-Radius, General Form, Point Tests

Intuition: circle = "all points exactly $r$ from centre" — the equation is Pythagoras with the centre subtracted.

Centre-radius: centre $(2,-3)$, radius 4: $(x-2)^2+(y+3)^2 = 16$. Note $(y-(-3)) = (y+3)$ — sign trap. Expand check: $x^2-4x+4+y^2+6y+9 = 16 \Rightarrow x^2+y^2-4x+6y-3 = 0$.

General→centre: $x^2+y^2-4x+6y-3 = 0$: $2g = -4 \Rightarrow g = -2$, centre $x = -g = 2$; $2f = 6 \Rightarrow f = 3$, centre $y = -f = -3$; $r = \sqrt{g^2+f^2-c} = \sqrt{4+9+3} = 4$. Centre $(2,-3)$, $r = 4$ ✓ matches.

Point-on-circle test: is $(6,-3)$ on it? $(6-2)^2+0 = 16$ ✓ on. $(2,1)$? $0+16 = 16$ ✓ on. $(0,0)$? $4+9 = 13 < 16$ inside. Compare LHS to $r^2$: $=$ on, $<$ inside, $>$ outside.

Tangent/normal flavour (SS3 preview, WAEC essay extensions): radius to point of contact is perpendicular to tangent — reuse $m_1m_2 = -1$.

Nigerian examples: (1) Water tank centre $(2,-3)$ radius 4 m: capacity from $r$; paint from circumference $2\pi r$. (2) Telecom mast: "within 4 km of $(2,-3)$" is the inequality $(x-2)^2+(y+3)^2 \le 16$.

Memory trick: "Centre = OPPOSITE of what's inside the brackets: $(x-2) \to h = +2$; $(y+3) \to k = -3$." "General form: HALVE the $x$-coefficient and NEGATE for $h$."

JAMB trap warning: copying centre as $(-2,3)$ (same signs as expanded form) — the classic. Always rewrite in $(x-h)^2$ form mentally. And radius $r^2 = 16 \Rightarrow r = 4$ (lengths positive; $r = -4$ rejected).

## 6. Concept 4 — Line-Pair Problems, Intercepts and Exam Hybrids

Intuition: two lines give intersection (solve simultaneously), angle (gradients), and area (with axes) — one diagram, three payoffs.

Intersection: $y = 2x+1$ and $y = -x+4$: $2x+1 = -x+4 \Rightarrow 3x = 3 \Rightarrow x = 1$, $y = 3$. Verify both ✓. (This IS simultaneous equations geometrically — link to linear lesson.)

Intercepts & area: line $2x+3y = 12$: $x$-intercept $(6,0)$, $y$-intercept $(0,4)$; triangle area $= \tfrac12(6)(4) = 12$ sq units. WAEC 3-marker.

Perpendicular bisector (hybrid favourite): of $A(2,3),B(6,7)$: midpoint $(4,5)$; $AB$ gradient $1$ → bisector gradient $-1$: $y-5 = -1(x-4) \Rightarrow y = -x+9$.

Parallel/perpendicular identification drill: $3x+2y = 6 \Rightarrow y = -\tfrac32x+3$ ($m = -3/2$). Parallel: any $m = -3/2$. Perpendicular: $m = 2/3$.

Nigerian examples: (1) Two delivery routes $y = 2x+1$, $y = -x+4$ meet at $(1,3)$ — optimal handoff point. (2) Plot corners $(0,0),(6,0),(0,4)$: hypotenuse $=\sqrt{52} = 2\sqrt{13}$; area $12$.

Memory trick: "Intersection = Solve together. Bisector = Midpoint + Flip-gradient. Area with axes = half the intercept rectangle."

JAMB trap warning: "perpendicular bisector" needs BOTH midpoint AND perpendicular gradient — options give midpoint-only lines and gradient-only lines as separate traps. Check both properties.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** $A(2,3),B(6,7)$: distance + midpoint. $\Delta = (4,4)$ [M1]; $d = \sqrt{32} = 4\sqrt2$ [A1]; $M = (4,5)$ [A1]. Wrong path: $\sqrt{16}+\sqrt{16} = 8$ (root of sum ≠ sum of roots).

**Example 2 (easy):** Line through $(1,2)$, $m = 3$. $y-2 = 3(x-1)$ [M1]; $y = 3x-1$ [A1]. Check $(1,2)$ ✓. Wrong path: $y = 3x+2$ (using point as intercept).

**Example 3 (medium):** $A(2,3),B(6,7)$ line + parallel/perpendicular through origin. $m = 1$ [M1]; $y = x+1$ [A1]; parallel $y = x$ [A1]; perpendicular $y = -x$ [A1]. Wrong path: perpendicular $y = -1$… or $m = -1$ applied to wrong form. Verify $1\times(-1) = -1$ ✓.

**Example 4 (medium):** Circle centre $(2,-3)$, $r = 4$: equation + test $(6,-3)$. $(x-2)^2+(y+3)^2 = 16$ [M1][A1]; substitute: $16 = 16$ on ✓ [A1]. Wrong path: $(x+2)^2+(y-3)^2$ (sign copy).

**Example 5 (hard / WAEC essay):** $x^2+y^2-4x+6y-3 = 0$: find centre, radius; test $(2,1)$. $g = -2,f = 3$ [M1]; centre $(2,-3)$ [A1]; $r = \sqrt{4+9+3} = 4$ [M1][A1]; $(2,1)$: $0+16 = 16$ on ✓ [A1]. Wrong path: centre $(-2,3)$, $r = \sqrt{16} = \pm4$.

**Example 6 (hard / WAEC essay):** Perpendicular bisector of $A(2,3),B(6,7)$. Midpoint $(4,5)$ [M1]; $m_{AB} = 1$, bisector $m = -1$ [M1]; $y-5 = -(x-4)$ [M1]; $y = -x+9$ [A1]; verify midpoint satisfies + product $-1$ [A1]. Wrong path: through $A$ instead of midpoint, or gradient $1$ reused.

## 8. Diagrams

```diagram
[
  {"type": "coordinate_grid", "x": 250, "y": 250, "label": "A(2,3) B(6,7) right triangle dx=4 dy=4"},
  {"type": "arrow", "x": 550, "y": 250, "label": "d=sqrt(32)=4sqrt2"},
  {"type": "box", "x": 800, "y": 250, "label": "M=(4,5) m=1"},
  {"type": "coordinate_grid", "x": 250, "y": 520, "label": "circle centre (2,-3) r=4"},
  {"type": "circle", "x": 600, "y": 520, "label": "(x-2)^2+(y+3)^2=16"},
  {"type": "box", "x": 850, "y": 520, "label": "test: 6,-3 ON; 0,0 IN"}
]
```

*Caption — Pythagoras trio on grid (top) and circle test (bottom). Students must draw the $\Delta x,\Delta y$ legs and mark the centre with opposite-sign care.*

```diagram
[
  {"type": "coordinate_grid", "x": 200, "y": 300, "label": "y=2x+1 and y=-x+4 cross (1,3)"},
  {"type": "arrow", "x": 550, "y": 300, "label": "solve together"},
  {"type": "box", "x": 780, "y": 300, "label": "(1,3) verify both"}
]
```

*Caption — Intersection as simultaneous solution. Both lines labelled with equations; crossing coordinates checked in each.*

```diagram
[
  {"type": "coordinate_grid", "x": 200, "y": 300, "label": "AB (2,3)-(6,7) midpoint (4,5)"},
  {"type": "arrow", "x": 550, "y": 300, "label": "m=1 -> perp m=-1"},
  {"type": "box", "x": 790, "y": 300, "label": "bisector y=-x+9"}
]
```

*Caption — Perpendicular-bisector construction: midpoint dot plus gradient flip. What to label for full marks: midpoint coordinates, both gradients with product $-1$, and the final equation — markers split M1 across these three.*

What to label for full marks: $\Delta x,\Delta y$ legs, squares-then-root line, midpoint averages, gradient fraction, centre with sign explanation, test verdict (ON/IN/OUT).

## 9. Solved Demo Exam Room

**WAEC essay (timed 8 minutes):** *"Given $A(2,3)$, $B(6,7)$: (a) distance $AB$ (b) midpoint (c) equation of $AB$ (d) perpendicular bisector."* Minute 0–2: (a) $\Delta(4,4)$, $d = 4\sqrt2$ [M1][A1]. Minute 2–3: (b) $(4,5)$ [A1]. Minute 3–5: (c) $m = 1$, $y = x+1$ [M1][A1]. Minute 5–8: (d) bisector $y = -x+9$ [M1][M1][A1]. Verify everything in margin. Wrong-path autopsy: root-sum split, $(5,4)$ swap, sign-copied centre (for circle parts), negation-without-reciprocal. Speed shortcut: spot $\Delta = (4,4)$ → 45° line, $m = 1$, $d = 4\sqrt2$ in one glance.

**JAMB MCQ 1:** *"Gradient of line perpendicular to $y = 2x+1$: A) $-1/2$ B) $-2$ C) $2$ D) $1/2$."* Kill logic: C parallels; B negates without flipping; D flips without negating. Live: flip-and-negate → A.

**JAMB MCQ 2:** *"Centre of $(x-2)^2+(y+3)^2 = 16$: A) $(2,-3)$ B) $(-2,3)$ C) $(2,3)$ D) $(-2,-3)$."* Kill logic: B copies expanded signs; C/D half-flips. Live: opposite of bracket contents → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. Distance $(0,0)$–$(3,4)$: A) 5 B) 7 C) 25 D) $\sqrt7$ — **Answer A.** Triple. C forgets root.
2. Midpoint $(2,4),(6,8)$: A) $(4,6)$ B) $(6,4)$ C) $(8,12)$ D) $(3,5)$ — **Answer A.** Average each. C sums.
3. Gradient $(0,0),(2,6)$: A) 3 B) 1/3 C) 6 D) 2 — **Answer A.** $6/2$.
4. Line $(1,2)$, $m = 3$: A) $y = 3x-1$ B) $y = 3x+2$ C) $y = 3x+1$ D) $y = x+2$ — **Answer A.** $2-3 = -1$.
5. Perpendicular to $y = 2x+1$: A) $m = -1/2$ B) $m = -2$ C) $m = 2$ D) $m = 1/2$ — **Answer A.** Flip + negate.
6. Centre $(x-2)^2+(y+3)^2 = 16$: A) $(2,-3)$ B) $(-2,3)$ C) $(2,3)$ D) $(-2,-3)$ — **Answer A.** Opposite signs.
7. Radius above: A) 4 B) 16 C) $\pm4$ D) 8 — **Answer A.** $\sqrt{16}$, positive.
8. Lines $y = 2x+1$, $y = -x+4$ meet at: A) $(1,3)$ B) $(3,1)$ C) $(2,5)$ D) $(0,4)$ — **Answer A.** $3x = 3$. B is swap.
9. $A(1,2),B(3,6),C(5,10)$ are: A) collinear B) triangle C) perpendicular D) parallel — **Answer A.** Slopes both 2.
10. $x^2+y^2-4x+6y-3 = 0$ radius: A) 4 B) 16 C) $\sqrt3$ D) 5 — **Answer A.** $\sqrt{4+9+3}$.

WAEC structured:

11. $A(2,3),B(6,7)$: distance, midpoint, equation. [6] — M1 deltas; A1 $4\sqrt2$; A1 $(4,5)$; M1 $m = 1$; M1 point-gradient; A1 $y = x+1$.
12. Line through $(0,0)$ parallel and perpendicular to $y = 2x+1$. [4] — M1 $m = 2$ parallel; A1 $y = 2x$; M1 $m = -1/2$; A1 $y = -x/2$.
13. Circle centre $(2,-3)$, $r = 4$: equation; test $(6,-3)$, $(0,0)$. [5] — M1 form; A1 equation; M1 substitution; A1 on; A1 inside ($13<16$).
14. $x^2+y^2-4x+6y-3 = 0$: centre + radius. [4] — M1 $g,f$; A1 centre $(2,-3)$; M1 root formula; A1 $r = 4$.
15. Perpendicular bisector of $A(2,3),B(6,7)$. [5] — M1 midpoint; M1 gradients; M1 equation setup; A1 $y = -x+9$; A1 verification.

Fill in the blank:

16. $m_1m_2 = $ ____ for perpendicular lines. — **Answer: $-1$**.
17. Centre of $x^2+y^2+2gx+2fy+c = 0$ is (____, ____). — **Answer: $(-g,-f)$**.
18. Distance $(1,2)$–$(4,6)$ is ____. — **Answer: $5$ ($\Delta = 3,4$)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | $\sqrt{a^2+b^2} = a+b$ | Root the SUM | $\sqrt{32} = 4\sqrt2$, not 8 |
| 2 | Midpoint $(5,4)$ for $(4,5)$ | $x$'s → $x$ | Average separately |
| 3 | Perpendicular $m = -2$ for $m = 2$ | Reciprocate: $-1/2$ | $2\times(-1/2) = -1$ |
| 4 | Centre $(-2,3)$ | Opposite of brackets | $(x-2) \to +2$ |
| 5 | Radius $\pm4$ | Lengths positive | $r = 4$ |
| 6 | $d = 32$ (no root) | Root last | $d = \sqrt{32}$ |
| 7 | Parallel = same intercept | Same GRADIENT | $c$ differs |
| 8 | Bisector through $A$ | Through MIDPOINT | $(4,5)$ not $(2,3)$ |
| 9 | Vertical gradient $= 0$ | Undefined; horizontal $= 0$ | $x = 3$ undefined |

Revision checklist: [ ] $\Delta x,\Delta y$ labelled [ ] Squares-then-root [ ] Midpoint averaged separately [ ] Point-gradient form [ ] Unused point checked [ ] Flip-and-negate verified ($-1$) [ ] Centre opposite signs [ ] $r = +\sqrt{}$ [ ] ON/IN/OUT verdict.

Formula sheet box: $d = \sqrt{\Delta x^2+\Delta y^2}$ · $M = (\bar x,\bar y)$ · $m = \Delta y/\Delta x$ · $y-y_1 = m(x-x_1)$ · $m_1 = m_2$ (∥) · $m_1m_2 = -1$ (⊥) · $(x-h)^2+(y-k)^2 = r^2$ · centre $(-g,-f)$, $r = \sqrt{g^2+f^2-c}$.

Next-topic bridge: → `mth-vectors-transformations.md` — position vectors ARE coordinates with arrows; gradient becomes direction vector and perpendicular gradients become zero dot-products.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. Distance $(0,0)$–$(3,4)$? — **$5$.**
2. Distance $(1,2)$–$(4,6)$? — **$5$.**
3. Midpoint $(2,4),(6,8)$? — **$(4,6)$.**
4. Gradient $(0,0),(2,6)$? — **$3$.**
5. Line through $(1,2)$, $m = 3$? — **$y = 3x-1$.**
6. Gradient of $3x+2y = 6$? — **$-3/2$.**
7. Parallel to $y = 2x+1$ through origin? — **$y = 2x$.**
8. Perpendicular to $y = 2x+1$? — **$m = -1/2$.**
9. Centre $(x-2)^2+(y+3)^2 = 16$? — **$(2,-3)$.**
10. Radius above? — **$4$.**
11. $(6,-3)$ on/inside? — **ON ($16 = 16$).**
12. $(0,0)$ vs above circle? — **Inside ($13<16$).**
13. $x^2+y^2-4x+6y-3 = 0$ centre? — **$(2,-3)$.**
14. Radius above? — **$\sqrt{4+9+3} = 4$.**
15. $m_1m_2$ for perpendicular? — **$-1$.**
16. Intersection $y = 2x+1$, $y = -x+4$? — **$(1,3)$.**
17. $A(1,2),B(3,6),C(5,10)$? — **Collinear (slopes 2, 2).**
18. $x$-intercept of $2x+3y = 12$? — **$(6,0)$.**
19. Triangle area with axes (above)? — **$12$.**
20. Bisector of $A(2,3),B(6,7)$? — **$y = -x+9$.**
21. Vertical line gradient? — **Undefined.**
22. Horizontal line gradient? — **$0$.**
23. $2x+3$, $x$ from $y$? — **N/A drill: line through $(0,3)$, $m = 2$.**
24. Point $(2,1)$ on $x^2+y^2-4x+6y-3 = 0$? test — **$4+1-8+6-3 = 0$ ✓ ON.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Ratio division of segment (internal $2:1$: $\frac{1\cdot x_2+2\cdot x_1}{3}$ — weight OPPOSITE).
2. External division (directed segments) as extension.
3. Foot of perpendicular from point to line (solve line + perp through point).
4. Image of point in a line (double the foot vector).
5. Angle between lines via $\tan\theta = |\frac{m_2-m_1}{1+m_1m_2}|$.
6. Parallel line through a point NOT origin (full point-gradient form).
7. Circle through 3 points (general form, solve $g,f,c$).
8. Tangent to circle at a point (radius gradient → perp gradient → line).
9. Chord length of line cutting circle (substitute, quadratic, distance between roots).
10. Locus $|PA| = 2|PB|$ (Apollonius circle) as extension.
11. "Show lines concurrent" (third passes through intersection of first two).
12. Distance from point to line formula ($\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$) for verification.

## 14. Appendix C — Speed Sheet + Cross Links

- Spot triples in $\Delta x,\Delta y$ (3-4-5 radar).
- $y-y_1 = m(x-x_1)$ default; verify with the UNUSED point.
- Flip-and-negate: $a/b \to -b/a$; check product $-1$.
- Circle: opposite-sign centre; $r = +\sqrt{}$.
- ON/IN/OUT verdict by comparison with $r^2$.
- Cross links: gradients → differentiation ($dy/dx$); perpendicular → dot product (vectors); circles → locii (construction) and completing square (quadratics: $(x-2)^2$ form).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Ratio-divide $AB$ ($A(2,3),B(6,7)$) internally $2:1$. Weights opposite: $P = \frac{1\cdot B+2\cdot A}{3}$? Careful: nearer $B$: $P = \frac{1(6)+2(2)}{3},\frac{1(7)+2(3)}{3} = (\tfrac{10}{3},\tfrac{13}{3})$ [M1][M1][A1]. Check collinear + ratio $AP:PB = 2:1$ via distances [A1]. Lesson: weight by the FAR endpoint.
2. Circle through $(0,0),(6,0),(0,4)$: find centre + radius. General form: $c = 0$ (origin) [M1]. $36+6(2g) = 0 \Rightarrow g = -3$; $16+4(2f) = 0 \Rightarrow f = -2$ [M1][M1]. Centre $(3,2)$, $r = \sqrt{9+4} = \sqrt{13}$ [A1][A1]. Lesson: origin-on-circle kills $c$ instantly.
3. Tangent to $(x-2)^2+(y+3)^2 = 16$ at $(6,-3)$. Radius gradient: $(-3+3)/(6-2) = 0$ (horizontal) [M1]. Tangent vertical: $x = 6$ [M1][A1]. Verify $(6,-3)$ on circle ✓ [A1]. Lesson: radius then flip; horizontal↔vertical edge.
4. Show $y = x+1$ is tangent to $x^2+y^2 = 25$? No: gives 2 points (done earlier). Instead find tangent at $(3,4)$. Radius $m = 4/3$ [M1]. Tangent $m = -3/4$: $y-4 = -\tfrac34(x-3)$ [M1][A1]. $3x+4y = 25$ [A1]. Lesson: tangent form $xx_0+yy_0 = r^2$ for origin circles.
5. Angle between $y = 2x+1$ and $y = -x+4$. $\tan\theta = |\frac{-1-2}{1+(2)(-1)}| = |\frac{-3}{-1}| = 3$ [M1][M1]. $\theta \approx 71.6°$ [A1]. Check acute (<90) ✓ [A1]. Lesson: formula handles all non-perpendicular pairs.

## 16. Exam-Day One-Page Recall

- $\Delta x,\Delta y$ legs; squares-then-root; $M$ averaged; $m = \Delta y/\Delta x$.
- Point-gradient default; unused point verifies; parallel copies $m$.
- Flip-and-negate with product-check; vertical↔horizontal stated.
- Circle: opposite-sign centre, $r = +\sqrt{}$; ON/IN/OUT by $r^2$.
- Bisector: midpoint + flip-gradient; describe with equation.

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) distance/midpoint (3) + (b) line equation (3) + (c) parallel/perpendicular (3) + (d) circle facts (3–4).
- JAMB pattern: gradient-flip MCQ + centre-sign MCQ + one intersection (solve-together) MCQ.
- Marks hide in: $\Delta$ legs drawn (1), squares-then-root line (1), $a,b,c$–style $m$-statement (1), centre sign explanation (1), ON/IN/OUT verdict (1).
- Time split (12 marks): trio 3 min, line 3, perp/flip 2, circle 3, verify 1.
- If algebra explodes: check $\Delta x,\Delta y$ first — 70% of errors are subtraction slips.
- Final 10: (1) legs labelled? (2) root last? (3) midpoint averaged? (4) unused point checked? (5) product $=-1$? (6) centre opposite-sign? (7) $r=+\sqrt{}$? (8) verdict ON/IN/OUT? (9) 3-figure bearings (if any)? (10) units?

## 18. Margin Notes (Wisdom From Marking Schemes)

- A correct diagram with wrong arithmetic still banks 60% of geometry marks — draw FIRST, compute second.
- State every formula before substituting ($m = \Delta y/\Delta x = \ldots$); the formula line is insured M1.
- Copy coordinates digit-by-digit into $\Delta$ brackets; most "concept errors" are transcription slips.
- End every circle answer with centre + radius + verdict — the examiner's checklist, satisfied in one line.
