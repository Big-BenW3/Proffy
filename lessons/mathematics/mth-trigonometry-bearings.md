---
topic_id: mth-trigonometry-bearings
title: Trigonometry, Elevation and Bearings
level: SS2 › Trigonometry
prerequisites: [plane-geometry-circles, Pythagoras, similar-triangles]
learning_outcomes:
  - Apply SOHCAHTOA, sine/cosine rules and area formula to solve triangles
  - Evaluate standard angles and solve trig equations in ranges (CAST)
  - Solve angle of elevation/depression and three-figure bearing problems with diagrams
---

# Trigonometry, Elevation and Bearings

## 1. Hook — Why It Matters (WAEC 8–12 Marks + JAMB 3–4 Yearly)

Trigonometry is WAEC's most feared — and most generous — section: right-triangle/SOHCAHTOA (3 marks), sine/cosine rule (4–5 marks), elevation/depression (4–5 marks), bearings traverse (5–6 marks): 12+ marks for students who DRAW. The Chief Examiner repeats yearly: "candidates could not illustrate the problem in a diagram" and "sine rule was applied where cosine rule was required." JAMB asks 3–4 yearly, mostly triples, standard angles and back bearings. This lesson makes diagram-first reflex automatic.

Nigerian uses: (a) NEPA poles — height from shadow angle (elevation). (b) Keke/marwa navigation — bearings are literal directions. (c) Roofing — pitch angles from span and height. (d) Football — shot angle from goalposts (sine rule in the wild). (e) Surveying — traverse legs resolve into Eastings/Northings.

Target: SOHCAHTOA in 30 s, rule-choice (sine vs cosine) in 10 s, elevation/depression diagram in 60 s, bearings traverse with North lines always.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | SOHCAHTOA | Name-tags for three ladders: Sin/Opposite, Cos/Adjacent, Tan | $\sin = O/H$, $\cos = A/H$, $\tan = O/A$ (angle's own sides) | 3-4-5: $\sin = 3/5$ |
| 2 | Hypotenuse | The longest ladder, opposite the square corner | Side opposite $90°$; largest side | Always denominator for sin/cos |
| 3 | Sine / cosine rule | Any-triangle tools: ASA-tool vs SAS-tool | Sine: $\frac{a}{\sin A} = \frac{b}{\sin B}$; cosine: $c^2 = a^2+b^2-2ab\cos C$ | ASA→sine; SAS→cosine |
| 4 | Area of triangle | Half the fenced parallelogram, angled version | $\tfrac12ab\sin C$ (two sides + included angle) | $a = 5$, $b = 6$, $C = 30° \to 7.5$ |
| 5 | Elevation / depression | Looking UP at hawk / hawk looking DOWN at you | From horizontal; depression $A\to B$ = elevation $B\to A$ (alternate) | Both $30°$ in one diagram |
| 6 | Bearing | Keke direction counted clockwise from North | Three figures ($070°$); back bearing $\pm180°$ | Forward $070°$ → back $250°$ |
| 7 | Back bearing | The road home | Add 180 if $<180$; subtract if $\ge180$ | $290° \to 110°$ |
| 8 | CAST/ASTC | Sign map of the four quarters | Q1 All+, Q2 Sin+, Q3 Tan+, Q4 Cos+ | $\sin150° = +\tfrac12$ |
| 9 | Reference angle | The small soldier inside every big angle | Acute angle to the $x$-axis; trig value up to sign | $150° \to 30°$; $225° \to 45°$ |
| 10 | Standard angles | The memorised trio | $30°$: $(\tfrac12,\tfrac{\sqrt3}{2},\tfrac{1}{\sqrt3})$; $45°$: $(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},1)$; $60°$ flipped | $\tan60 = \sqrt3$ |
| 11 | Ambiguous case | Fork in the road — two triangles fit | SSA with opposite side shorter: $\theta$ and $180-\theta$ | Check $h = b\sin A$ |
| 12 | Angle notation | Name the corner you're standing in | Opp/adj relative to THE angle, not the tower top | Wrong vertex = swapped ratio |

Memory anchor: "SOH-CAH-TOA chanted as So-Ca-Toa." "Bearing: three figures ALWAYS (070 not 70). Back: BELOW 180 ADD, ABOVE SUBTRACT." "CAST runs Clockwise from Q1: All, Sin, Tan, Cos — All Students Take Calculus."

## 3. Concept 1 — SOHCAHTOA, Pythagoras, Triples, Standard Angles

Intuition: label FROM the angle — stand in the corner, point at the hypotenuse (longest), the side facing you is opposite, the one under your feet adjacent.

Derivations: from $a^2+b^2 = c^2$ divide by $c^2$: $\sin^2\theta+\cos^2\theta = 1$. Standard triangles: equilateral side 2 halved → 30-60-90 sides $1,\sqrt3,2$: $\sin30 = 1/2$, $\cos30 = \sqrt3/2$, $\tan30 = 1/\sqrt3$; isosceles legs 1 → 45-45-90 hyp $\sqrt2$: $\sin45 = \cos45 = 1/\sqrt2$, $\tan45 = 1$.

Triples bank (memorise): 3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-12-15 (×3), 6-8-10 (×2). Ladder 13 m reaching 12 m up: ground $\sqrt{169-144} = 5$ (5-12-13) — no calculator. $\sin(\text{ground angle}) = 12/13$.

Drill: right triangle opp 3, hyp 5: $\sin = 3/5$, $\cos = 4/5$, $\tan = 3/4$ — JAMB lists all three; pick by NAME asked.

Nigerian examples: (1) NEPA pole 10 m, shadow 10 m: $\tan = 1 \Rightarrow 45°$ sun. (2) Roof: half-span 4 m, rise 3 m: pitch $\tan^{-1}(3/4) \approx 36.9°$; rafter $5$ m (3-4-5).

Memory trick: "Sin ASCENDS with standard angle ($\tfrac12 \to \tfrac{1}{\sqrt2} \to \tfrac{\sqrt3}{2}$); cos DESCENDS. Tan: small, 1, big." "Triple radar: even-even? halve it (6-8-10 → 3-4-5)."

JAMB trap warning: labelling from the WRONG vertex — JAMB's diagram puts the angle at the top; opposite/adjacent swap. Physically put your finger ON the angle, face the triangle. Also $\sin\theta = 3/5 \Rightarrow \theta$ has TWO solutions in $0$–$360$ (CAST) — single-answer options trap equation questions.

## 4. Concept 2 — Sine Rule, Cosine Rule, Area (Choice in 10 Seconds)

Intuition: MATCHED pairs (side + its opposite angle) → sine rule; a CORNER with its two arms (SAS) or all three walls (SSS) → cosine rule.

Sine derivation: area three ways $\tfrac12ab\sin C = \tfrac12bc\sin A = \tfrac12ca\sin B$; divide by $\tfrac12abc$: $\frac{\sin C}{c} = \frac{\sin A}{a} = \frac{\sin B}{b}$. Use for ASA/AAS (one side + two angles) and SSA (watch ambiguous).

Cosine: Pythagoras corrected for non-right corners: $c^2 = a^2+b^2-2ab\cos C$; rearranged $\cos C = \frac{a^2+b^2-c^2}{2ab}$ for SSS angles. Use for SAS (find 3rd side) and SSS.

Choice drill: angles $30°,60°$, side $b = 6$ opposite $60°$: find $a$ opposite $30°$: SINE (two angles + side): $a = 6\sin30/\sin60 = 3/(\sqrt3/2) = 2\sqrt3$. SAS sides $5,7$ included $60°$: third side COSINE: $c^2 = 25+49-2(5)(7)(1/2) = 39 \Rightarrow c = \sqrt{39}$.

Ambiguous: SSA ($A = 30°$, $b = 10$, $a = 6$): $\sin B = 10\sin30/6 = 5/6 \Rightarrow B \approx 56.4°$ or $123.6°$ — two triangles; reject any making angles sum $\ge180°$.

Nigerian examples: (1) Land boundary: two angles + one measured side → sine rule completes the plot. (2) Mast stays: two stays + included angle → cosine gives third cable length.

Memory trick: "PAIRS → sine (side-angle PAIRS). CORNER → cosine (arms around the angle). AREA needs the INCLUDED angle ($\tfrac12ab\sin C$)."

JAMB trap warning: sine rule with SSA — JAMB offers only the acute solution where two exist (or asks "how many triangles?" → two). And degree/radian mode: WAEC/JAMB use DEGREES — a calculator in radian mode gives garbage; check "D" on screen.

## 5. Concept 3 — Elevation, Depression, Trig Equations (CAST)

Intuition: draw the HORIZONTAL first (observer's eye level), then the vertical object, then the sight line — the right angle sits where horizontal meets vertical.

Protocol: (1) horizontal at observer; (2) vertical object; (3) sight line = hypotenuse; (4) $\tan$ usually (height vs ground distance). Tower: $\tan30 = h/40 \Rightarrow h = 40/\sqrt3 = \frac{40\sqrt3}{3} \approx 23.1$ m. Rationalise for exact form — WAEC demands it.

Two-position classic: same tower, elevations $30°$ (at 40 m) and $\phi$ (at 30 m): $h = 23.1$: $\tan\phi = 23.1/30 = 0.77 \Rightarrow \phi \approx 37.6°$. NEVER scale linearly ($\phi \ne 30\times40/30$) — tan is non-linear.

Depression mirror: from balcony looking DOWN $30°$ at a car: equal to car's elevation UP $30°$ (alternate angles, parallel horizontals). Draw BOTH horizontals to see it.

Trig equations: $\sin x = \tfrac12$, $0 \le x \le 360$: reference $30°$; sine positive Q1,Q2: $x = 30°, 150°$. $\tan x = 1$: Q1,Q3: $45°, 225°$. $\cos x = -\tfrac12$: Q2,Q3: $120°, 240°$.

Nigerian examples: (1) Hawk at elevation $45°$, 10 m away horizontally: height $10$ m ($\tan45 = 1$). (2) Kite from balcony (depression) + from ground (elevation): stack two right triangles sharing height.

Memory trick: "Horizontal FIRST, then vertical, then sight — HVH (Have Very High marks)." "CAST: Cosine And Sine Take-turns? No — All, Sin, Tan, Cos positive in Q1–Q4."

JAMB trap warning: elevation measured from the VERTICAL (e.g. "from the pole") — convert: angle with horizontal $= 90°-$ given. Read WHERE the angle is measured from; sketch the eye.

## 6. Concept 4 — Bearings: North Lines, Back Bearings, Traverses

Intuition: bearings are compass orders — stand facing North, turn clockwise, count with three digits. Every leg needs its OWN North arrow.

Protocol: (1) North arrow at start; (2) rotate clockwise to leg; (3) North arrow at arrival for next leg/back bearing. Ship 20 km on $090°$ then 15 km on $180°$: legs East then South → right angle at turn: distance from start $\sqrt{400+225} = 25$ km (3-4-5 scaled!). Back bearing of $070°$: $<180$ → add: $250°$. Of $290°$: $\ge180$ → subtract: $110°$.

Traverse with 3 legs (WAEC essay): resolve EACH leg into Eastings ($d\sin\theta$) and Northings ($d\cos\theta$), sum, then resultant $R = \sqrt{E^2+N^2}$, bearing $\tan^{-1}(E/N)$ adjusted to quadrant. Table format earns method marks per row.

Worked mini-traverse: A→B 10 km $000°$ (N): $E = 0$, $N = 10$. B→C 10 km $090°$ (E): $E = 10$, $N = 0$. Totals $E = 10$, $N = 10$: $R = 10\sqrt2 \approx 14.1$ km; bearing from A: $\tan^{-1}(10/10) = 45°$ NE quadrant → $045°$.

Nigerian examples: (1) Keke: Stadium $060°$ 3 km, then market $150°$ 4 km: right angle? $150-60 = 90$ → 3-4-5 → 5 km from start. (2) Pipeline survey legs with North arrows at each beacon — missing arrows is why "illustrating in a diagram" fails.

Memory trick: "NORTH at every STOP. Back bearing: BELOW-180-ADD, ABOVE-SUBTRACT. Traverse: SIN for Eastings (goes with the turn), COS for Northings (starts North)."

JAMB trap warning: back bearing $070° \to 250°$, NOT $110°$ ($180-70$ reflection error) or $290°$ ($360-70$ anticlockwise confusion). Bearings are CLOCKWISE from NORTH only. And three figures: $70°$ written loses the WAEC format mark — always $070°$.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Right triangle opp 3, hyp 5: $\sin\theta$? $\tan45°$? $\sin = 3/5$ [A1] (cos $4/5$, tan $3/4$ are traps); $\tan45° = 1$ [A1]. Wrong path: labelling from the unmarked vertex.

**Example 2 (easy):** Back bearings of $070°$ and $290°$. $070+180 = 250°$ [M1][A1]; $290-180 = 110°$ [A1]. Wrong path: $360-70 = 290$ (anticlockwise). Shortcut: </≥180 decides ±.

**Example 3 (medium):** Tower 40 m away, elevation $30°$: height. $\tan30 = h/40$ [M1]; $h = 40/\sqrt3 = 40\sqrt3/3 \approx 23.1$ m [M1][A1]. Check: $23.1/40 = 0.5775 \approx \tan30$ ✓.

**Example 4 (medium):** $A = 30°$, $B = 60°$, $b = 6$: find $a$. Sine rule $a/\sin30 = 6/\sin60$ [M1]; $a = 3/(\sqrt3/2) = 2\sqrt3$ [M1][A1]. Wrong path: cosine (no SAS/SSS). Shortcut: recognise 30-60-90 ratio $1:\sqrt3:2$: $a:b = 1:\sqrt3 \Rightarrow a = 6/\sqrt3 = 2\sqrt3$.

**Example 5 (hard / WAEC essay):** Ship 20 km $090°$, then 15 km $180°$: distance from start + final bearing from start. Diagram with North lines [M1]; right angle identified [M1]; $d = 25$ km [A1]; return bearing: $\tan^{-1}(20/15) \approx 53.1°$ west of north → $360-53.1 = 306.9° \approx 307°$ [M1][A1]. Wrong path: $20+15 = 35$ (path length ≠ displacement).

**Example 6 (hard / WAEC essay):** Solve $\sin x = \tfrac12$, $0 \le x \le 360°$; and ladder 13 m at $67.4°$ to ground: height. Reference $30°$ [M1]; Q1,Q2 → $30°,150°$ [M1][A1]. Ladder: $\sin67.4 = h/13$ [M1]; $h = 13(12/13) = 12$ m [A1] (spot 5-12-13: $\sin = 12/13 = 0.9231$). Wrong path: single solution; cosine instead of sine.

## 8. Diagrams

```diagram
[
  {"type": "triangle", "x": 200, "y": 250, "label": "opp adj hyp theta at base"},
  {"type": "arrow", "x": 450, "y": 250, "label": "SOH CAH TOA"},
  {"type": "coordinate_grid", "x": 700, "y": 250, "label": "elevation up / depression down"},
  {"type": "box", "x": 700, "y": 420, "label": "same angle, parallel horizontals"},
  {"type": "arrow", "x": 150, "y": 520, "label": "N at A, bearing 070"},
  {"type": "box", "x": 400, "y": 520, "label": "leg A->B"},
  {"type": "arrow", "x": 620, "y": 520, "label": "N at B, back 250"},
  {"type": "circle", "x": 850, "y": 520, "label": "clockwise from N"}
]
```

*Caption — Ratio labelling (top-left), elevation/depression mirror (top-right), bearing out-and-back (bottom). Mark both horizontals; draw North at every station.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "legs: d, theta"},
  {"type": "arrow", "x": 300, "y": 300, "label": "E=d sin, N=d cos"},
  {"type": "box", "x": 520, "y": 300, "label": "sum E, sum N"},
  {"type": "arrow", "x": 700, "y": 300, "label": "R=sqrt(E2+N2)"},
  {"type": "box", "x": 890, "y": 300, "label": "bearing atan(E/N)"}
]
```

*Caption — Traverse resolution pipeline: each leg splits into Eastings/Northings, sums give the resultant, quadrant fixes the bearing. Tabulate legs in rows — one row per leg earns method marks.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "ASA/AAS or pairs?"},
  {"type": "arrow", "x": 330, "y": 300, "label": "YES -> sine rule"},
  {"type": "box", "x": 550, "y": 300, "label": "SAS/SSS corner?"},
  {"type": "arrow", "x": 720, "y": 300, "label": "YES -> cosine rule"},
  {"type": "box", "x": 890, "y": 300, "label": "SSA? check ambiguous"}
]
```

*Caption — Rule-choice flowchart: pairs vs corner decides in 10 seconds. What to label for full marks: the "givens inventory" (which sides/angles known), the named rule, and substitution line — rule-choice stated explicitly earns M1.*

What to label for full marks: the angle's vertex dot, North arrows, both horizontals, givens inventory, rule name, resultant quadrant.

## 9. Solved Demo Exam Room

**WAEC essay (timed 9 minutes):** *"A surveyor 40 m from a building observes elevation $30°$ to the top. (a) height (b) She walks 10 m closer; new elevation?"* Minute 0–2: diagram — horizontal, vertical, sight; $\tan30 = h/40$ [M1]. Minute 2–4: (a) $h \approx 23.1$ m [A1]. Minute 4–7: (b) new distance 30: $\tan\phi = 23.1/30 = 0.77 \Rightarrow \phi \approx 37.6°$ [M1][A1]. Minute 7–9: checks (tower plausible; angle increased ✓). Wrong-path autopsy: linear scaling $\phi = 30\times40/30 = 40°$ (tan non-linear — zero marks); labelling opposite from tower top (reciprocal ratio). Speed shortcut: $40/\sqrt3 = 40\sqrt3/3$; $\sqrt3 \approx 1.732 \Rightarrow 23.09$.

**JAMB MCQ 1:** *"Back bearing of $070°$? A) $250°$ B) $070°$ C) $110°$ D) $290°$."* Kill logic: B same; C reflection ($180-70$); D anticlockwise ($360-70$). Live: $<180$ → +180 → A.

**JAMB MCQ 2:** *"$A = 30°$, $B = 60°$, $b = 6$: $a$? A) $2\sqrt3$ B) $3\sqrt3$ C) 3 D) 12."* Kill logic: C is $6\sin30$ forgetting $\sin60$ denominator; D doubles. Live: $6(1/2)/(\sqrt3/2) = 3\cdot2/\sqrt3 = 2\sqrt3$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. Opp 3, hyp 5, $\sin$? A) 3/5 B) 4/5 C) 3/4 D) 5/3 — **Answer A.** Cos/tan listed as traps.
2. $\tan45°$? A) 1 B) √3 C) 1/√3 D) 1/2 — **Answer A.**
3. Back bearing $070°$? A) 250° B) 070° C) 110° D) 290° — **Answer A.** $<180$ → +180.
4. Back bearing $290°$? A) 110° B) 470° C) 290° D) 200° — **Answer A.** $\ge180$ → −180.
5. 10 m pole, 10 m away: elevation? A) 45° B) 30° C) 60° D) 90° — **Answer A.** $\tan = 1$.
6. $\sin^2\theta+\cos^2\theta$: A) 1 B) 0 C) 2 D) $\tan^2\theta$ — **Answer A.** Identity.
7. $A = 30°$, $B = 60°$, $b = 6$: $a$? A) $2\sqrt3$ B) $3\sqrt3$ C) 3 D) 12 — **Answer A.** Sine rule.
8. SAS sides 5,7 included $60°$: third side? A) $\sqrt{39}$ B) $\sqrt{74}$ C) 12 D) $\sqrt{109}$ — **Answer A.** $25+49-35 = 39$. B ignores $-2ab\cos C$.
9. $\sin x = 1/2$ ($0$–$360$): A) $30°,150°$ B) $30°$ C) $30°,210°$ D) $150°,330°$ — **Answer A.** Q1,Q2. C uses Q3 (sin negative there).
10. $13$ m ladder, ground $5$ m: height? A) 12 B) 8 C) $\sqrt{194}$ D) 13 — **Answer A.** 5-12-13. C adds squares.

WAEC structured:

11. Tower 40 m away, elevation $30°$: height; then 10 m closer: new elevation. [5] — M1 diagram; M1 $\tan30 = h/40$; A1 $23.1$ m; M1 $\tan^{-1}(23.1/30)$; A1 $37.6°$.
12. Ship 20 km $090°$, 15 km $180°$: distance from start + return bearing. [6] — M1 North lines; M1 right angle; A1 $25$ km; M1 trig setup; A1 $307°$ (accept $306.9°$); A1 units/format.
13. Solve $\sin x = \tfrac12$, $0\le x\le360°$. [3] — M1 reference $30°$; M1 CAST quadrants; A1 both.
14. SAS triangle sides $8,5$ included $60°$: third side + area. [5] — M1 cosine setup; A1 $c = 7$ ($64+25-40 = 49$); M1 area formula; A1 $10\sqrt3 \approx 17.3$.
15. Traverse A→B 10 km $000°$, B→C 10 km $090°$: resultant + bearing from A. [5] — M1 resolution table; M1 sums $E = N = 10$; A1 $R = 10\sqrt2$; M1 $\tan^{-1}$; A1 $045°$.

Fill in the blank:

16. Depression $A\to B$ equals elevation $B\to A$ because horizontals are ____. — **Answer: parallel (alternate angles)**.
17. $\tan$45° $=$ ____; $\sin$30° $=$ ____. — **Answer: $1$; $1/2$**.
18. SSA with shorter opposite side gives ____ solution(s). — **Answer: two (ambiguous; check sums $<180°$)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Bearing $70°$ | Always 3 figures | $070°$ |
| 2 | Same bearing back | $\pm180°$ | $070 \to 250$ |
| 3 | Sine↔cosine swap | Pairs→sine; corner→cosine | ASA vs SAS |
| 4 | Label from tower top | From the angle's vertex | Opp/adj swap |
| 5 | Single trig solution | CAST gives 1–2 | $30°,150°$ |
| 6 | Linear elevation scaling | Recompute via $\tan^{-1}$ | $37.6° \ne 40°$ |
| 7 | Path length = displacement | Pythagoras of legs | $25 \ne 35$ |
| 8 | Calculator in radians | Degree mode ("D") | Check screen |
| 9 | No diagram | Diagram first, marks follow | North/horizontals drawn |

Revision checklist: [ ] Triples spotted [ ] SOHCAHTOA from vertex [ ] Rule matched to givens [ ] Diagram with horizontals/North lines [ ] Back bearing $\pm180$ [ ] CAST both solutions [ ] Exact forms rationalised [ ] 3-figure bearings [ ] Calculator in degrees.

Formula sheet box: $\sin = O/H$, $\cos = A/H$, $\tan = O/A$ · $\sin^2+\cos^2 = 1$ · $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$ · $c^2 = a^2+b^2-2ab\cos C$ · $A = \tfrac12ab\sin C$ · back $= \pm180°$ · $E = d\sin\theta$, $N = d\cos\theta$.

Next-topic bridge: → `mth-differentiation-maxima.md` — from static triangles to rates of change: gradient becomes $dy/dx$, and maxima problems reuse SOHCAHTOA-shaped right triangles (ladders, shadows) as related-rates setups.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. Opp 3, hyp 5: $\sin$? — **$3/5$.**
2. $\tan45°$? — **$1$.**
3. $\sin30°$, $\cos60°$? — **$1/2$, $1/2$.**
4. $\tan60°$? — **$\sqrt3$.**
5. $\sin^2+\cos^2$? — **$1$.**
6. 5-12-13: ground 5, ladder 13, height? — **$12$.**
7. Back bearing $070°$? — **$250°$.**
8. Back bearing $290°$? — **$110°$.**
9. 10 m pole, 10 m away: elevation? — **$45°$.**
10. $A = 30°$, $B = 60°$, $b = 6$: $a$? — **$2\sqrt3$.**
11. SAS $5,7,60°$: third side? — **$\sqrt{39}$.**
12. SAS $8,5,60°$: third side? — **$7$.**
13. Area $8,5,60°$? — **$10\sqrt3$.**
14. $\sin x = 1/2$ ($0$–$360$)? — **$30°, 150°$.**
15. $\tan x = 1$ ($0$–$360$)? — **$45°, 225°$.**
16. $\cos x = -1/2$ ($0$–$360$)? — **$120°, 240°$.**
17. Reference of $150°$? — **$30°$.**
18. Reference of $225°$? — **$45°$.**
19. Ship 20 km E then 15 km S: distance? — **$25$ km.**
20. Tower 40 m, $30°$: height? — **$40\sqrt3/3 \approx 23.1$ m.**
21. Ladder 13 m at $67.4°$: height? — **$12$ m.**
22. Depression $A\to B$ equals? — **Elevation $B\to A$ (parallel horizontals).**
23. Rule for ASA vs SAS? — **ASA→sine; SAS→cosine.**
24. Traverse Eastings formula? — **$E = d\sin\theta$; $N = d\cos\theta$.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Angle measured from the VERTICAL — convert ($90°−$ given).
2. Two elevations to same tower (walk-closer) — two equations, subtract.
3. Depression from BALCONY + elevation from GROUND to same kite — stacked triangles.
4. Bearings traverse with 3 legs — resolve, sum, $\tan^{-1}$, quadrant-fix.
5. Sine ambiguous SSA — report both or reject via angle sums.
6. Area with two sides + non-included angle — sine rule first, then area.
7. Angle between diagonal and side of rectangle ($\tan^{-1}(w/l)$).
8. Height of inaccessible cliff (two-station, one-line baseline).
9. Reciprocal bearings check ($|fwd−back| = 180$).
10. Exact-value ladders ($\sin75° = \sin(45+30)$ expansion) as extension.
11. Angle of depression from aircraft with ground speed (rate link).
12. Prove identity snippets ($\frac{\sin\theta}{\cos\theta} = \tan\theta$) inside word problems.

## 14. Appendix C — Speed Sheet + Cross Links

- Triple radar: even-even → halve (6-8-10 → 3-4-5).
- Sin ascends ($1/2 → 1/\sqrt2 → \sqrt3/2$); cos descends.
- Pairs→sine; corner→cosine; included-angle→area.
- North at every stop; back $= \pm180$; bearings 3 figures.
- CAST: All/Sin/Tan/Cos in Q1–Q4; reference first, quadrants second.
- Cross links: right triangles → Pythagoras/ladder rates (calculus); alternate angles → parallel-line geometry; resolution → vector components (Eastings $=$ $\mathbf{i}$-parts).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Mast stays: two stays $5,7$ m with included $60°$: third cable? $c^2 = 25+49-2(5)(7)(\tfrac12) = 39$ [M1][M1]. $c = \sqrt{39} \approx 6.24$ m [A1]. Verify triangle inequality ($5+6.24>7$ ✓) [A1]. Lesson: SAS is cosine territory.
2. Cliff two-station: elevations $30°$ (at $A$) and $45°$ (at $B$, $20$ m nearer). $h/ \tan30 - h/\tan45 = 20$? Set $x$ ground from $B$: $h = x\tan45 = x$; $h = (x+20)\tan30$ [M1][M1]. $x = (x+20)/\sqrt3 \Rightarrow x(\sqrt3-1) = 20 \Rightarrow x \approx 27.3$, $h \approx 27.3$ m [A1][A1]. Lesson: two equations, eliminate distance.
3. Traverse: A→B $10$ km $000°$, B→C $10$ km $090°$, C→D $10$ km $180°$. $E$: $0+10+0 = 10$; $N$: $10+0-10 = 0$ [M1][M1]. $R = 10$ km due East of A: bearing $090°$ [A1][A1]. Lesson: tabulate; Northings cancel here.
4. $\sin75°$ exact (extension): $\sin(45+30) = \sin45\cos30+\cos45\sin30$ [M1]. $= \frac{\sqrt6+\sqrt2}{4}$ [M1][A1]. $\approx 0.9659$ [A1]. Lesson: compound angles build exact values.
5. Aircraft depression $30°$ from $2000$ m: ground distance? $\tan30 = 2000/d$ [M1]. $d = 2000\sqrt3 \approx 3464$ m [A1]. If descending $100$ m/s vertical, time $\approx 20$ s [A1][A1]. Lesson: depression = elevation mirrored; rates attach cleanly.

## 16. Exam-Day One-Page Recall

- Label from the ANGLE; triples radar; calculator in DEGREES.
- Pairs→sine (ASA/AAS), corner→cosine (SAS/SSS); SSA ambiguous check.
- Horizontal first, vertical, sight; $\tan$ for height/distance.
- North every station; back $\pm180$; traverse table $E = d\sin$, $N = d\cos$.
- CAST reference + quadrants; 3-figure bearings; exact forms rationalised.

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) right-triangle/SOHCAHTOA (3) + (b) sine/cosine rule (4–5) + (c) elevation/depression (4) + (d) bearings traverse (5–6).
- JAMB pattern: triple MCQ + standard-angle MCQ + back-bearing MCQ + rule-choice MCQ.
- Marks hide in: givens inventory (1), rule NAMED (1), substitution line (1), diagram (1–2), North lines + 3 figures (1–2).
- Time split (15 marks): triangle 3 min, rules 4, elevation 4, bearings 5 (draw first!).
- If rule-choice stalls: count matched pairs — 2+ pairs (side+opposite angle) screams SINE; arms-around-corner screams COSINE.
- Final 10: (1) vertex labelled? (2) triples spotted? (3) rule matched? (4) horizontals drawn? (5) Norths drawn? (6) back $\pm180$? (7) CAST both? (8) degrees mode? (9) 3 figures? (10) exact + units?

## 18. Margin Notes (Wisdom From Marking Schemes)

- The diagram IS the solution: bearings/elevation questions are marked from the sketch downward — no sketch, no method.
- Write the rule choice as a sentence ("two angles + side, so sine rule") — examiners award explicit method marks for it.
- Back bearings: circle the $<180$/$\ge180$ decision on the script; markers follow reasoning, not just answers.
- Exact forms ($\sqrt3/2$, $40\sqrt3/3$) before decimals — the exact mark dies the moment only $0.866$ appears.
