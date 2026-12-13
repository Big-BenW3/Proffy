---
topic_id: mth-differentiation-maxima
title: Differentiation and Maxima/Minima
level: SS3 › Calculus
prerequisites: [indices-log-surds, linear-quadratic-equations, coordinate-geometry]
learning_outcomes:
  - Differentiate polynomials and simple functions from first principles and by rule
  - Find gradients, tangents/normals and rates of change
  - Locate stationary points, classify max/min/inflexion and optimise word problems
---

# Differentiation and Maxima/Minima

## 1. Hook — Why It Matters (WAEC 10–14 Marks + JAMB 3–4 Yearly)

Differentiation is SS3's highest-yield calculus: differentiate from first principles or by rule (4–5 marks), tangent/normal (4 marks), stationary points + nature (4–5 marks), optimisation word problem (5 marks). JAMB asks 3–4 yearly. Examiner complaints: "power was multiplied but exponent not reduced," "stationary points were found but not classified," and "second derivative test was applied without finding points first." All three die here.

Nigerian uses: (a) Business — profit $P(x)$ maximised where $P'(x) = 0$ (how many bags maximise profit?). (b) Construction — strongest beam / largest-area fence with fixed wire. (c) Motion — velocity is $ds/dt$, acceleration $dv/dt$ (danfo speed trap maths). (d) Farming — max yield vs fertiliser. (e) Data bundles — marginal cost is a derivative.

Target: differentiate any polynomial in 30 s, tangent/normal in 2 min, stationary points classified in 3 min, optimisation set up via ONE variable in 4 min.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Gradient function $dy/dx$ | Speedometer for curves — steepness everywhere | $\frac{dy}{dx} = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}$ | $y = x^2 \Rightarrow 2x$ |
| 2 | Power rule | Bring the power DOWN, then drop it by one | $\frac{d}{dx}x^n = nx^{n-1}$ (constants die: $\frac{d}{dx}c = 0$) | $3x^4 \to 12x^3$ |
| 3 | First principles | Zoom until the curve looks straight | Limit of chord gradients as $h\to0$ | Expand $(x+h)^n$, cancel, limit |
| 4 | Tangent | Rope touching the hill at exactly one spot | Line through $(x_0,y_0)$ with $m = f'(x_0)$ | $y-y_0 = m(x-x_0)$ |
| 5 | Normal | Flagpole square to the rope | Perpendicular: $m_N = -1/m_T$ through same point | Product $-1$ |
| 6 | Stationary point | Flat resting spots on the hike | $f'(x) = 0$; $x$-values solve, $y$ by substitution | $y = x^3-3x$: $x = \pm1$ |
| 7 | Maximum / minimum | Hilltop / valley bottom | Sign change $+\to-$ (max), $-\to+$ (min) in $f'$ | Or $f''<0$ max, $>0$ min |
| 8 | Point of inflexion | Flat saddle — pause, then continue same way | $f' = 0$ (or $f'' = 0$) with NO sign change | $y = x^3$ at $0$ |
| 9 | Second derivative $f''$ | Curvature: smile or frown | $f'' = \frac{d^2y}{dx^2}$; $>0$ ∪ (min), $<0$ ∩ (max) | Test after stationary |
| 10 | Rate of change | How fast the tank fills per minute | $dy/dt = dy/dx\cdot dx/dt$ (chain) | $dV/dt$ via $dr/dt$ |
| 11 | Optimisation | Biggest farm from fixed fencing | One-variable function, $'=0$, classify, verify ends | Constraint eliminates a variable |
| 12 | Increasing/decreasing | Uphill / downhill stretches | $f'>0$ rising; $f'<0$ falling | Intervals between stationary |

Memory anchor: "Multiply by POWER, reduce POWER by one (constants CRY — they become zero). Flat spots: ZERO the derivative. Smile ($f''>0$) holds water = MINIMUM."

## 3. Concept 1 — First Principles to Power Rule (Full Derivation)

Intuition: gradient between two NEARBY points; let them merge — the chord becomes the tangent.

Full derivation for $f(x) = x^2$ (WAEC's favourite proof):

$$f'(x) = \lim_{h\to0}\frac{(x+h)^2-x^2}{h} = \lim_{h\to0}\frac{2xh+h^2}{h} = \lim_{h\to0}(2x+h) = 2x$$

For $x^3$: $(x+h)^3 = x^3+3x^2h+3xh^2+h^3$: difference quotient $= 3x^2+3xh+h^2 \to 3x^2$. Pattern: $nx^{n-1}$ — binomial's second term dominates.

Power rule + linearity (term-by-term):

$$y = 4x^3-5x^2+7x-9 \Rightarrow \frac{dy}{dx} = 12x^2-10x+7-0 = 12x^2-10x+7$$

Roots/fractions first rewrite: $\sqrt{x} = x^{1/2} \to \tfrac12x^{-1/2} = \frac{1}{2\sqrt{x}}$; $\frac{1}{x^2} = x^{-2} \to -2x^{-3} = \frac{-2}{x^3}$.

Product/quotient glimpses (SS3 depth): $(uv)' = u'v+uv'$; $(u/v)' = (u'v-uv')/v^2$ — WAEC occasionally; chain $(f(g))' = f'(g)g'$ for $(2x+1)^3 \to 3(2x+1)^2(2) = 6(2x+1)^2$.

Nigerian examples: (1) Height $h = 20t-5t^2$: velocity $20-10t$ (derivative); max at $t = 2$. (2) Cost $C = 1000+50n$: marginal cost $50$/bag (derivative of linear = rate).

Memory trick: "DOWN then DOWN-ONE ($nx^{n-1}$). Rewrite ROOTS and 1/x FIRST ($x^{1/2}$, $x^{-2}$) — the rule only eats powers."

JAMB trap warning: differentiating constants to $1$ or $x$ ($d/dx(9) = 0$, not $9$ or $1$). And $(2x+1)^3 \to 3(2x+1)^2$ forgetting the inner $×2$ (chain) — JAMB lists it.

## 4. Concept 2 — Tangents, Normals, Rates (Gradient in Action)

Intuition: $f'(x_0)$ is the speedometer reading AT that point — tangent borrows it; normal flips it; rates chain it.

Tangent drill: $y = x^2-4x+3$ at $x = 1$: $y = 0$; $y' = 2x-4$: $m = -2$: $y-0 = -2(x-1) \Rightarrow y = -2x+2$. Normal: $m_N = 1/2$: $y = \tfrac12(x-1) = \tfrac12x-\tfrac12$. Verify product $(-2)(1/2) = -1$ ✓.

Parallel/perpendicular tangents: tangent parallel to $y = 2x+1$: set $f' = 2$: $2x-4 = 2 \Rightarrow x = 3$: point $(3,0)$: line $y = 2x-6$. "Normal parallel to…" means $m_T$ perpendicular to given — convert twice carefully.

Rates (chain): balloon $V = \tfrac43\pi r^3$, $dr/dt = 2$ cm/s at $r = 5$: $dV/dt = 4\pi r^2\cdot dr/dt = 4\pi(25)(2) = 200\pi$ cm³/s. Ladder sliding (related rates): $x^2+y^2 = 169$: $2x\,dx/dt+2y\,dy/dt = 0$ — implicit differentiation.

Increasing/decreasing: $f = x^3-3x$: $f' = 3x^2-3 = 3(x-1)(x+1)$: rising $(-\infty,-1)\cup(1,\infty)$; falling $(-1,1)$.

Nigerian examples: (1) Tank $r = 1$ m filling $dV/dt = 0.5$ m³/min: $dh/dt = 0.5/(\pi) \approx 0.159$ m/min. (2) Election vote-rate: $dV/dt$ from cumulative curve gradient.

Memory trick: "Tangent TAKES $f'$; Normal NEGATES-and-flips ($-1/m$). Rates: CHAIN the derivatives ($dy/dt = dy/dx\cdot dx/dt$)."

JAMB trap warning: normal gradient $= -1/m$, NOT $-m$ or $1/m$ — JAMB lists both. And tangent "at $x = 1$" needs $y$ computed FIRST — using $(1,?)$ unsolved loses the equation mark.

## 5. Concept 3 — Stationary Points and Classification (Two Tests)

Intuition: flat spots where the hike pauses — hilltop (max), valley (min), saddle (inflexion). First-derivative sign chart is the ground truth; second derivative is the shortcut.

Full drill: $y = x^3-3x+2$: $y' = 3x^2-3 = 0 \Rightarrow x = \pm1$ [solve]; $y(-1) = 4$, $y(1) = 0$: points $(-1,4),(1,0)$ [substitute BOTH coordinates — "stationary point" needs $(x,y)$!].

First-derivative test: sign of $3x^2-3$: $x<-1$: $+$; $-1<x<1$: $-$; $x>1$: $+$: $(-1,4)$: $+\to-$ MAX; $(1,0)$: $-\to+$ MIN.

Second-derivative test: $y'' = 6x$: at $-1$: $-6<0$ MAX ✓; at $1$: $6>0$ MIN ✓. Inflexion: $y'' = 0$ AND sign change of $f'$ absent: $y = x^3$: $y' = 3x^2 = 0$ at $0$; sign $+$ both sides → inflexion $(0,0)$.

Edge: $y = x^4$: $y' = 4x^3 = 0$ at $0$; $y'' = 12x^2 = 0$ (test inconclusive!) → sign chart: $-\to+$ MIN. Lesson: $f'' = 0$ means "use the sign chart."

Nigerian examples: (1) Profit $P = -2x^2+40x-100$: $P' = -2(2x-20)$… $P' = -4x+40 = 0 \Rightarrow x = 10$; $P'' = -4<0$ MAX $= 100$. (2) Fencing: $A = x(20-2x)$: $A' = 20-4x = 0 \Rightarrow x = 5$, $20\times10$? sides $5,10$: max $50$ m².

Memory trick: "Find FLAT ($f'=0$), name POINTS ($(x,y)$ both!), test with SIGN-chart (truth) or SECOND-derivative (shortcut: negative = naximum… $f''<0$ MAX)."

JAMB trap warning: stating "$x = 1$ is the maximum" (x-only) — WAEC demands the POINT $(1,0)$. And classifying by $f''$ at a NON-stationary point (meaningless) — order: solve first, test second.

## 6. Concept 4 — Optimisation Word Problems (Constraint → One Variable)

Intuition: two variables, one constraint — use the constraint to MURDER one variable, then it's a stationary-point problem.

Protocol: (1) name variables + write constraint; (2) target function in one variable; (3) differentiate, zero, classify; (4) answer in WORDS with units; (5) endpoints sanity (lengths $> 0$).

Fence drill: 40 m wire, rectangle against a wall (3 sides): $2x+y = 40 \Rightarrow y = 40-2x$: $A = xy = 40x-2x^2$: $A' = 40-4x = 0 \Rightarrow x = 10$, $y = 20$: $A_{\max} = 200$ m²; $A'' = -4<0$ MAX ✓. Endpoints $x\to0$ or $20$: $A\to0$ — interior max confirmed.

Open-box drill (WAEC classic): square $x$ cut from $12\times12$ sheet: $V = x(12-2x)^2$: expand or chain: $V' = (12-2x)^2+x(2)(12-2x)(-2) = (12-2x)(12-2x-4x) = (12-2x)(12-6x) = 0$: $x = 6$ (reject: zero width) or $x = 2$: box $8\times8\times2$: $V = 128$ cm³ MAX (check $V''$ or endpoints $0,6\to0$).

Cost minimisation: $C = 2x+8/x$: $C' = 2-8/x^2 = 0 \Rightarrow x^2 = 4 \Rightarrow x = 2$ (positive): $C'' = 16/x^3>0$ MIN.

Nigerian examples: (1) Kiosk: fixed iron sheets → max floor area. (2) Sachet water: fixed material → max volume carton (box drill).

Memory trick: "CONSTRAINT kills a variable (substitute!). Then FLAT-SPOT the rest. REJECT silly roots (negative lengths, zero widths). ANSWER in words + units."

JAMB trap warning: optimising in TWO variables (setting partial-ish nonsense) — always substitute constraint FIRST. And forgetting classification (max vs min) — WAEC withholds the final A without $f''$ or endpoints.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Differentiate $y = 4x^3-5x+9$. $12x^2-5+0$ [M1][M1][A1]. Wrong path: $12x^3$ (no reduction) or $9\to1$.

**Example 2 (easy):** $y = x^2-4x+3$ at $x = 1$: tangent + normal. Point $(1,0)$ [M1]; $m = -2$ [M1]; tangent $y = -2x+2$ [A1]; normal $y = \tfrac12x-\tfrac12$ [A1]. Wrong path: $m_N = 2$ or $-(-2)$.

**Example 3 (medium):** First principles $f(x) = x^2 \to 2x$. Quotient $\frac{2xh+h^2}{h}$ [M1]; cancel $2x+h$ [M1]; limit $2x$ [A1]. Wrong path: setting $h = 0$ before cancelling (0/0).

**Example 4 (medium):** Stationary $y = x^3-3x+2$. $y' = 0 \Rightarrow x = \pm1$ [M1][M1]; points $(-1,4),(1,0)$ [A1]; $y'' = 6x$: max/min verdicts [M1][A1]. Wrong path: $x$-only answers.

**Example 5 (hard / WAEC essay):** Fence 40 m (3 sides): max area. Constraint $y = 40-2x$ [M1]; $A = 40x-2x^2$ [M1]; $A' = 0 \Rightarrow x = 10$, $y = 20$ [M1]; $A''<0$ max $200$ m² [A1][A1]. Wrong path: 4-sided $xy$ with $2x+2y = 40$ (ignores wall) → $100$ m² (wrong model).

**Example 6 (hard / WAEC essay):** Box from $12\times12$, squares $x$: max $V$. $V = x(12-2x)^2$ [M1]; $V' = (12-2x)(12-6x)$ [M1][M1]; $x = 2$ (reject 6) [A1]; $V_{\max} = 128$ cm³ [A1]. Wrong path: keeping $x = 6$ (degenerate flat sheet).

## 8. Diagrams

```diagram
[
  {"type": "axes", "x": 250, "y": 250, "label": "y=x^3-3x+2 max(-1,4) min(1,0)"},
  {"type": "box", "x": 600, "y": 180, "label": "y'=3x^2-3=0 -> +-1"},
  {"type": "arrow", "x": 600, "y": 330, "label": "sign + - + / y''=-6,6"},
  {"type": "box", "x": 850, "y": 250, "label": "MAX MIN"},
  {"type": "box", "x": 200, "y": 500, "label": "tangent m=-2 at (1,0)"},
  {"type": "arrow", "x": 520, "y": 500, "label": "normal m=1/2"},
  {"type": "box", "x": 790, "y": 500, "label": "product -1 OK"}
]
```

*Caption — Stationary analysis (top) and tangent/normal pair (bottom). Students must mark flat spots, sign zones, and verify $m_T\times m_N = -1$.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "2x+y=40"},
  {"type": "arrow", "x": 300, "y": 300, "label": "y=40-2x kill variable"},
  {"type": "box", "x": 520, "y": 300, "label": "A=40x-2x^2"},
  {"type": "arrow", "x": 700, "y": 300, "label": "A'=0 -> x=10"},
  {"type": "box", "x": 890, "y": 300, "label": "200 m2 MAX"}
]
```

*Caption — Optimisation pipeline: constraint eliminates, derivative locates, second derivative confirms. One-variable line must appear before differentiating.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "(x+h)^2 - x^2 over h"},
  {"type": "arrow", "x": 340, "y": 300, "label": "expand 2xh+h^2"},
  {"type": "box", "x": 560, "y": 300, "label": "2x+h"},
  {"type": "arrow", "x": 700, "y": 300, "label": "h->0"},
  {"type": "box", "x": 870, "y": 300, "label": "2x"}
]
```

*Caption — First-principles squeeze: expand, cancel $h$, then limit. What to label for full marks: the limit symbol on every line until the last, the cancellation, and the final gradient function — killing $h$ early scores zero.*

What to label for full marks: $\lim_{h\to0}$ lines, power-rule $nx^{n-1}$ per term, point $(x_0,y_0)$, both gradients with product check, sign chart, $f''$ verdict.

## 9. Solved Demo Exam Room

**WAEC essay (timed 10 minutes):** *"A farmer has 40 m of wire to fence three sides of a rectangular plot against a wall. Find the maximum area."* Minute 0–2: $2x+y = 40$, $A = xy$ [M1]. Minute 2–4: $A = 40x-2x^2$ [M1]. Minute 4–6: $A' = 40-4x = 0 \Rightarrow x = 10$, $y = 20$ [M1][A1]. Minute 6–8: $A'' = -4 < 0$ MAX; $A = 200$ m² [M1][A1]. Minute 8–10: endpoints $0$ (both ends $A = 0$), words "10 m out from wall, 20 m along" + units. Wrong-path autopsy: 4-sided model ($x = 10$, $y = 10$, $100$ m² — answers different question); no classification (loses final A); missing units. Speed shortcut: for $A = ax-bx^2$, max at $x = a/2b$ (vertex formula) — verify by differentiating once.

**JAMB MCQ 1:** *"If $y = 3x^4$: $dy/dx$? A) $12x^3$ B) $12x^4$ C) $3x^3$ D) $x^3$."* Kill logic: B skips reduction; C/D drop the multiplier. Live: down-and-down-one → A.

**JAMB MCQ 2:** *"Stationary $y = x^3-3x$: A) max $(-1,2)$, min $(1,-2)$ B) min $(-1,2)$ C) inflexion only D) $(-1,2)$ only."* Kill logic: B flips nature; C/D incomplete. Live: $y' = 3(x-1)(x+1)$; sign $+ - +$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $y = 4x^3$: $y'$? A) $12x^2$ B) $12x^3$ C) $4x^2$ D) $x^2$ — **Answer A.** Down-and-down-one.
2. $d/dx(9)$: A) 0 B) 9 C) 1 D) $9x$ — **Answer A.** Constants die.
3. $y = x^{1/2}$: A) $\frac{1}{2\sqrt{x}}$ B) $\frac12x$ C) $\sqrt{x}/2$… — **Answer A.** $\tfrac12x^{-1/2}$.
4. Tangent $y = x^2$ at $x = 1$ gradient: A) 2 B) 1 C) 0 D) −2 — **Answer A.** $y' = 2x$.
5. Normal to above: gradient A) $-1/2$ B) $-2$ C) $2$ D) $1/2$ — **Answer A.** $-1/2$.
6. Stationary of $x^2-4x+3$: A) $x = 2$ (min) B) $x = 2$ (max) C) $x = -2$ D) none — **Answer A.** $y' = 2x-4$; $y'' = 2>0$.
7. $f''<0$ at stationary: A) max B) min C) inflexion D) increasing — **Answer A.** Frown = max.
8. $(2x+1)^3$ derivative: A) $6(2x+1)^2$ B) $3(2x+1)^2$ C) $6x^2$ D) $3(2x+1)$ — **Answer A.** Chain $\times2$. B forgets inner.
9. $y = 1/x^2$: A) $-2/x^3$ B) $-1/x^3$ C) $2/x$ D) $-2x$ — **Answer A.** $x^{-2} \to -2x^{-3}$.
10. $y = x^3$ at $0$: A) inflexion B) max C) min D) undefined — **Answer A.** No sign change.

WAEC structured:

11. First principles: $f(x) = x^2$. [4] — M1 quotient; M1 expansion; M1 cancellation; A1 $2x$ (limit notation throughout).
12. $y = x^2-4x+3$ at $x = 1$: tangent + normal. [5] — M1 point; M1 $m_T$; A1 tangent; M1 $m_N$; A1 normal.
13. Stationary points of $y = x^3-3x+2$ + nature. [6] — M1 $y'$; M1 solve; A1 points; M1 test ($y''$ or chart); A1 max $(-1,4)$; A1 min $(1,0)$.
14. Fence 40 m, 3 sides: max area. [6] — M1 constraint; M1 one-variable $A$; M1 $A' = 0$; A1 dimensions; A1 area $200$ m²; A1 classification + units.
15. Box $12\times12$, cut $x$: max volume. [6] — M1 $V$ setup; M1 $V'$; M1 solve $x = 2,6$; A1 reject $6$; A1 $V = 128$; A1 units + verdict.

Fill in the blank:

16. $\frac{d}{dx}x^n = $ ____. — **Answer: $nx^{n-1}$**.
17. Normal gradient $= -1/$____. — **Answer: $m_T$ (tangent gradient)**.
18. $f''>0$ (smile) at stationary = ____. — **Answer: minimum**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | No exponent reduction | $nx^{n-1}$ | $12x^2$ not $12x^3$ |
| 2 | Constants → $1$ | Constants → $0$ | $d/dx(9) = 0$ |
| 3 | Chain inner forgotten | Multiply by inner $'$ | $6(2x+1)^2$ |
| 4 | $x$-only stationary | Points need $(x,y)$ | $(-1,4)$, $(1,0)$ |
| 5 | Classify without solving | Solve $f' = 0$ first | Order matters |
| 6 | Normal $= -m$ | $-1/m$ | $(-2) \to 1/2$ |
| 7 | Two-variable optimisation | Substitute constraint first | $A(x)$ only |
| 8 | Keep degenerate roots | Reject $x = 6$ (flat) | Physical check |
| 9 | $h = 0$ before cancelling | Limit LAST | 0/0 alarm |

Revision checklist: [ ] Rewrite roots/reciprocals first [ ] Term-by-term $nx^{n-1}$ [ ] Point found before tangent [ ] $m_T\times m_N = -1$ [ ] $f' = 0$ solved [ ] Both coordinates stated [ ] Nature tested [ ] Constraint substituted [ ] Degenerates rejected [ ] Units + words.

Formula sheet box: $\frac{d}{dx}x^n = nx^{n-1}$ · $y-y_0 = m(x-x_0)$ · $m_N = -1/m_T$ · stationary $f' = 0$ · $f''>0$ min, $<0$ max, $=0$ chart · chain $\frac{dy}{dt} = \frac{dy}{dx}\frac{dx}{dt}$ · vertex of $ax^2+bx+c$ at $x = -b/2a$.

Next-topic bridge: → `mth-integration-area.md` — differentiation reversed: $f'$ back to $f$ (+$C$); stationary points become area boundaries, and velocity $v(t)$ integrates to displacement.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $d/dx(4x^3)$? — **$12x^2$.**
2. $d/dx(9)$? — **$0$.**
3. $d/dx(\sqrt{x})$? — **$1/(2\sqrt{x})$.**
4. $d/dx(1/x^2)$? — **$-2/x^3$.**
5. $d/dx((2x+1)^3)$? — **$6(2x+1)^2$ (chain!).**
6. Tangent $y = x^2$ at $x = 1$? gradient — **$2$.**
7. Normal gradient above? — **$-1/2$.**
8. Stationary $x^2-4x+3$? — **$x = 2$ (min).**
9. $f''<0$ at stationary? — **Max.**
10. $y = x^3$ at $0$? — **Inflexion.**
11. Vertex $ax^2+bx+c$ at? — **$x = -b/2a$.**
12. $A = 40x-2x^2$ max at? — **$x = 10$ ($A = 200$).**
13. First-principles limit symbol? — **$\lim_{h\to0}$ on every line till last.**
14. Increasing where? — **$f'>0$.**
15. $P = -2x^2+40x-100$ max? — **$x = 10$, $P = 100$.**
16. $C = 2x+8/x$ min? — **$x = 2$ ($C''>0$).**
17. Box $12\times12$, cut $x$: $V$? — **$x(12-2x)^2$; max $128$ at $x = 2$.**
18. $y-y_0$ tangent form? — **$m(x-x_0)$.**
19. $m_N$ from $m_T$? — **$-1/m_T$.**
20. Rate $V = \tfrac43\pi r^3$, $dr/dt = 2$, $r = 5$? — **$dV/dt = 200\pi$.**
21. $f' = 3(x-1)(x+1)$ signs? — **$+,-,+$ → max $-1$, min $+1$.**
22. Reject $x = 6$ in box? — **Degenerate (zero width).**
23. $(uv)'$? — **$u'v+uv'$.**
24. $(u/v)'$? — **$(u'v-uv')/v^2$.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Tangent parallel to given line ($f' = m_{given}$, solve for $x$).
2. Normal parallel to given line (convert twice: $m_T \perp$ given).
3. "Show $(1,2)$ is a maximum" (evaluate $f',f''$ — verification style).
4. Point of inflexion with $f'' = 0$ but sign-chart proof required.
5. Curve sketching (intercepts + stationary + ends).
6. Small-change approximation ($\delta y \approx f'\delta x$) as extension.
7. Velocity-time max height ($v = 0$ point).
8. Cost minimisation with fractions ($C = 2x+8/x$ done above).
9. Cylinder optimisation (fixed surface, max volume — $h = 2r$ result).
10. "Find range of $k$ for two stationary points" ($f' = 0$ quadratic with $D>0$).
11. Implicit rates (ladder sliding: $2x\,dx/dt+2y\,dy/dt = 0$).
12. Second-derivative-at-non-stationary trap (meaningless — solve first!).

## 14. Appendix C — Speed Sheet + Cross Links

- Rewrite roots/reciprocals as powers FIRST.
- Down-and-down-one; chain inner factor never forgotten.
- Point before tangent; $m_T\times m_N = -1$ check.
- $f' = 0$ → both coordinates → sign-chart or $f''$ → words + units.
- Constraint kills a variable; reject degenerates; endpoints check.
- Cross links: gradients → coordinate geometry; stationary → area boundaries (integration); velocity/acceleration → kinematics (integration); optimisation → profit models (percentages).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Tangent parallel to $y = 2x+1$ on $y = x^2-4x+3$. $f' = 2x-4 = 2 \Rightarrow x = 3$ [M1][M1]. Point $(3,0)$; line $y = 2x-6$ [A1][A1]. Verify gradient $2$ ✓ [hygiene]. Lesson: set $f'$ equal to target slope.
2. Curve sketch: $y = x^3-3x+2$ (intercepts, stationary, ends). $y(0) = 2$; roots: $x = 1$ (double? $f = (x-1)^2(x+2)$: roots $1,1,-2$) [M1][M1]. Max $(-1,4)$, min $(1,0)$; ends $-\infty\to+\infty$ [A1][A1]. Lesson: factor reveals double root (touches at $x = 1$).
3. Cylinder: fixed surface $54\pi$, max volume (show $h = 2r$). $2\pi r^2+2\pi rh = 54\pi \Rightarrow h = 27/r-r$ [M1]. $V = 27\pi r-\pi r^3$: $V' = 27\pi-3\pi r^2 = 0 \Rightarrow r = 3$ [M1][M1]. $h = 6 = 2r$ ✓; $V''<0$ max [A1][A1]. Lesson: elegant $h = 2r$ worth memorising.
4. Small change: $\sqrt{101}$ via linearisation at $100$. $f = \sqrt{x}$, $f' = 1/(2\sqrt{x})$ [M1]. $\delta y \approx f'(100)(1) = 1/20 = 0.05$ [M1]. $\approx 10.05$ (true $10.0499$) [A1][A1]. Lesson: tangent approximates nearby values.
5. Range of $k$ for $f = x^3+kx+1$ to have two stationary points. $f' = 3x^2+k = 0$: need $k<0$ (two real: $\pm\sqrt{-k/3}$) [M1][M1][A1]. At $k = 0$: terrace (inflexion); $k>0$: strictly rising [A1]. Lesson: $f' = 0$ discriminant logic.

## 16. Exam-Day One-Page Recall

- Rewrite powers; down-and-down-one; chain factor; constants die.
- Stationary: $f' = 0$ → points → chart/$f''$ → words + units.
- Tangent: point, $m$, equation; normal $-1/m$; product checked.
- Optimisation: constraint kills variable; classify; reject degenerates.
- First principles: expand, cancel $h$, limit last — notation every line.

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) differentiate/rule or first-principles (4) + (b) tangent/normal (4) + (c) stationary + nature (4) + (d) optimisation (5–6).
- JAMB pattern: power-rule one-liner + chain-rule trap + stationary-$x$ MCQ + normal-gradient MCQ.
- Marks hide in: $\lim$ notation (1), $m_T\times m_N = -1$ check (1), both point coordinates (1), sign chart or $f''$ (1–2), words+units verdict (1).
- Time split (14 marks): differentiate 3 min, tangent 3, stationary 4, optimisation 4.
- If $f'' = 0$: abandon shortcut, draw the sign chart (ground truth never fails).
- Final 10: (1) rewritten powers? (2) $nx^{n-1}$? (3) chain inner? (4) point found? (5) $m_N=-1/m$? (6) $f'=0$ solved? (7) both coords? (8) nature tested? (9) constraint substituted? (10) degenerates rejected?
