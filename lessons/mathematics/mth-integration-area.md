---
topic_id: mth-integration-area
title: Integration and Area Under Curve
level: SS3 › Calculus
prerequisites: [differentiation-maxima, indices-log-surds, mensuration]
learning_outcomes:
  - Integrate polynomials (indefinite +C) and evaluate definite integrals with limits
  - Find area under a curve and between two curves (with sign handling)
  - Solve kinematics (displacement/velocity) and simple differential setups via integration
---

# Integration and Area Under Curve

## 1. Hook — Why It Matters (WAEC 8–12 Marks + JAMB 3 Yearly)

Integration closes the calculus loop: indefinite integration (2–3 marks), definite evaluation (3 marks), area under/between curves (4–5 marks), kinematics displacement/velocity (3–4 marks). JAMB asks ~3 yearly. Examiner complaints: "constant $C$ was omitted," "area below the axis was given negative," "limits were substituted without subtracting $F(a)$," and "velocity was integrated without using the initial condition." All four die here.

Nigerian uses: (a) Tank filling — total litres from flow-rate curve (area under rate). (b) Election results — cumulative votes from rate. (c) Danfo motion — distance from speed-time graph (area!) and speed from distance-time (gradient). (d) Farming — total rainfall from intensity curve. (e) NEPA billing — energy (kWh) is area under power-time.

Target: integrate any polynomial in 20 s, definite integrals in 60 s, areas with sign discipline always, kinematics with constants nailed by initial conditions.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Antiderivative | Walk the differentiation road BACKWARD | $F$ with $F' = f$; $\int f\,dx = F+C$ | $\int 2x\,dx = x^2+C$ |
| 2 | $+C$ (constant) | The lost sibling — many curves share one gradient | Family of vertical shifts; fixed by a point/condition | Through $(0,3)$: $C = 3$ |
| 3 | Power rule (reverse) | Power goes UP, then divide by the new power | $\int x^n dx = \frac{x^{n+1}}{n+1}+C$ ($n\ne-1$) | $\int x^3 = x^4/4+C$ |
| 4 | Definite integral | Net score between two whistles | $\int_a^b f = F(b)-F(a)$ (no $C$; number out) | $\int_0^2 2x = 4$ |
| 5 | Area under curve | Paint between curve and ground | $\int_a^b\|f\|$ — split at roots; areas POSITIVE | Below axis: negate the integral |
| 6 | Area between curves | Paint between two fences | $\int_a^b\|\text{top}-\text{bottom}\|$; split at crossings | Find intersections first |
| 7 | Kinematics trio | Odometer, speedometer, jerks | $a = dv/dt$, $v = ds/dt$; reverse by integrating | $v = 3t^2 \Rightarrow s = t^3+C$ |
| 8 | Initial condition | Where the journey STARTED | Fixes $C$: $s(0) = s_0$, $v(0) = u$ | $s = t^3+5$ if $s(0) = 5$ |
| 9 | Trapezium rule | Estimate paint with straight fences | $\int_a^b f \approx \frac{h}{2}(y_0+2y_1+\ldots+y_n)$ | WAEC numerical fallback |
| 10 | Differential equation (baby) | "Gradient is given — find the road" | $dy/dx = f(x)$ solve by $\int$ (+ condition) | $dy/dx = 3x^2$, $y(0) = 1 \Rightarrow y = x^3+1$ |
| 11 | Upper/lower limit | Start and stop whistles | $a$ bottom, $b$ top; $F(b)-F(a)$ order matters | Reversed $= -$value |
| 12 | Integrand | The passenger being carried | The $f(x)$ inside $\int$ | In $\int x^2dx$, $x^2$ |

Memory anchor: "Integrate: power UP then DIVIDE ($x^{n+1}/(n+1)$). Definite: TOP-minus-BOTTOM ($F(b)-F(a)$). Area: NEGATIVE paint doesn't exist — flip below-axis parts. $C$ needs a CLUE (initial condition)."

## 3. Concept 1 — Indefinite Integration (Reverse Power Rule +C)

Intuition: differentiation knocked powers down-one and multiplied; integration lifts them up-one and divides — exact mirror, plus the forgotten constant.

Rule: $\int x^n\,dx = \frac{x^{n+1}}{n+1}+C$. Term-by-term: $\int(4x^3-5x+9)\,dx = x^4-\tfrac52x^2+9x+C$. Verify by differentiating: $4x^3-5x+9$ ✓ — ALWAYS verify (5 seconds, catches arithmetic).

Rewrite first (same as differentiation): $\int\sqrt{x}\,dx = \int x^{1/2} = \tfrac23x^{3/2}+C$; $\int\frac{1}{x^2}dx = \int x^{-2} = -x^{-1}+C = -1/x+C$. Exception: $\int\frac{1}{x}dx = \ln\|x\|+C$ (power rule would divide by zero — memorise!).

Linear-chain shortcut: $\int(2x+1)^3dx = \frac{(2x+1)^4}{4\cdot2}+C = \frac{(2x+1)^4}{8}+C$ (divide by inner derivative too). Verify: chain back gives $(2x+1)^3$ ✓.

Initial-condition fixing: $dy/dx = 3x^2$, curve through $(1,5)$: $y = x^3+C$: $5 = 1+C \Rightarrow C = 4$: $y = x^3+4$.

Nigerian examples: (1) Flow rate $2t$ L/min: total $= t^2+C$ litres; $C = $ initial litres. (2) Marginal cost $50$/bag: cost $= 50n+C$; fixed cost $= C$.

Memory trick: "UP then UNDER ($x^{n+1}/(n+1)$). Rewrite roots/reciprocals FIRST. $+C$ ALWAYS (indefinite) — no $C$, no full marks."

JAMB trap warning: missing $+C$ options — JAMB lists the $C$-less twin; indefinite integral DEMANDS $+C$. And $\int 1/x = \ln x$, NOT $x^0/0$ — the power rule's one exception.

## 4. Concept 2 — Definite Integrals (Evaluate TOP-minus-BOTTOM)

Intuition: definite integral is the NET signed area — compute the antiderivative, feed top, feed bottom, subtract. No $+C$ (cancels).

Full drill: $\int_0^2(3x^2-2x+1)\,dx = [x^3-x^2+x]_0^2 = (8-4+2)-(0) = 6$. Show the bracket line $[F]_a^b$ — WAEC M1 lives there.

Negative result meaning: $\int_0^1(x-2)\,dx = [\tfrac12x^2-2x]_0^1 = -3/2$ — net signed area (more below axis). For AREA, use $3/2$ (flip).

Properties (speed): $\int_a^b = -\int_b^a$; $\int_a^a = 0$; $\int_a^b+\int_b^c = \int_a^c$ (split/merge); linearity $\int(kf+g) = k\int f+\int g$. "Even/odd" shortcuts beyond syllabus — skip.

Substitution check: $u = 2x+1$ style for $(2x+1)^3$ from $0$ to $1$: antiderivative $\frac{(2x+1)^4}{8}$: top $81/8$, bottom $1/8$: $= 10$. Or change limits ($u$: $1\to3$): $\tfrac12\int_1^3u^3du = \tfrac12(81/4-1/4) = 10$ ✓.

Nigerian examples: (1) JAMB-style: $\int_1^3(2x+1)dx = [x^2+x]_1^3 = 12-2 = 10$ (area of trapezium check: heights $3,7$ width $2$: $\tfrac12(10)(2) = 10$ ✓). (2) Votes rate $100t$ in $[0,3]$ h: total $= 50(9) = 450$ votes.

Memory trick: "BRACKET it ($[F]_a^b$), TOP-feed, BOTTOM-feed, SUBTRACT. No $C$ in sight (it cancels — write it crossed out if you must)."

JAMB trap warning: $F(a)-F(b)$ reversal (sign flip) — JAMB lists the negative. And feeding limits into $f$ instead of $F$ (forgetting to integrate first) — the "differentiate-vs-integrate" swap; check: $F$ must have HIGHER powers than $f$.

## 5. Concept 3 — Area Under Curve and Between Curves (Sign Discipline)

Intuition: paint can't be negative — wherever the curve dives underground, integrate then FLIP the sign; between curves, paint the GAP (top minus bottom).

Protocol: (1) find roots/crossings (limits or split points); (2) sketch sign; (3) integrate each region; (4) take ABSOLUTE per region; (5) add.

Under-curve drill: $y = x^2-4x+3$ from $0$ to $4$: roots $1,3$: regions $[0,1]+$, $[1,3]-$, $[3,4]+$: $\int_0^1 = [x^3/3-2x^2+3x]_0^1 = 1/3-2+3 = 4/3$; $\int_1^3 = (9-18+9)-(4/3) = -4/3 \to 4/3$; $\int_3^4 = (64/3-32+12)-0 = 4/3$? compute: $64/3-20 = 64/3-60/3 = 4/3$. Total $= 4/3+4/3+4/3 = 4$. Net integral ($0$ to $4$) $= 4/3-4/3+4/3 = 4/3$ — DIFFERENT from area $4$! Quote both words precisely.

Between curves: $y = x+1$, $y = x^2-4x+3$: crossings: $x+1 = x^2-4x+3 \Rightarrow x^2-5x+2 = 0 \Rightarrow x = \frac{5\pm\sqrt{17}}{2}$; area $= \int(\text{line}-\text{parabola})$ between (line on top there). Standard WAEC pair $y = 7-2x$… keep method: top-minus-bottom, split at EVERY crossing.

Trapezium rule (estimate): $h = (b-a)/n$: $\int \approx \frac{h}{2}(y_0+2y_1+\ldots+2y_{n-1}+y_n)$ — WAEC asks "by trapezium with $n$ strips" then "exact by integration; comment" (estimate ≈ exact).

Nigerian examples: (1) Speed-time: area $=$ distance (below axis $=$ reversing — odometer counts positive!). (2) Farm: area between river (curve) and road (line) $=$ cultivable strip.

Memory trick: "ROOTS first, SIGNS second, INTEGRATE third, FLIP negatives fourth. Between: TOP-minus-BOTTOM (check which at a test $x$)."

JAMB trap warning: integrating across a root without splitting (net instead of total) — JAMB's net-value options trap area questions. Sketch the sign in 10 seconds: evaluate $f$ at the midpoint of each sub-interval.

## 6. Concept 4 — Kinematics and Baby Differential Equations

Intuition: motion differentiates DOWNHILL (displacement→velocity→acceleration) and integrates UPHILL — each uphill step needs a starting value ($s_0$, $u$).

Given $v(t) = 3t^2-4t+5$, $s(0) = 2$: $s(t) = \int v = t^3-2t^2+5t+C$: $s(0) = C = 2$: $s = t^3-2t^2+5t+2$. Distance $0\to2$: $s(2)-s(0) = (8-8+10+2)-2 = 10$ m. Speed at $t = 2$: $v = 12-8+5 = 9$ m/s.

Acceleration route: $a = 6t-4$: $v = \int a = 3t^2-4t+C_1$: $v(0) = 5 \Rightarrow C_1 = 5$ ✓ consistent. Two constants, two conditions — count them.

Max height drill: $v = 20-10t = 0 \Rightarrow t = 2$; $s = \int v = 20t-5t^2+C$ ($s(0) = 0$): $s(2) = 40-20 = 20$ m. (Links to differentiation maxima — same answer both routes!)

Differential equation: $dy/dx = 3x^2+1$, $y(0) = 4$: $y = x^3+x+4$. Verify: $y' = 3x^2+1$ ✓, $y(0) = 4$ ✓ — two ticks.

Nigerian examples: (1) Danfo: $v = 2t$ m/s for $5$ s from rest: distance $= 25$ m ($t^2$). (2) Borehole: inflow rate minus outflow integrated $=$ stored volume (with initial storage $C$).

Memory trick: "UPHILL needs ANCHORS ($s_0$, $u$) — one $C$ per integration. DOWNHILL (differentiate) needs none. DISTANCE = area (positive); DISPLACEMENT = net (signed)."

JAMB trap warning: distance vs displacement — JAMB asks "distance" where motion reverses (e.g. $v$ changes sign): split at $v = 0$ and ADD absolute pieces. Single-integral net is the trap. And $C$ from "starts from rest" ($v(0) = 0$) vs "from origin" ($s(0) = 0$) — different constants!

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** $\int(4x^3-5x+9)dx$. $x^4-\tfrac52x^2+9x+C$ [M1 per term-block][A1]; verify by $d/dx$ [A1-hygiene]. Wrong path: $x^4-5x^2+9x$ (no division) or missing $C$.

**Example 2 (easy):** $\int_0^2 2x\,dx$. $[x^2]_0^2$ [M1]; $= 4-0 = 4$ [A1]. Geometric check: triangle $\tfrac12(2)(4) = 4$ ✓. Wrong path: $2$ (forgets power rule) or $4+C$.

**Example 3 (medium):** $\int_1^3(2x+1)dx$. $[x^2+x]_1^3$ [M1]; $12-2 = 10$ [M1][A1]. Trapezium check $10$ ✓. Wrong path: $F(1)-F(3) = -10$.

**Example 4 (medium):** $dy/dx = 3x^2$, through $(1,5)$. $y = x^3+C$ [M1]; $5 = 1+C$ [M1]; $y = x^3+4$ [A1]. Wrong path: $C = 5$ (no substitution).

**Example 5 (hard / WAEC essay):** Area of $y = x^2-4x+3$ from $0$ to $4$ (total) vs net. Roots $1,3$ [M1]; three integrals $\pm4/3$ [M1][M1]; total $4$ [A1]; net $4/3$ stated [A1]. Wrong path: single integral $4/3$ labelled "area."

**Example 6 (hard / WAEC essay):** $v = 3t^2-4t+5$, $s(0) = 2$: $s(t)$ + distance $0\to2$. $s = t^3-2t^2+5t+2$ [M1][M1][A1]; $s(2) = 12$, distance $= 10$ [M1][A1]. Wrong path: $C = 0$ (ignores $s_0$); distance $= s(2)$ (forgets minus $s(0)$).

## 8. Diagrams

```diagram
[
  {"type": "axes", "x": 250, "y": 250, "label": "y=x^2-4x+3 roots 1,3 signs + - +"},
  {"type": "box", "x": 600, "y": 180, "label": "split 0-1,1-3,3-4"},
  {"type": "arrow", "x": 600, "y": 330, "label": "flip middle -4/3"},
  {"type": "box", "x": 850, "y": 250, "label": "total 4, net 4/3"},
  {"type": "axes", "x": 200, "y": 500, "label": "v-t graph area=distance"},
  {"type": "box", "x": 600, "y": 500, "label": "below axis = reversing"},
  {"type": "arrow", "x": 760, "y": 500, "label": "abs for odometer"}
]
```

*Caption — Sign-split area (top) and motion interpretation (bottom). Shade above/below differently; label net vs total explicitly.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "v(t)=3t^2-4t+5 s(0)=2"},
  {"type": "arrow", "x": 360, "y": 300, "label": "integrate UPHILL"},
  {"type": "box", "x": 580, "y": 300, "label": "s=t^3-2t^2+5t+C"},
  {"type": "arrow", "x": 780, "y": 300, "label": "C=2 anchor"},
  {"type": "box", "x": 920, "y": 300, "label": "s(t) done"}
]
```

*Caption — Kinematics uphill with anchor: integrate, then fix $C$ from the initial condition before any evaluation. Unanchored $C$ loses the accuracy marks.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "curves f,g"},
  {"type": "arrow", "x": 280, "y": 300, "label": "crossings?"},
  {"type": "box", "x": 480, "y": 300, "label": "top-bottom"},
  {"type": "arrow", "x": 660, "y": 300, "label": "integrate, abs"},
  {"type": "box", "x": 870, "y": 300, "label": "add regions"}
]
```

*Caption — Between-curves pipeline: crossings bound regions, top-minus-bottom inside, absolute per region. What to label for full marks: crossing $x$-values, the top/bottom verdict with test point, and net-vs-total statement.*

What to label for full marks: bracket $[F]_a^b$ line, roots/crossings, sign chart, flipped values, $+C$ with anchor substitution, units (m, m/s, litres).

## 9. Solved Demo Exam Room

**WAEC essay (timed 10 minutes):** *"Find the total area enclosed between $y = x^2-4x+3$, the $x$-axis, $x = 0$ and $x = 4$."* Minute 0–2: factorise roots $1,3$ [M1]; sketch signs $+ - +$ [M1]. Minute 2–6: three integrals ($4/3$, $-4/3$, $4/3$) [M1][M1]. Minute 6–8: total $= 4$ sq units (flip middle) [A1]; note net $= 4/3$ [A1]. Minute 8–10: checks (symmetry-ish thirds; units²). Wrong-path autopsy: single integral $4/3$ as "area" (zero area marks — that is NET); limits into $f$ not $F$; missing "square units." Speed shortcut: parabola with roots $1,3$ symmetric about $x = 2$ — outer lobes equal ($4/3$ each) by symmetry; compute one, double, add middle.

**JAMB MCQ 1:** *"$\int(3x^2)dx$? A) $x^3+C$ B) $x^3$ C) $6x+C$ D) $3x^3+C$."* Kill logic: B drops $C$ (indefinite!); C differentiates; D skips division. Live: up-and-divide → A.

**JAMB MCQ 2:** *"$\int_0^2 2x\,dx$? A) 4 B) 2 C) $4+C$ D) 0."* Kill logic: C smuggles $C$ into definite; D reverses subtraction; B integrates to $x$? Live: $[x^2]_0^2$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $\int 4x^3dx$: A) $x^4+C$ B) $4x^4+C$ C) $12x^2+C$ D) $x^4$ — **Answer A.** Divide by 4. D drops $C$.
2. $\int_0^2 2x$: A) 4 B) 2 C) $4+C$ D) 0 — **Answer A.** $[x^2]_0^2$.
3. $\int 1/x\,dx$: A) $\ln\|x\|+C$ B) $x^0/0$ C) $1+C$ D) $x+C$ — **Answer A.** The exception.
4. $\int_1^3(2x+1)$: A) 10 B) −10 C) 12 D) 8 — **Answer A.** $12-2$. B reverses.
5. $\int\sqrt{x}$: A) $\tfrac23x^{3/2}+C$ B) $\tfrac12x^{1/2}+C$ C) $2\sqrt{x}+C$ D) $x\sqrt{x}$ — **Answer A.** Up-and-divide.
6. $dy/dx = 3x^2$, $y(1) = 5$: A) $x^3+4$ B) $x^3+5$ C) $x^3$ D) $3x^3+4$ — **Answer A.** $C = 4$.
7. Area below axis $-3/2$: area is A) $3/2$ B) $-3/2$ C) 0 D) 3 — **Answer A.** Flip. B is net.
8. $v = 2t$, $s(0) = 0$; $s(5)$: A) 25 B) 10 C) 50 D) 5 — **Answer A.** $t^2$.
9. $\int_a^a f$: A) 0 B) $f(a)$ C) 1 D) $F(a)$ — **Answer A.** Zero width.
10. $\int_a^b = $: A) $-\int_b^a$ B) $\int_b^a$ C) $2\int_a^b$ D) 0 — **Answer A.** Reversal flips sign.

WAEC structured:

11. $\int_0^2(3x^2-2x+1)dx$. [3] — M1 antiderivative; M1 bracket substitution; A1 $6$.
12. $dy/dx = 3x^2$, through $(1,5)$. [3] — M1 integrate; M1 substitute; A1 $y = x^3+4$.
13. Total vs net area $y = x^2-4x+3$, $0$ to $4$. [6] — M1 roots; M1 three integrals; M1 signs; A1 total $4$; A1 net $4/3$; A1 units + statement.
14. $v = 3t^2-4t+5$, $s(0) = 2$: $s(t)$, distance $0\to2$. [5] — M1 integrate; M1 $C = 2$; A1 $s(t)$; M1 $s(2)-s(0)$; A1 $10$ m.
15. Trapezium $n = 2$ estimate of $\int_0^2 x^2dx$ vs exact. [5] — M1 $h = 1$, values $0,1,4$; M1 formula $\tfrac12(0+2+4)$; A1 $3$; M1 exact $8/3$; A1 comment (overestimate, convex).

Fill in the blank:

16. $\int x^n dx = $ ____ ($n\ne-1$). — **Answer: $\frac{x^{n+1}}{n+1}+C$**.
17. Definite $= F($____$) - F($____$)$. — **Answer: $b$ (top), $a$ (bottom)**.
18. Distance $=$ ____ area; displacement $=$ ____ area. — **Answer: total (absolute); net (signed)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | No $+C$ (indefinite) | Always $+C$ | $x^3+C$ |
| 2 | $+C$ in definite | Cancels — omit | $4$, not $4+C$ |
| 3 | Negative area stated | Flip below-axis | $3/2$ not $-3/2$ |
| 4 | Single integral across roots | Split at roots | Total $4$ vs net $4/3$ |
| 5 | Limits into $f$ | Into $F$ (antiderivative) | Powers rise first |
| 6 | $F(a)-F(b)$ | $F(b)-F(a)$ | Order matters |
| 7 | $C$ ignored ($s_0$) | Anchor every $C$ | $s(0) = 2 \Rightarrow C = 2$ |
| 8 | Distance $=$ net | Split at $v = 0$, abs-add | Reversing motion |
| 9 | $\int 1/x = x^0/0$ | $\ln\|x\|+C$ | Sole exception |

Revision checklist: [ ] Rewrite first [ ] $+C$ (indefinite) [ ] Verify by $d/dx$ [ ] Bracket line shown [ ] Roots found + signs [ ] Negatives flipped [ ] Top-bottom verified [ ] $C$ anchored [ ] Distance/net distinguished [ ] Units (² for area).

Formula sheet box: $\int x^n = \frac{x^{n+1}}{n+1}+C$ · $\int_a^b f = F(b)-F(a)$ · area $= \int\|\cdot\|$ split at roots · between $= \int\|\text{top}-\text{bottom}\|$ · $v = ds/dt$, $a = dv/dt$; $s = \int v$, $v = \int a$ (+anchors) · trapezium $\frac{h}{2}(y_0+2y_1+\ldots+y_n)$.

Next-topic bridge: → `mth-differentiation-maxima.md` — every answer differentiates back to the question (verify!); stationary points become area boundaries, and the trapezium rule's error shrinks exactly where curves flatten (where $f$ is flat).

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $\int 4x^3dx$? — **$x^4+C$.**
2. $\int_0^2 2x\,dx$? — **$4$.**
3. $\int 1/x\,dx$? — **$\ln\|x\|+C$.**
4. $\int_1^3(2x+1)dx$? — **$10$.**
5. $\int\sqrt{x}\,dx$? — **$\tfrac23x^{3/2}+C$.**
6. $dy/dx = 3x^2$, $y(1) = 5$? — **$y = x^3+4$.**
7. Area for integral $-3/2$? — **$3/2$ (flip).**
8. $v = 2t$, $s(0) = 0$: $s(5)$? — **$25$.**
9. $\int_a^a f$? — **$0$.**
10. $\int_a^b$ vs $\int_b^a$? — **Negatives.**
11. $F(b)-F(a)$ order? — **Top minus bottom.**
12. $x^n$ integrates to? — **$x^{n+1}/(n+1)+C$.**
13. Distance vs displacement? — **Total (abs) vs net (signed).**
14. $v = 3t^2-4t+5$, $s(0) = 2$: $C$? — **$2$.**
15. $s(2)-s(0)$ above? — **$12-2 = 10$ m.**
16. Trapezium $n = 2$ for $\int_0^2 x^2$? — **$3$ (vs exact $8/3$).**
17. Verify integration by? — **Differentiating back.**
18. $\int(2x+1)^3$ ($0$ to $1$)? — **$10$ (via $(2x+1)^4/8$).**
19. Roots of $x^2-4x+3$? — **$1, 3$.**
20. Total vs net ($0$ to $4$) above? — **$4$ vs $4/3$.**
21. Between-curves integrand? — **Top minus bottom.**
22. Split points for area? — **Roots/crossings.**
23. Motion reversal split at? — **$v = 0$.**
24. Two constants need? — **Two conditions ($s_0$, $u$).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Area with 5th-degree or fractional powers (same rule, careful arithmetic).
2. "Find $k$ given $\int_0^k 2x = 9$" ($k^2 = 9 \Rightarrow k = 3$, positive).
3. Area between line and curve with TWO crossings (split once, one region).
4. Area entirely below axis ($y = x-3$ on $[0,2]$: $|{-4}| = 4$).
5. Velocity with $v(0)$ AND $s(0)$ (two anchors, two integrations).
6. "Show total $= 4$" verification style (bracket work marked).
7. Trapezium with $n = 4$ (halve $h$, double strips).
8. Indefinite with initial VELOCITY ($v(0) = u$ fixes $C_1$).
9. Max height via $v = 0$ then $s(t)$ (calculus both ways).
10. Differential equation $dy/dx = 3x^2+1$, $y(0) = 4$ ($y = x^3+x+4$).
11. "Find $C$ given curve through $(0,3)$" for rate problems.
12. Shaded-area geometry cross-check (count squares estimate vs integral).

## 14. Appendix C — Speed Sheet + Cross Links

- Rewrite first; power UP then divide; $+C$ indefinite, none definite.
- Bracket $[F]_a^b$; top-feed, bottom-feed, subtract.
- Roots → signs → integrate → flip → add; top-minus-bottom between.
- Uphill needs anchors; distance $=$ abs, displacement $=$ net.
- Verify by differentiating; units (m, m/s, sq units).
- Cross links: integration ↔ differentiation (inverse pair); stationary → boundaries; trapezium ↔ mensuration estimates; kinematics ↔ motion graphs (physics).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Find $k>0$ given $\int_0^k 2x\,dx = 9$. $[x^2]_0^k = k^2 = 9$ [M1]. $k = 3$ (reject $-3$: upper limit direction? accept $3$; note $\int_0^{-3} = 9$ too — signed!) [M1][A1][A1]. Lesson: limits carry signs; state assumptions.
2. Area entirely below: $y = x-3$ on $[0,2]$. Integral: $[\tfrac12x^2-3x]_0^2 = 2-6 = -4$ [M1][M1]. Area $= 4$ sq units [A1]. Sketch confirms below axis [A1]. Lesson: negative integral ≠ negative area.
3. $v(t) = 6t-t^2$ (particle, $s(0) = 0$): distance $0\to8$. $v = 0$ at $t = 0,6$: reverses at 6 [M1]. $s = 3t^2-t^3/3$: $s(6) = 108-72 = 36$; $s(8) = 192-170.67 = 21.33$ [M1][M1]. Distance $= 36+|36-21.33|$? $= 36+14.67 = 50.67$ m [A1][A1]. Lesson: split at $v = 0$; odometer adds.
4. $dy/dx = 3x^2+1$, $y(0) = 4$ + verify. $y = x^3+x+4$ [M1][A1]. Check $y' = 3x^2+1$ ✓, $y(0) = 4$ ✓ [A1][A1]. Lesson: two ticks (equation + condition).
5. Trapezium $n = 4$ for $\int_0^2 x^2dx$ vs exact. $h = 0.5$: values $0,0.25,1,2.25,4$ [M1]. $\approx \tfrac{0.5}{2}(0+0.5+2+4.5+4) = 2.75$ [M1][A1]. Exact $8/3 \approx 2.667$; error $0.083$ (convex overestimates) [A1][A1]. Lesson: finer strips, smaller error.

## 16. Exam-Day One-Page Recall

- Power UP, divide; $+C$ indefinite; bracket TOP-minus-BOTTOM definite.
- Roots → signs → split → flip → add; between: top−bottom.
- Anchors fix every $C$; distance abs, displacement net; split at $v = 0$.
- Verify by differentiating; trapezium $\frac{h}{2}$ ends-once-middle-twice.
- Bracket line shown; roots stated; units (m, m/s, sq units).

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) indefinite + through-point (3) + (b) definite evaluation (3) + (c) area with sign split (5) + (d) kinematics/uphill (4).
- JAMB pattern: power-rule MCQ + bracket-substitution MCQ + $+C$ presence MCQ + area-flip MCQ.
- Marks hide in: $[F]_a^b$ bracket (1), root list (1), per-region integrals (2), flip statement (1), anchor substitution (1).
- Time split (13 marks): integrate 2 min, definite 2, area 5, kinematics 4.
- If area looks negative: STOP — split at roots, flip, re-add; paint can't be negative.
- Final 10: (1) rewritten first? (2) $+C$ (indefinite)? (3) bracket shown? (4) roots found? (5) signs charted? (6) negatives flipped? (7) top−bottom (between)? (8) $C$ anchored? (9) net vs total stated? (10) units?
