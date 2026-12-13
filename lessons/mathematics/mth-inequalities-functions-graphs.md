---
topic_id: mth-inequalities-functions-graphs
title: Inequalities, Functions and Graphs
level: SS2 › Algebraic Processes
prerequisites: [linear-quadratic-equations, coordinate-basics]
learning_outcomes:
  - Solve linear and quadratic inequalities, represent solution sets on number lines
  - Evaluate functions, find inverses and composites, identify domain/range
  - Draw and interpret linear/quadratic graphs, read roots and gradients
---

# Inequalities, Functions and Graphs

## 1. Hook — Why It Matters (WAEC Shading + JAMB Functions 3–4 Yearly)

WAEC loves "show the region satisfying…" (treasure-hunt shading, 5–6 marks) and quadratic-graph reading (roots, turning point, gradient); JAMB asks 3–4 yearly on domain/range, inverse and composite functions. Examiner complaints: "inequality sign was not reversed on division by a negative," "rejected region was shaded instead of wanted," and "domain excluded values were included." All three die here.

Nigerian uses: (a) Business — "profit at least ₦50k" is $R-C \ge 50000$. (b) Betting — "at most 3 goals" is $g \le 3$. (c) JAMB cut-off — "≥ 200 to qualify" is an inequality boundary. (d) POS charges — tiered fees are piecewise functions. (e) Construction — "beam holds if load ≤ capacity" is domain restriction.

Target: solve any linear/quadratic inequality with number-line proof, invert and compose functions blindfolded, and shade WAEC regions exactly.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Inequality | "At least this many meat pieces" — a minimum, not exact | Statement with $<,>,\le,\ge$; solution is a SET | $x > 3$ means $\{4,5,\ldots\}$ (integers) |
| 2 | Solution set | All children tall enough for the ride | Values satisfying the inequality; shown on number line | $2 \le x < 5$ |
| 3 | Flip rule | See-saw: push down one side, other rises | Multiplying/dividing by a negative REVERSES the sign | $-2x > 6 \Rightarrow x < -3$ |
| 4 | Quadratic inequality | The ball is ABOVE the ground between two landing spots | $ax^2+bx+c \gtrless 0$; solve via roots + sign chart/parabola | $x^2-5x+6 > 0 \Rightarrow x<2$ or $x>3$ |
| 5 | Number line | A road with the allowed stretch painted | Diagram: open circle for $</>$, filled for $\le/\ge$ | $\circ$ at 3 with arrow right $= x>3$ |
| 6 | Function $f:x\mapsto$ | A machine: groundnut in, kulikuli out | Rule assigning each domain $x$ exactly one $f(x)$ | $f(x) = 2x+3$: $f(4) = 11$ |
| 7 | Domain / range | Allowed ingredients / possible dishes | Domain: valid inputs; range: achievable outputs | $f(x) = 1/(x-2)$: $x\ne2$; $f\ne0$ |
| 8 | Inverse $f^{-1}$ | Reverse gear — kulikuli back to groundnut | $f^{-1}$ undoes $f$: $f^{-1}(y) = x \iff f(x) = y$ | $f = 2x+3 \Rightarrow f^{-1} = (x-3)/2$ |
| 9 | Composite $fg$ | Two machines bolted together | $fg(x) = f(g(x))$ — apply $g$ FIRST | $f = x^2$, $g = x+1$: $fg = (x+1)^2$ |
| 10 | Gradient | Steepness of the hill | $m = \frac{\Delta y}{\Delta x}$; tangent slope at a point | $y = 3x+2$: gradient 3 |
| 11 | Turning point | Top of the hill / bottom of the valley | Vertex $(-b/2a, f(-b/2a))$; max if $a<0$, min if $a>0$ | $x^2-4x+3$: min at $(2,-1)$ |
| 12 | Feasible region | The farm land left after all "not-allowed" is fenced off | Intersection of half-planes; UNshade wanted, shade rejected | WAEC: leave wanted unshaded |

Memory anchor: "Negative flip: MULTIPLY/DIVIDE by minus → TURN the crocodile." "Inverse = Inside-out (swap $x,y$). Composite = g goes FIRST in fg." "Wanted region WEARS WHITE (unshaded)."

## 3. Concept 1 — Linear Inequalities and Number Lines

Intuition: solving is identical to equations — except the crocodile mouth turns whenever you multiply/divide by a negative.

Full drill: $-2x+5 > 11$: subtract 5: $-2x > 6$; divide by $-2$ (FLIP): $x < -3$. Number line: open circle at $-3$, arrow LEFT. Check with $x = -4$: $-2(-4)+5 = 13 > 11$ ✓; with $x = 0$: $5 > 11$ ✗ — test points on each side.

Double inequality: $-3 \le 2x+1 < 7$: subtract 1 all three: $-4 \le 2x < 6$; divide 2 (positive, no flip): $-2 \le x < 3$. Line: filled dot $-2$, open dot 3, bar between.

Fractional: $\frac{x}{2}-\frac{x}{3} > 1$: LCD 6: $3x-2x > 6 \Rightarrow x > 6$ — clearing denominators uses positive LCD, no flip.

Word: "A trader needs profit at least ₦50,000 selling at ₦5,000 margin per bag": $5000n-20000 \ge 50000 \Rightarrow 5000n \ge 70000 \Rightarrow n \ge 14$ bags.

Nigerian examples: (1) JAMB: "score ≥ 200 qualifies": $s \ge 200$. (2) Danfo: "at most 14 passengers": $p \le 14$; overloading fine boundary.

Memory trick: "Crocodile eats the BIGGER side. Negative ×/÷ spins the crocodile around." Circle code: "EMPTY for hungry $</>$ (strict, not including); FILLED for full $\le/\ge$ (including)."

JAMB trap warning: $-x > 5 \Rightarrow x < -5$ — the invisible $-1$ division flips. JAMB's option $x > -5$ catches skimmers. Also integer-vs-real: "$x < 3$, $x$ positive integer" gives $\{1,2\}$ — the option $\{0,1,2,3\}$ mixes both errors.

## 4. Concept 2 — Quadratic Inequalities via Roots + Sign Chart

Intuition: the parabola is a smile ($a>0$) or frown ($a<0$) — "where is the smile above the ground?" Roots are the landing spots; test each zone.

Full drill: $x^2-5x+6 > 0$. Step 1 roots: $(x-2)(x-3) = 0$ → $2,3$. Step 2 sign chart: zones $(-\infty,2)$, $(2,3)$, $(3,\infty)$; test $x = 0$: $6 > 0$ ✓; $x = 2.5$: $6.25-12.5+6 = -0.25$ ✗; $x = 4$: $16-20+6 = 2$ ✓. Solution: $x < 2$ or $x > 3$ (outside for $>0$ with smile).

Frown case: $-x^2+4x-3 \ge 0$: multiply $-1$ (flip!): $x^2-4x+3 \le 0$: roots 1,3; $\le0$ inside: $1 \le x \le 3$.

Non-factorable: $x^2+x-1 > 0$: roots $\frac{-1\pm\sqrt5}{2} \approx 0.618, -1.618$ (formula) → $x < -1.618$ or $x > 0.618$.

Why "outside for $>0$ (smile)" theorem: $a > 0$ opens up; ends go $+\infty$; so positive outside roots, negative between. For frown, reversed.

Nigerian examples: (1) Profit $P = -x^2+10x-21 \ge 0$ (break-even zone): roots 3,7 → produce between 3 and 7 thousand units. (2) Ball height $h = 20t-5t^2 > 0$: $5t(4-t) > 0 \Rightarrow 0 < t < 4$ s airborne.

Memory trick: "Smile-OUTSIDE for $>0$; smile-INSIDE for $<0$. Frown flips everything." Draw the mini-parabola in the margin — 5 seconds, kills sign errors.

JAMB trap warning: "and" vs "or": $x < 2$ OR $x > 3$ (union, outside) vs $2 < x < 3$ (intersection, inside). JAMB lists the inside for an outside question yearly. Also $\ge$ includes roots — dropping equality loses the boundary mark.

## 5. Concept 3 — Functions: Domain, Range, Inverse, Composite

Intuition: domain asks "what CAN'T enter the machine?" (zero denominators, negative roots); range asks "what can NEVER come out?"

Domain drills: $f(x) = \frac{1}{x-2}$: $x \ne 2$. $g(x) = \sqrt{x-3}$: $x \ge 3$. $h(x) = \frac{1}{\sqrt{4-x^2}}$: need $4-x^2 > 0 \Rightarrow -2 < x < 2$.

Inverse drill — swap and solve: $f(x) = 2x+3$: $y = 2x+3 \Rightarrow x = (y-3)/2 \Rightarrow f^{-1}(x) = (x-3)/2$. Verify $ff^{-1}(x) = x$: $2((x-3)/2)+3 = x$ ✓. Fractional: $f(x) = \frac{x}{x+1}$: $y(x+1) = x \Rightarrow x = \frac{y}{1-y}$ (from expressions lesson).

Composite drill: $f(x) = x^2$, $g(x) = x+1$: $fg(x) = f(x+1) = (x+1)^2$; $gf(x) = g(x^2) = x^2+1$ — DIFFERENT; order matters. $ff(x) = (x^2)^2 = x^4$.

Range via inverse (WAEC trick): range of $f$ = domain of $f^{-1}$. $f(x) = \frac{2x-1}{x+3}$: $f^{-1} = \frac{3x+1}{2-x}$… domain $x \ne 2$ → range $f \ne 2$.

Nigerian examples: (1) POS fee machine $f(s) = 0.005s+100$: inverse tells sales needed for a fee. (2) Exam grade function: piecewise — score→grade mapping is the most familiar composite students already know.

Memory trick: "Inverse: SWAP $x$ and $y$, SOLVE for $y$." "Composite fg: the one NEAR $x$ (g) works FIRST." "Domain detective: hunt denominators (=0?) and roots (negative?)."

JAMB trap warning: $fg$ vs $gf$ — JAMB always lists both; inner function substitutes INTO outer. And $f^{-1}$ notation vs $(f(x))^{-1} = 1/f(x)$ — reciprocal is NOT inverse; JAMB exploits the notation yearly.

## 6. Concept 4 — Graphs: Plotting, Roots, Turning Point, Gradient, Shading

Intuition: the graph is the equation's photograph — roots are ground crossings, turning point is the valley bottom, gradient is steepness, shading is fencing.

Plotting protocol ($y = x^2-4x+3$): table $x = -1\ldots5$: $(-1,8),(0,3),(1,0),(2,-1),(3,0),(4,3),(5,8)$. Roots at $x = 1,3$ (crossings) [B1]. Turning point: $x = -b/2a = 2$, $y = -1$: min $(2,-1)$ (check neighbours higher ✓). Axis of symmetry $x = 2$.

Gradient from graph: pick two distant points on a straight section, $\Delta y/\Delta x$. Tangent gradient at a point (WAEC): draw tangent with ruler, compute its slope. For $y = 3x+2$: gradient 3, intercept 2.

Shading protocol (WAEC 5–6 marks): (1) draw EACH boundary (solid for $\le/\ge$, dashed for $</>$); (2) test $(0,0)$ in each; (3) shade REJECTED side of each line (WAEC convention: wanted region left UNSHADED/white); (4) label wanted region $R$. Origin test: if $(0,0)$ satisfies, the origin side is wanted — shade the other side.

Example: $x+y \le 5$, $x \ge 1$, $y \ge 0$: triangle with vertices $(1,0),(5,0),(1,4)$; test $(0,0)$: $0 \le 5$ ✓ so shade AWAY from origin for first… careful: wanted contains origin-side; final $R$ is the small triangle NOT containing origin (cut by $x \ge 1$).

Nigerian examples: (1) "At most ₦500 airtime AND at least 2 GB" — rectangle in the $(naira, GB)$ plane. (2) Delivery: "deliver within 5 km AND north of depot" — half-planes intersected.

Memory trick: "Roots = Road-crossings. Vertex = Valley ($a>0$) or Vertex-peak ($a<0$). Origin is your spy: test $(0,0)$, shade the LIAR side." "Wanted wears WHITE."

JAMB trap warning: solid vs dashed boundary — JAMB asks "which point lies in $2x+y < 5$?" and lists a point ON the line (e.g. satisfying $= 5$) — strict inequality EXCLUDES the boundary; test gives $5 < 5$ false → not inside.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Solve $-2x+5 > 11$. $-2x > 6$ [M1]; $x < -3$ (flip stated) [A1]. Line: open circle $-3$, arrow left [A1]. Check $x = -4$ ✓. Wrong path: $x > -3$.

**Example 2 (easy):** If $f(x) = 2x^2-3$, find $f(-2)$. $(-2)^2 = 4$ [M1]; $2(4)-3 = 5$ [A1]. Wrong path: $2(-2)^2 = -8$ (squaring after multiplying). Shortcut: brackets: $(-2)^2 = +4$ first.

**Example 3 (medium):** Solve $x^2-5x+6 > 0$. Roots $2,3$ [M1]; sign chart/tests [M1]; $x < 2$ or $x > 3$ [A1][A1]. Wrong path: $2 < x < 3$ (inside — that is $<0$). Shortcut: smile + $>0$ → outside, no chart needed once mastered (still draw mini-parabola).

**Example 4 (medium):** $f(x) = x^2$, $g(x) = x+1$: find $fg(2)$ and $gf(2)$. $fg(x) = (x+1)^2$ [M1]; $fg(2) = 9$ [A1]. $gf(x) = x^2+1$; $gf(2) = 5$ [A1]. Wrong path: $fg = gf$. Lesson: order changes answer ($9 \ne 5$).

**Example 5 (hard / WAEC essay):** Draw $y = x^2-4x+3$ for $-1 \le x \le 5$; use it to solve $x^2-4x+3 = 0$ and find the minimum. Table correct [M1][M1]; smooth curve [A1]; roots $x = 1,3$ read off [A1]; min $(2,-1)$ [A1]. Wrong path: joining points with straight segments (loses curve mark); misreading scale. Speed: roots known by factorisation — plot to CONFIRM, read to match.

**Example 6 (hard / WAEC essay):** Shade the region satisfying $x+y \le 5$, $x \ge 1$, $y \ge 0$. Lines drawn (solid) [M1][M1]; origin test stated [M1]; rejected sides shaded, $R$ labelled inside triangle $(1,0),(5,0),(1,4)$ [A1][A1]. Wrong path: shading WANTED (inverted convention) or dashed lines (boundary included → solid). Lesson: WAEC convention — shade the region you do NOT want.

## 8. Diagrams

```diagram
[
  {"type": "axes", "x": 250, "y": 250, "label": "parabola y=x^2-5x+6 roots 2,3 smile"},
  {"type": "box", "x": 600, "y": 180, "label": "zones: +  -  +"},
  {"type": "arrow", "x": 600, "y": 330, "label": ">0 OUTSIDE roots"},
  {"type": "box", "x": 850, "y": 250, "label": "x<2 or x>3"},
  {"type": "coordinate_grid", "x": 250, "y": 520, "label": "shade x+y<=5, x>=1, y>=0 -> R"},
  {"type": "arrow", "x": 600, "y": 520, "label": "test (0,0), shade liar side"},
  {"type": "box", "x": 830, "y": 520, "label": "R = triangle white"}
]
```

*Caption — Sign-chart on the parabola (top) and WAEC shading (bottom). Students draw the mini-smile, mark $+ - +$ zones, and shade every rejected side so $R$ stays white.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "f=2x+3"},
  {"type": "arrow", "x": 300, "y": 300, "label": "swap: x=2y+3"},
  {"type": "box", "x": 520, "y": 300, "label": "y=(x-3)/2"},
  {"type": "arrow", "x": 700, "y": 300, "label": "verify ff-1=x"},
  {"type": "box", "x": 880, "y": 300, "label": "inverse OK"}
]
```

*Caption — Inverse pipeline: swap, solve, verify. The verification line ($ff^{-1}(x) = x$) is the examiner's favourite reliability mark.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "-2x+5>11"},
  {"type": "arrow", "x": 330, "y": 300, "label": "-2x>6 FLIP on /-2"},
  {"type": "box", "x": 550, "y": 300, "label": "x<-3"},
  {"type": "arrow", "x": 700, "y": 300, "label": "open circle, arrow left"},
  {"type": "box", "x": 870, "y": 300, "label": "check x=-4 works"}
]
```

*Caption — Linear-inequality pipeline with flip annotation and test-point check. What to label for full marks: the FLIP reason ("÷ by −2"), the circle type (open/filled), and the check value.*

What to label for full marks: flip reason, sign zones, circle types, solid/dashed boundaries, origin-test line, $R$ label, verification substitution.

## 9. Solved Demo Exam Room

**WAEC essay (timed 8 minutes):** *"Using a scale of 2 cm to 1 unit on both axes, draw $y = x^2-4x+3$ for $-1 \le x \le 5$. Use your graph to find (a) roots (b) minimum value (c) solve $x^2-4x+2 = 0$."* Minute 0–2: table ($8,3,0,-1,0,3,8$) [M1][M1]. Minute 2–4: plot + smooth curve [A1]. Minute 4–5: (a) crossings $1,3$ [A1]. Minute 5–6: (b) lowest point $(2,-1)$ [A1]. Minute 6–8: (c) rewrite $x^2-4x+3 = 1$: draw $y = 1$, read intersections $\approx 0.6, 3.4$ [M1][A1]. Wrong-path autopsy: straight-line joining (curve mark lost); reading scale as 1 cm/unit (all points shift); solving (c) algebraically instead of graphically (method marks lost — question says "use your graph").

**JAMB MCQ 1:** *"Domain of $f(x) = 1/(x-2)$: A) $x\ne2$ B) $x>2$ C) all real D) $x\ne0$."* Kill logic: C allows division by zero; D guards the wrong point. Live: denominator zero at 2 → A.

**JAMB MCQ 2:** *"If $f(x) = x^2$, $g(x) = x+1$, $fg(x) =$ A) $x^2+1$ B) $(x+1)^2$ C) $x^2+2$ D) $2x+1$."* Kill logic: A is $gf$ (order trap); D adds instead of composing. Live: $f$ of $(x+1)$ → B.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $-2x+5 > 11$: A) $x<-3$ B) $x>-3$ C) $x<8$ D) $x>8$ — **Answer A.** Flip on ÷(−2). B is the no-flip trap.
2. $-3 \le 2x+1 < 7$: A) $-2\le x<3$ B) $-1\le x<3$ C) $-2<x\le3$ D) $-4\le x<6$ — **Answer A.** Subtract 1, divide 2 (no flip).
3. $x^2-5x+6 > 0$: A) $x<2$ or $x>3$ B) $2<x<3$ C) $x>2$ D) $x<3$ — **Answer A.** Outside for smile $>0$. B is $<0$.
4. Domain $1/(x-2)$: A) $x\ne2$ B) $x>2$ C) all reals D) $x\ne0$ — **Answer A.**
5. $f(x) = 2x+3 \Rightarrow f^{-1}$: A) $(x-3)/2$ B) $(x+3)/2$ C) $2x-3$ D) $x/2+3$ — **Answer A.** Swap and solve.
6. $f = x^2$, $g = x+1$: $fg$: A) $(x+1)^2$ B) $x^2+1$ C) $x^2+x$ D) $2x+1$ — **Answer A.** B is $gf$.
7. Turning point $x^2-4x+3$: A) $(2,-1)$ min B) $(2,1)$ max C) $(-2,-1)$ D) $(4,3)$ — **Answer A.** $x = 2$, $a>0$ min.
8. $f(x) = \sqrt{x-3}$ domain: A) $x\ge3$ B) $x>3$ C) all reals D) $x\le3$ — **Answer A.** Non-negative radicand, equality allowed.
9. Integer solutions $x<3$, $x$ positive: A) $\{1,2\}$ B) $\{0,1,2\}$ C) $\{0,1,2,3\}$ D) $\{1,2,3\}$ — **Answer A.** Positive excludes 0; strict excludes 3.
10. Point inside $2x+y<5$: A) $(1,1)$ B) $(3,0)$ C) $(0,5)$ D) $(2,2)$ — **Answer A.** $3<5$ ✓; B gives $6$; C gives $5\not<5$ (boundary excluded); D gives $6$.

WAEC structured:

11. Solve $-3 \le 2x+1 < 7$, illustrate on a number line. [4] — M1 subtract 1 all parts; M1 divide 2; A1 $-2\le x<3$; A1 line (filled −2, open 3).
12. Solve $x^2-5x+6 \le 0$. [3] — M1 roots 2,3; M1 sign/parabola; A1 $2\le x\le3$.
13. $f(x) = 2x+3$, $g(x) = x-1$: find $fg$, $gf$, $f^{-1}$. [5] — M1 $fg = 2x+1$; M1 $gf = 2x+1$? compute: $g(f) = (2x+3)-1 = 2x+2$; A1 each; M1 inverse method; A1 $(x-3)/2$. (Note $fg = 2(x-1)+3 = 2x+1$.)
14. Draw $y = x^2-4x+3$ ($-1$ to $5$); find roots and minimum. [6] — M1 table; M1 plot; A1 curve; A1 roots 1,3; A1 min $(2,-1)$; A1 axis/scale.
15. Shade $x+y\le5$, $x\ge1$, $y\ge0$; label $R$. [5] — M1 each boundary line; M1 origin test; A1 correct shading; A1 $R$ labelled.

Fill in the blank:

16. Dividing an inequality by −2 ____ the sign. — **Answer: reverses (flips)**.
17. $fg(x) = f($____$)$. — **Answer: $g(x)$ (apply $g$ first)**.
18. Wanted WAEC region is left ____. — **Answer: unshaded (white)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | No flip on ÷ negative | Flip always | $-2x>6 \Rightarrow x<-3$ |
| 2 | Shade the wanted region | Shade rejected; wanted white | WAEC convention |
| 3 | $2<x<3$ for $>0$ outside | OR for outside, AND for inside | $x<2$ or $x>3$ |
| 4 | Dashed for $\le$ | Solid for $\le/\ge$, dashed for $</>$ | Boundary included = solid |
| 5 | $(0,0)$ always wanted side | Test, don't assume | Lines through origin need another point |
| 6 | $fg = gf$ | Order matters | $9 \ne 5$ |
| 7 | Inverse $= 1/f$ | Swap-and-solve | $(x-3)/2 \ne 1/(2x+3)$ |
| 8 | Domain ignores roots | Radicand $\ge 0$ | $x \ge 3$ for $\sqrt{x-3}$ |
| 9 | Boundary point satisfies $<$ | Strict excludes boundary | $5 \not< 5$ |

Revision checklist: [ ] Flip annotated [ ] Circle types correct [ ] Roots found first (quadratics) [ ] Mini-parabola drawn [ ] AND/OR correct [ ] Domain: denominators + roots [ ] Inverse verified [ ] Boundaries solid/dashed [ ] Origin test written [ ] $R$ labelled.

Formula sheet box: $x = -b/2a$ vertex · $fg(x) = f(g(x))$ · $f^{-1}$: swap→solve · smile $a>0$ (min), frown $a<0$ (max) · $>0$ outside (smile) · origin test $(0,0)$ · solid $\le/\ge$, dashed $</>$.

Next-topic bridge: → `mth-coordinate-geometry.md` — inequalities become half-planes bounded by the LINES you master there; gradients and intercepts are shared language.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $-2x+5 > 11$? — **$x<-3$ (flip!).**
2. $-x > 5$? — **$x<-5$.**
3. $-3\le2x+1<7$? — **$-2\le x<3$.**
4. $x^2-5x+6 > 0$? — **$x<2$ or $x>3$.**
5. $x^2-5x+6\le0$? — **$2\le x\le3$.**
6. Domain $1/(x-2)$? — **$x\ne2$.**
7. Domain $\sqrt{x-3}$? — **$x\ge3$.**
8. $f(x) = 2x^2-3$: $f(-2)$? — **$5$.**
9. $f = 2x+3 \Rightarrow f^{-1}$? — **$(x-3)/2$.**
10. $f = x^2$, $g = x+1$: $fg$? — **$(x+1)^2$.**
11. $gf$ (above)? — **$x^2+1$.**
12. Turning point $x^2-4x+3$? — **$(2,-1)$ min.**
13. Roots of $x^2-4x+3$? — **$1, 3$.**
14. Gradient of $y = 3x+2$? — **$3$.**
15. Integer $x<3$, $x$ positive? — **$\{1,2\}$.**
16. Point inside $2x+y<5$: $(1,1)$? — **Yes ($3<5$).**
17. Is $(0,5)$ inside $2x+y<5$? — **No ($5\not<5$, boundary excluded).**
18. Circle type for $x<-3$? — **Open at $-3$, arrow left.**
19. $fg(x) = f($? — **$g(x)$ (inner first).**
20. Wanted WAEC region left? — **Unshaded (white).**
21. Boundary for $\le$? — **Solid.**
22. $y = x^2-4x+2 = 0$ via graph of $y = x^2-4x+3$? — **Read at $y = 1$: $\approx0.6, 3.4$.**
23. $ff^{-1}(x)$? — **$x$ (verification).**
24. Range of $f(x) = \frac{2x-1}{x+3}$? — **All reals except $2$ (domain of $f^{-1}$).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Absolute inequalities ($|x-2|<3 \Rightarrow -1<x<5$) as extension.
2. Quadratic with parameter ("find $k$ for $x^2+kx+4>0$ always" — $D<0 \Rightarrow -4<k<4$).
3. Word: "at least/at most" translations ($\ge/\le$).
4. Composite of three ($fgh$: inside-out order).
5. Inverse of fractional-linear ($f = \frac{ax+b}{cx+d}$ formula pattern).
6. Piecewise evaluation (tax bands: apply marginal rates per band).
7. Graph transformations ($y = f(x)+2$ shifts up; $y = f(x-1)$ shifts right).
8. Sketch $y = (x-2)^2-1$ from vertex + roots ($1,3$).
9. "Show the region" with 4 constraints (quadrilateral $R$).
10. Maximum of quadratic from graph (vertex read-off vs $-b/2a$).
11. Gradient of chord vs tangent (secant for average rate).
12. Domain of $\frac{1}{\sqrt{4-x^2}}$ ($-2<x<2$).

## 14. Appendix C — Speed Sheet + Cross Links

- Flip on negative ×/÷ — annotate every time.
- Quadratics: roots → mini-parabola → zones (10 seconds with practice).
- Inverse: swap→solve→verify ($ff^{-1} = x$).
- fg: g-near-$x$ works first; list both orders when unsure.
- Shade rejected; $R$ white; solid $\le/\ge$, dashed $</>$.
- Cross links: inequalities → linear programming regions; functions → calculus ($f'$ is a function too); graphs → coordinate geometry (same plane, new questions).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Solve $|x-2|<3$ (extension) and illustrate. $-3<x-2<3$ [M1]. $-1<x<5$ [A1]. Line: open circles, bar between [A1]. Check endpoints excluded ($|{-3}|\not<3$) [A1]. Lesson: absolute splits into a double inequality.
2. Find $k$ for $x^2+kx+4>0$ for ALL $x$. Need $D<0$ (never touches) [M1]. $k^2-16<0 \Rightarrow -4<k<4$ [M1][A1]. Check $k = 0$: $x^2+4>0$ ✓ [A1]. Lesson: "always positive" = smile + $D<0$.
3. $f(x) = \frac{ax+b}{cx+d}$ pattern: invert $f = \frac{2x-1}{x+3}$ again. $y(x+3) = 2x-1$ [M1]. $yx+3y = 2x-1 \Rightarrow x(y-2) = -(3y+1)$ [M1]. $x = \frac{3y+1}{2-y}$ so $f^{-1}(x) = \frac{3x+1}{2-x}$ [A1][A1]. Lesson: fractional-linears invert to same family.
4. Piecewise tax: 0% first ₦100k, 10% next ₦200k, 20% above. Tax on ₦400k? Bands: $0+20000+20000$ [M1][M1]. $= ₦40{,}000$ [A1]. Effective rate $10\%$ [A1]. Lesson: marginal bands accumulate, never flat-rate the total.
5. Sketch $y = (x-2)^2-1$ fully. Vertex $(2,-1)$ [M1]. Roots: $(x-2)^2 = 1 \Rightarrow x = 1,3$ [M1]. $y$-intercept $(0,3)$; smile; axis $x = 2$ [A1][A1]. Lesson: vertex form reads everything: $(h,k)$, roots $\pm\sqrt{}$.

## 16. Exam-Day One-Page Recall

- Flip annotated (÷/× negative); circles open/closed; AND vs OR.
- Quadratic: roots → mini-smile/frown → zones; boundaries included for $\le/\ge$.
- Inverse swap→solve→verify; composite inner-first; order changes answers.
- Graphs: scale stated; smooth curve; roots read; min/max labelled.
- Shading: solid/dashed, origin test, rejected shaded, $R$ labelled white.

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) linear/double inequality + line (3) + (b) quadratic inequality (3) + (c) graph plot/read (5–6) + (d) shade region (5).
- JAMB pattern: flip-sign MCQ + domain MCQ + inverse MCQ + order ($fg$ vs $gf$) MCQ.
- Marks hide in: flip annotation (1), sign zones (1), circle types (1), origin-test sentence (1), $R$ label (1), $ff^{-1} = x$ check (1).
- Time split (14 marks): inequalities 4 min, functions 3, graph 5, shading 4 (overlap allowed; graph questions share axes).
- If shading confuses: test $(0,0)$ in EACH inequality separately, shade liar sides one at a time.
- Final 10: (1) flip stated? (2) circles correct? (3) roots first? (4) AND/OR right? (5) domain checked? (6) inverse verified? (7) boundaries solid/dashed? (8) origin tested? (9) $R$ labelled? (10) scale respected?
