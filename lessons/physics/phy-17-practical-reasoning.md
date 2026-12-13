---
topic_id: phy-17-practical-reasoning
title: Practical Physics and Data Reasoning
formulas:
  - "mean = \\Sigma x/n"
  - "slope = \\Delta y/\\Delta x"
  - "T = 2\\pi\\sqrt{l/g},\\ T^2 = 4\\pi^2l/g"
  - "g = 4\\pi^2/slope"
prerequisites:
  - All phy-01 to phy-16 (apparatus contexts)
outcomes:
  - Plan any WAEC Paper 3 experiment with variables and table
  - Linearise (T²-l, 1/u-1/v) and extract slope/intercept
  - Compute mean, errors and state precautions for full marks
---

# phy-17 — Practical Physics and Data Reasoning

## 1. Hook — Cooking With a Recipe That Carries 50 Marks

WAEC Paper 3 is two experiments out of three, 2¾ hours, 50 of 160 marks —
nearly a third of your grade. The syllabus prints the game openly: take readings,
tabulate with units, plot a graph, extract slope/intercept, state precautions.
Same skills in the private-candidate Alternative (no bench, same brain).
Master one pendulum, one lens, one Ohm, one moments table and no bench surprises you.

Think cooking: aim (dish), apparatus (ingredients), variables (what you change/hold),
table (tray), graph (presentation), slope (taste extraction), precautions (hygiene),
conclusion (serve). Examiners tick method boxes — neat labelled work collects them.

**After this lesson:** plan any experiment (variables + table + graph choice),
linearise five classic forms, compute slope with big triangle + units,
quote mean/errors/precautions/conclusion in WAEC language.

## 2. Nigerian Real World

- **Okada fuel test.** Vary distance $x$ (change), measure fuel $y$ (response),
  fix speed/rider (controls). Slope = consumption/km. Scatter → bad road random;
  offset → gauge systematic.
- **Borehole depth rope.** Drop 5×, average — random error shrinks $\sim1/\sqrt{n}$.
  Range (max−min) hints precision. One short reading → repeat, don't hide.
- **Harmattan pendulum (wrapper + stone).** Longer rope → slower swing.
  Plot $T^2$ vs $l$ straight → $g$ from slope. That is the whole of mechanics Paper 3.
- **PHCN meter reading.** Parallax-free eye, correct scale, zero check — same habits
  score in optics/electricity tables. Photograph-style neatness wins format marks.
- **Market tomato balance.** Zero the scale (tare), level the table, shield wind —
  identical to metre-rule moments: $G$ first, then $W_1d_1 = W_2d_2$.
- **Danfo tyre pressure dawn vs noon.** Control volume, vary $T$, read $P$ —
  pressure-law $P$-$T$ straight; intercept −273°C checks absolute zero.
- **Rainy-day resistance.** Copper warms → $R$ drifts; open switch between reads,
  quick $V$-$I$ pairs — heat is the systematic enemy in electricity.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Independent | varies | x | What you change (length) | Plotted horizontal; spaced widely (≥5 values) |
| Dependent | varies | y | What responds (period²) | Plotted vertical; computed columns ($T$, $T^2$) |
| Control | — | — | What you hold (mass, amplitude) | Fixed to isolate relation |
| Repeat/mean | unit | $\bar x$ | Average of trials | $\Sigma x/n$; kills random, not systematic |
| Range/spread | unit | — | Max − min | Quick precision hint; large → repeat |
| Absolute error | unit | Δx | ± in real units | Half least count or (max−min)/2 |
| % error | % | — | Fraction × 100 | $\Delta x/x\times100$; products add |
| Slope/gradient | y/x | s/m | Steepness hiding $g$, $f$, $R$ | $\Delta y/\Delta x$ with big triangle + units |
| Intercept | y-unit | c | Where line cuts axis | Theory value ($1/f$, end correction, $E$) |
| Linearisation | — | — | Straighten curves | $T^2$-$l$, $1/v$-$1/u$, $V$-$I$, $F$-$e$, $\sin i$-$\sin r$ |
| Parallax | — | — | Eye-position lie | View ⊥ scale; mirror backed scales help |
| Zero error | unit | — | Rest offset | Subtract +ve, add −ve; state operation |
| Precaution | — | — | Hygiene sentence | "I avoided…/ensured…" + why (accuracy verb) |
| Conclusion | — | — | Serve line | "Slope $= X$, $g/f/R = Y$, agrees with theory within Z%" |

Golden habits: ≥5 readings spaced widely, time 20 oscillations ÷20, start axes at origin
when theory passes through ($T^2 = kl$), big triangle ≥½ line, units on every head
($l$/cm, $T^2$/s²), consistent decimals, 2–3 s.f.

## 4. Deep Dive — Every Formula/Plot Derived (KaTeX + Unit Checks)

### 4.1 Mean + errors + significant figures

$$ \bar x = \frac{\Sigma x}{n},\qquad \% = \frac{\Delta x}{x}\times100\% $$

Absolute for sums ($z = x\pm y$: $\Delta z = \Delta x+\Delta y$);
% for products ($z = xy$ or $x/y$: add %; $x^n$: ×$n$).
Vernier/micrometer quote to LC (0.01 cm / 0.001 cm); rule 0.1 cm; stopwatch 0.01 s.
Table decimals constant down a column; final 2–3 s.f., never round mid-chain.
Systematic (zero, calibration, parallax habit) → recalibrate; random (reaction, draught) → repeat/mean.

### 4.2 Pendulum $T = 2\pi\sqrt{l/g}$ → $T^2 = (4\pi^2/g)l$

$$ T^2 = \frac{4\pi^2}{g}\,l,\qquad g = \frac{4\pi^2}{\text{slope}} $$

Form $y = mx$: $y = T^2$, $x = l$, $m = 4\pi^2/g$. Units slope $\mathrm{s^2/m}$ ✓.
Intercept ≈ 0 (non-zero = string mass / $e$ / timing bias — comment in conclusion).
Alternative $T$ vs $\sqrt{l}$: slope $= 2\pi/\sqrt{g}$; WAEC standard is $T^2$-$l$.
Example: slope $4.0\,\mathrm{s^2/m}}$ → $g = 39.48/4.0 = 9.87\,\mathrm{m/s^2}$ ✓.

### 4.3 Lens $1/f = 1/u+1/v$ → $1/v = -1/u+1/f$ and $uv/(u+v) = f$

Intercepts $1/f$ both axes; slope −1 (arithmetic check). Per-row $f = uv/(u+v)$
constant → mean. Object–lens $u$ (holder centre), lens–screen $v$.
Sharpest hunt forward-back; axis heights equal; $u$, $v$ range 25–60 cm typical.

### 4.4 Ohm $V = IR$ → $R$; $V = E-Ir$ → $E$, $r$

$V$-$I$ origin line slope $= R$ (metal). Cell-loaded: $V = E-Ir$ intercept $E$, slope $-r$.
Resistivity $\rho = RA/l$ via slope of $R$ vs $l/A$. Spring $F = ke$ slope $k$,
area $\tfrac{1}{2}Fe$ = stored. Glass $\sin i$ vs $\sin r$ slope $= n$.
Resonance $l_2-l_1 = \lambda/2$ cancels end correction.

### 4.5 Slope/intercept extraction protocol (mark-safe)

1. Choose distant points ON the line (not table dots), ≥½ line apart.
2. Read $(x_1,y_1)$, $(x_2,y_2)$ with units; $m = (y_2-y_1)/(x_2-x_1)$.
3. Show triangle on graph (dashed), state coordinates, compute with units
   ($\mathrm{s^2/m}$, $\Omega$, $\mathrm{cm^{-1}}$/$\mathrm{m^{-1}}$ 1/$f$).
4. Intercept: extend to axis, read value + unit; map to $1/f$, $E$, $e$, $P_0$.
5. Derive target: $g = 4\pi^2/m$, $f = 1/c$, $R = m$, $n = m$, $r = -m$.
6. Quote + compare (9.8–10.2 $g$ ok; $f$ vs maker; $R$ vs code).

### 4.6 Variables + table + graph picker (five families)

- Mechanics: pendulum $T^2$-$l$ ($g$); spring $F$-$e$ ($k$); moments $W$-$d$ balance;
  friction $\tan\phi$; density $m$-$V$ ($\rho$).
- Heat: cooling $T$-$t$ + plateau; SHC loss=gain; expansion $\Delta l$-$\Delta T$.
- Waves/optics: $v = f\lambda$ tube ($l_2-l_1$); mirror/lens $1/v$-$1/u$ ($f$);
  block $\sin i$-$\sin r$ ($n$); $h$ vs $h'$ ($n$).
- Electricity: $V$-$I$ ($R$; cell $E$/$r$); bridge $l_1$/$l_2$ ($R$); potentiometer $l$ ($E$).
- General: linearise first (square/invert/sine), origin if $y\propto x$,
  intercept form if $1/y$ involved.

### 4.7 Conclusion + error comment template

"The $T^2$-$l$ graph is straight through the origin. Slope $= (Y_2-Y_1)/(X_2-X_1) = S$
$\mathrm{s^2/m}}$. $g = 4\pi^2/S = G\,\mathrm{m/s^2}}$, within $Z\%$ of 9.8/10.
Small positive intercept $c$ suggests string mass / timing lag. Precautions observed;
random minimised by 20 swings ×2 + mean; systematic bounded by zero checks."
Swap $g$/$f$/$R$/$n$ per family — same skeleton scores every time.

## 5. Graph Reading + Paper-3 Protocol (The 50-Mark Machine)

**Table (first 10 marks):** ruled, quantity/unit heads ($l$/cm, $t$/s, $T$/s, $T^2$/s²),
≥5 rows, consistent decimals, computed columns correct, repeats shown.
No unit → row invalid. Raw $t$ for 20 swings + $T = t/20$ + $T^2$ all visible.

**Plot (next 10):** sensible scales (data ≥½ page each axis), axes labelled quantity/unit,
points × or + (not dots), thin best line (up/down balance, not dot-to-dot),
line ≥½ page, triangle shown. Origin start when theory says so.

**Slope (next 10):** distant on-line points, $\Delta$ shown, units, target derived.
Intercept read + mapped. Value + unit + comparison.

**Precautions/conclusion (last 10 + overlap):** two–three "I ensured/avoided…because…"
+ conclusion with number vs theory + error source + improvement.

**Time plan (2¾ h, two questions):** 15 min setup + zero checks, 45 min readings/table
each, 25 min plots/slopes each, 15 min precautions/conclusions, 10 min buffer.
Alternative candidates: same on paper — draw expected table/graph shape + state readings logic.

**Precautions bank (memorise 2–3 per family):**

- Pendulum/spring: small angle (<10°), vertical plane/no cone, inextensible light string,
  dense bob, timing from equilibrium, 20 swings ×2, rigid support, draught-free, $l$ to centre.
- Lens/mirror: same axis heights, vertical lens, sharp hunt both ways, dark room,
  clean lens, no parallax, fixed bench, repeat.
- Electricity: tight clean terminals, correct polarity/ranges, zero-check, open switch between,
  jockey light touch, uniform wire, avoid heat drift, repeat.
- General: eye normal, wide-spaced readings, repeat + mean, units/decimals, calibrated zero.

## 6. Worked Examples (6 — Timed Like Paper 3)

### Example 1 — Mean + $T$ (4 marks, 3 min)

Times for 20 oscillations: 28.4, 28.6 s. Find $T$.

**Solution:** Mean $= (28.4+28.6)/2 = 28.5$ [1]; $T = 28.5/20 = 1.425\,\mathrm{s}$ [2: ÷20 1, value 1]; s [1].
Always 20 swings (reaction ÷20 ≈ 0.01 s, not 0.2 s single-swing).

### Example 2 — $g$ from slope (7 marks, 8 min)

$T^2$-$l$ slope $= 4.02\,\mathrm{s^2/m}}$. Find $g$.

**Solution:** $g = 4\pi^2/4.02$ [2: formula 1, $\pi^2$ 1]; $39.48/4.02 = 9.82$ [3: division 2, value 1];
$\mathrm{m/s^2}$ [1]; "within 1% of 9.8" [1].

### Example 3 — Lens $f$ double-check (10 marks, 12 min)

$u = 30$, $v = 60$ cm. $f$? Check second pair $u = 40$, $v = 40$? Mean + comment.

**Solution:** $f_1 = 30(60)/90 = 20.0$ cm [3]; $f_2 = 40(40)/80 = 20.0$ cm [3];
mean $20.0$ cm [1]; constant → reliable, intercept $1/f = 0.05\,\mathrm{cm^{-1}}$ [2];
cm [1]. Drift → misread $u$/$v$ zero.

### Example 4 — Ohm slope + $E$/$r$ read (9 marks)

$V$-$I$: (0.10 A, 1.5 V) → (0.50 A, 7.5 V) resistor. $R$? Cell line $V = 6.0-2.0I$ ($V$, $I$ in A): $E$, $r$?

**Solution:** $R = (7.5-1.5)/(0.50-0.10) = 6.0/0.40 = 15\,\Omega$ [4: Δs 2, division 1, unit 1].
$E = 6.0$ V (intercept) [2]; $r = 2.0\,\Omega$ (−slope) [3: magnitude 2, unit 1].

### Example 5 — Glass $n$ from sines + table check (9 marks)

$i = 60°$, $r = 35.3°$. $n$? Second pair $i = 30°$, $r = 19.5°$. Mean?

**Solution:** $n_1 = \sin60/\sin35.3 = 0.866/0.578 = 1.50$ [3];
$n_2 = 0.500/0.334 = 1.50$ [3]; mean $1.50$ dimensionless [2]; constant → Snell verified [1].

### Example 6 — Full pendulum write-up drill (12 marks, 20 min)

$l$ = 90, 80, 70, 60, 50 cm; $t_{20}$ = 38.0, 35.9, 33.6, 31.1, 28.4 s.
Table $T$, $T^2$, plot, slope, $g$, precautions, $T$ at 75 cm from graph.

**Solution:**

- $T = t/20$: 1.900, 1.795, 1.680, 1.555, 1.420 s [2].
- $T^2$: 3.610, 3.222, 2.822, 2.418, 2.016 s² [2].
- Plot $T^2$ vs $l$ origin, best line [2]; big triangle e.g. (0.50, 2.02)→(0.90, 3.62):
  slope $= 1.60/0.40 = 4.00\,\mathrm{s^2/m}}$ [3: points 1, Δ 1, unit 1].
- $g = 39.48/4.00 = 9.87$ [1]; read $l = 75$ cm → $T^2 \approx 3.02 \Rightarrow T \approx 1.74$ s [1];
  precautions: small angle, centre measure, 20 swings ×2, no cone [1].

## 7. Diagrams (3 — What the Examiner Sees)

```diagram
{"title": "T2-l line + lens bench", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [120, 500], "x_end": [500, 500], "y_end": [120, 100], "label": "l (m) vs T2 (s2): slope=4pi2/g"}, {"type": "arrow", "from": [120, 500], "to": [480, 150], "label": "straight via origin + big triangle"}, {"type": "box", "x": 600, "y": 300, "w": 80, "h": 100, "label": "object"}, {"type": "box", "x": 750, "y": 280, "w": 40, "h": 140, "label": "lens"}, {"type": "box", "x": 880, "y": 300, "w": 80, "h": 100, "label": "screen v"}]}
```

*Caption: Pendulum — big slope triangle, origin start, $g$ from slope, intercept comments
string mass. Bench — object-lens-screen one axis, heights equal, $u$ to lens centre.*
**Label this for marks:** axes + units, triangle coordinates, $u$/$v$ brackets, $l$ to bob centre.

```diagram
{"title": "V-I + timing setup", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [150, 320], "x_end": [450, 320], "y_end": [150, 80], "label": "I vs V: Ohm slope R, cell cut E"}, {"type": "circle", "x": 700, "y": 200, "r": 35, "label": "bob"}, {"type": "arrow", "from": [700, 165], "to": [700, 60], "label": "string l to centre, small angle"}]}
```

*Caption: Electrical — slope reads $R$ (cell version cuts $E$, falls $-r$).
Pendulum — measure $l$ to bob centre, time 20 swings past centre mark.*
**Label this for marks:** slope/intercept values + units, centre timing arrow, angle <10°.

```diagram
{"title": "Table + precautions mind-map", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 100, "y": 150, "w": 400, "h": 150, "label": "table: quantity/unit heads, 5 rows, decimals"}, {"type": "box", "x": 550, "y": 150, "w": 350, "h": 150, "label": "avoid: parallax, heat, cone, loose, draught"}]}
```

*Caption: Table format marks are free — heads, rows, decimals, computed columns.
Precautions always pair action + reason ("avoided draught because swing plane wanders").*
**Label this for marks:** head example ($l$/cm), repeat column, two precaution sentences.

## 8. Solved Demo — WAEC Timed + JAMB Elimination

**WAEC theory (10 marks, 12 min).** *Describe simple-pendulum $g$ experiment [7]
+ two precautions [3].*

Model: clamp, 5 lengths (50–90 cm) to centre [1]; displace <10°, 20 swings ×2, mean $t$ [2];
table $l$/$t$/$T$/$T^2$ with units [2]; plot $T^2$-$l$ origin, big-triangle slope,
$g = 4\pi^2$/slope + unit + comparison [2]. Precautions: small/planar/rigid + timing method
(any two with reason) [3].

**WAEC lens (10 marks).** *$u = 25 \to v = 60$? Table says $1/u = 0.040$, $1/v = 0.0167$.
Find $f$ two ways.*

Model: formula $f = 25(60)/85 = 17.6$ cm [4]; graph $1/f = 0.040+0.0167 = 0.0567 \Rightarrow 17.6$ cm [4];
agree → reliable [2].

**JAMB speed MCQ (30 s).** *Which plot linearises pendulum? A. T-l B. T²-l C. T-√l D. 1/T-l.*

Log: theory $T^2 \propto l$ → **B**. C also straight but syllabus standard is B.
Eliminate curve A, nonsense D in 5 s.

Second: *Slope of $V$-$I$ (Ohmic)? A. $I$ B. $R$ C. $1/R$ D. $P$.*

Log: $V = IR$ → $\Delta V/\Delta I = R$. **B in 10 s.** $I$-$V$ would be $1/R$ trap.

## 9. Practice (18 Questions)

**MCQ (10) — JAMB style, 1 mark each:**

1. Best oscillations count? A. 1 B. 5 C. 20 D. 100
2. T²-l slope unit? A. s²/m B. m/s² C. s D. m
3. Lens plot for $f$? A. v-u B. 1/v-1/u C. v²-u D. v/u
4. Table heads need? A. numbers only B. quantity/unit C. colour D. title only
5. Slope triangle should span? A. tiny B. ≥½ line C. one point D. off line
6. Control in pendulum? A. l B. T C. amplitude/mass D. g
7. $V$-$I$ slope (Ohmic)? A. $I$ B. $R$ C. $P$ D. $Q$
8. Cell $V$-$I$ intercept? A. $r$ B. $E$ C. $R$ D. 0
9. $\sin i$-$\sin r$ slope? A. $1/n$ B. $n$ C. $C$ D. $f$
10. Repeat + mean cuts? A. systematic B. random C. zero D. parallax habit

**WAEC structured (5) — with marks:**

11. From slope $3.95\,\mathrm{s^2/m}}$ find $g$ [3]. Read $T$ at $l = 75$ cm off $T^2 = 2.96$ [2]. Total [5].
12. List four lens precautions with reasons [4]. Why dark room? [2]. Total [6].
13. $V$-$I$ (0.20 A, 3.0 V) → (0.60 A, 9.0 V). Find $R$ [4]. Why open switch between? [2]. Total [6].
14. State two differences density vs RD [2]. Solid 8 N air, 6 N water. RD? [4]. Total [6].
15. Plan Hooke $k$ experiment: variables, table heads, graph, slope meaning, two precautions [8].

**Fill in the blank — units (3):**

16. $g = $ ______ / slope (pendulum).
17. Time 20 swings to cut ______ error.
18. $1/v$-$1/u$ intercepts equal ______.

## 10. Answer Key With Steps

1. **C** — ÷20 kills reaction.
2. **A**.
3. **B** — intercepts $1/f$, slope −1.
4. **B** — slash convention ($l$/cm).
5. **B**.
6. **C** — hold angle/mass/string type.
7. **B**.
8. **B** — slope $-r$.
9. **B**.
10. **B** — systematic needs recalibration.
11. $g = 39.48/3.95 = 10.0\,\mathrm{m/s^2}}$ [3: formula 1, value 1, unit 1];
    $T = \sqrt{2.96} = 1.72$ s [2].
12. Axis/sharp/dark/clean/repeat any four with reasons [4]; contrast sharp focus [2].
13. $R = 6.0/0.40 = 15\,\Omega$ [4: Δ 2, div 1, unit 1]; stop heating drift ($R$ change) [2].
14. Density units vs RD none; absolute vs ratio [2]; $U = 2$ N, $RD = 8/2 = 4.0$ [4].
15. $F$ indep, $e$ dep, wire type control [2]; $F$/N, $e$/m [1]; $F$-$e$ slope $k$ [2];
    vertical/no-overstretch/normal view [2]; area energy [1].
16. $4\pi^2$.
17. random (reaction).
18. $1/f$.

## 11. Misconception Clinic (8+ Rows)

| Mistake | Why it happens | Fix + exam-safe habit |
|---|---|---|
| T-l curve for $g$ | Raw plot habit | Square to T²; linearise first always |
| Tiny slope triangle | Rushing | ≥ half line, on-line points, show Δ |
| No units in heads | Format blindness | Quantity/unit every head; check before plotting |
| One timing | Overconfidence | 20 swings ×2 + mean; reaction ÷20 |
| $l$ to hook not centre | Length ambiguity | Support to bob centre; state it |
| Slope = table points | Line ignorance | Points ON line, not data dots |
| Origin forced wrongly | Habit | Origin only if theory $y\propto x$ ($1/v$-$1/u$ has intercept!) |
| Mixed decimals | Carelessness | Fix decimals per column (Vernier 2, micro 3) |
| Mid-rounding | Calculator dump | 3 s.f. at end; keep extra mid-chain |
| Precaution without reason | Slogan | "Avoided X because Y drifts" — reason carries the mark |
| Systematic averaged away | Error confusion | Mean kills random; recalibrate systematic |
| Wrong linear form | Memory | Pendulum T²-l, lens 1/v-1/u, Ohm V-I, block sin-sin |

## 12. Formula Sheet (Tear-Off Memory)

- Mean $\bar x = \Sigma x/n$; $\%\text{err} = \Delta x/x\times100\%$; sums Δ add, products % add.
- Pendulum $T = 2\pi\sqrt{l/g}$; $T^2 = (4\pi^2/g)l$; $g = 4\pi^2$/slope ($\mathrm{s^2/m}}$).
- Lens $1/f = 1/u+1/v$; $f = uv/(u+v)$; $1/v$-$1/u$ cuts $1/f$, slope −1.
- Ohm $V = IR$ ($V$-$I$ slope $R$); cell $V = E-Ir$ (cut $E$, slope $-r$).
- Glass $n = \sin i/\sin r$ (slope); $U = W_a-W_w$; $RD = W_a/U$; spring $k$ = $F$-$e$ slope.

## 13. Checklist + Next

**Checklist — tick before leaving:**

- ☐ Variables (change/respond/hold) for 5 families
- ☐ Table heads + 5 rows + decimals habit
- ☐ Linear form picked + origin/intercept verdict
- ☐ Big triangle + units + target derived
- ☐ Precautions bank (2–3 per family with reasons)
- ☐ Conclusion skeleton (slope → target → compare → error)
- ☐ 6 examples + 18 practice closed-book, timed

**Next:** → Past-paper blitz: timed Paper 1 (50 MCQ, 75 min) + Paper 2 theory (90 min)
+ Paper 3 table/graph (165 min) under exam conditions. Bring stopwatch, ruler, calculator.
