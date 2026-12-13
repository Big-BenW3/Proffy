---
topic_id: phy-05-newton-laws-friction
title: Newton Laws, Friction and Equilibrium
formulas:
  - "F = ma"
  - "W = mg"
  - "F_{f} = \\mu R"
  - "F_1/\\sin\\alpha = F_2/\\sin\\beta = F_3/\\sin\\gamma"
  - "M = Fd\\ (moment)"
prerequisites:
  - phy-02-scalars-vectors (resultant, Lami)
  - phy-03-linear-motion (a, g)
outcomes:
  - Apply N1/N2/N3 with free-body diagrams in 60 s
  - Solve friction (static/kinetic, mu) and inclined planes
  - Balance moments and Lami equilibrium for full WAEC marks
---

# phy-05 — Newton Laws, Friction and Equilibrium

## 1. Hook — Danfo Push, Okada Helmet, Harmattan Door

A danfo stuck in Oshodi mud: ten boys push, it finally lurches — Newton II ($F = ma$).
You wear a helmet on okada because your head wants to keep moving when the bike stops —
Newton I. You feel the door slam your hand when you slam it — Newton III.
WAEC turns these street truths into free-body diagrams, $F = ma$ along slopes,
friction $F = \mu R$, and moments that must balance. Miss the diagram, miss the marks.

Weight of this chapter: Newton II underlies every dynamics question; friction appears
in brakes, tyres, walking; equilibrium (Lami + moments) is a guaranteed Paper 2 section
plus the force-board/moments Paper 3.

**After this lesson:** draw FBD in 30 s, write $\Sigma F = ma$ per axis, compute
limiting friction, balance moments about any pivot, and quote N3 action-reaction pairs
without the classic "equal and opposite so they cancel" error.

## 2. Nigerian Real World

- **Danfo push (N2).** 1500 kg danfo needs $a = 0.5\,\mathrm{m/s^2}$: net $F = 750$ N.
  Ten boys × 100 N = 1000 N gross, minus 250 N mud friction → 750 net. Net, not gross, accelerates.
- **Okada helmet (N1).** Sudden stop: body continues (inertia). Seatbelt/helmet supplies
  the stopping force over distance/time to cut peak $F$. JAMB asks "why" — inertia answer.
- **Harmattan door slam (N3).** Hand hits door with $F$; door hits hand with $-F$.
  Different bodies, so no cancellation. Action-reaction never act on the same body.
- **NEPA ladder lean.** Ladder against wall: friction at ground + normal at wall balance
  weight moment. Oily floor ($\mu \to 0$) → slips. Moments about foot kill unknowns.
- **Borehole pulley.** Rope over wheel: you pull down $T$, bucket rises $T$ (massless
  frictionless pulley). Atwood with two masses: net $= (m_1-m_2)g$, total mass $m_1+m_2$.
- **Market head-pan balance.** Woman balances 20 kg load: head normal = weight,
  neck friction prevents slip. Centre of gravity over base → stable.
- **Rain tyre skid.** Wet tar: $\mu$ halves → braking $a = \mu g$ halves → stopping
  distance doubles. FRSC "slow in rain" is $F = \mu R$.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Inertia | kg (mass) | m | Stubbornness to change motion | N1; mass measures it |
| Net force | N | ΣF | Leftover push after tug-of-war | Vector sum; causes $a$ |
| Mass | kg | m | Matter amount | Scalar; $F/a$; constant everywhere |
| Weight | N | W | Earth pull | Vector down; $mg$; varies with $g$ |
| Normal reaction | N | R/N | Table pushing back up | Perpendicular contact force |
| Tension | N | T | Rope pull both ends | Same throughout massless string |
| Friction (static) | N | $F_s$ | Grip before slip | Self-adjusts to applied, max $\mu_sR$ |
| Friction (kinetic) | N | $F_k$ | Drag during slide | $\approx \mu_kR$, opposes motion |
| Coefficient μ | — | μ | Slip-periness number | $\mu = F/R$; dimensionless; <1 usually |
| Limiting friction | N | $F_{lim}$ | Max grip | $\mu R$; motion impends above it |
| Angle of friction | ° | λ | Grip angle | $\tan\lambda = \mu$ |
| Moment | N·m | M/τ | Turning effect | $Fd_{\perp}$; clockwise vs anticlockwise |
| Couple | N·m | — | Pure twist (two equal-opposite) | $F\times$ separation; no net force |
| Equilibrium | — | — | No move, no turn | ΣF = 0 and ΣM = 0 |
| Action-reaction | N | — | Hit back | N3 pair: equal, opposite, different bodies |
| Weightlessness | — | — | Lift drop feeling | Apparent $R = m(g\pm a)$; free fall → 0 |

$g = 10\,\mathrm{m/s^2}$ SSCE. Mass constant; weight $= mg$.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Newton I — inertia

Without net force, velocity stays (rest or uniform). Proof by absence: $F = 0 \Rightarrow a = 0$.
Demos: passenger lurch (bus starts → body stays), dust from wrapper (sudden shake),
coin on card (card flicked, coin drops). JAMB "which law explains…?" → N1 for
lurch/dust/helmet; N2 for $F = ma$ numbers; N3 for recoil/kick pairs.

### 4.2 Newton II — $F = ma$

Define 1 N: force giving 1 kg an $a$ of $1\,\mathrm{m/s^2}$:

$$ F_{net} = ma $$

Units $\mathrm{kg\cdot m/s^2} = \mathrm{N}$ ✓. Vector: apply per axis.
Atwood: $m_1 > m_2$: net $(m_1-m_2)g = (m_1+m_2)a \Rightarrow a = (m_1-m_2)g/(m_1+m_2)$;
tension $T = m_1(g-a) = m_2(g+a)$. Lift: $R = m(g\pm a)$ (+ up accel, − down accel /
up decel). Free fall $a = g$ down → $R = 0$ (weightless).

Momentum form (awareness): $F = \Delta p/\Delta t$; impulse $Ft = \Delta(mv)$.
Same dimensions $\mathrm{MLT^{-2}}$ ✓.

### 4.3 Newton III — pairs

$$ F_{AB} = -F_{BA} $$

Equal size, opposite direction, different bodies, same type (both gravity, both contact).
Horse-cart, gun recoil, rocket exhaust, walking (foot back, ground forward).
Trap: "action and reaction cancel" — false, they act on different bodies.
Book on table: weight (earth on book) pairs with book-on-earth pull, NOT with table normal.
Normal pairs with book-on-table push.

### 4.4 Friction — $F = \mu R$

Laws: friction opposes relative motion/impending motion; proportional to normal $R$;
independent of contact area (SSCE); static $\ge$ kinetic usually.
Limiting:

$$ F_{lim} = \mu R,\qquad \mu = F/R $$

Dimensionless ✓. On flat: $R = mg \Rightarrow F_{lim} = \mu mg$, braking $a = \mu g$.
On incline $\theta$: $R = mg\cos\theta$, slide component $mg\sin\theta$;
slip when $\tan\theta > \mu$ (angle of repose/friction $\tan\lambda = \mu$).
Derive: $mg\sin\lambda = \mu mg\cos\lambda \Rightarrow \tan\lambda = \mu$.

Static adjusts (0 → max); kinetic roughly constant. Oil/water → μ drops; rough/sand → μ rises.
Rolling < sliding (bearings, ball wheels).

### 4.5 Inclined plane full solution

Resolve along/across slope. Smooth: $a = g\sin\theta$ down.
Rough (moving): net $= mg\sin\theta - \mu mg\cos\theta$:

$$ a = g(\sin\theta - \mu\cos\theta) $$

Units ✓. Hold at rest: applied $= mg\sin\theta$ up to $\mu R$ help.
Pulley + slope: include both masses in ΣF = (total m)a.

### 4.6 Moments + equilibrium

Moment about O:

$$ M = F\cdot d_{\perp} $$

Units $\mathrm{N\cdot m}$ (same dimensions as energy but NOT energy — no displacement) ✓.
Principle: Σ clockwise = Σ anticlockwise about any point for balance.
Couple: $M = F\times$ separation. Conditions:

$$ \Sigma F_x = 0,\quad \Sigma F_y = 0,\quad \Sigma M = 0 $$

Lami (3 concurrent): $F_1/\sin\alpha = F_2/\sin\beta = F_3/\sin\gamma$
(see phy-02). Metre-rule balance: $m_1d_1 = m_2d_2$ about pivot (uniform rule weight
acts at 50 cm). Centre of gravity must sit over base for stability; wider base/lower CG
= more stable (racing car vs trailer).

## 5. Graph Reading + Practical Setup

**Friction graph:** $F_{applied}$ vs $F_{friction}$: 45° line (grip holds) then plateau/drop
at limiting ($\mu_sR$) to kinetic level ($\mu_kR$). $F$ vs $R$ (varying load): straight
through origin, slope $= \mu$.

**Moments practical (metre rule + masses):**

Apparatus: uniform rule, knife-edge/pivot, hangers, slotted masses, thread, spring balance.

1. Balance rule alone → centre of gravity $G$ (≈50 cm).
2. Hang $W_1$ at $d_1$ left of pivot, $W_2$ right; adjust till horizontal.
3. Table $W/\mathrm{N}$, $d/\mathrm{m}$, $M = Wd$; verify $W_1d_1 = W_2d_2$ (±5%).
4. Incline variant: tilt plane, find slide angle $\phi$, $\mu = \tan\phi$.
5. Precautions: eye normal on rule, masses don't touch table, pivot sharp/frictionless,
   repeat + mean, draught-free, zero-check balance.

Marks: FBD [2], per-axis equation [2], substitution [2], answer+unit [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy N2 [4 marks]

1200 kg car accelerates 2.5 m/s². Net force? If engine gives 4000 N, friction?

**Solution:** $F_{net} = 1200(2.5) = 3000\,\mathrm{N}$ [2]. Friction $= 4000-3000 = 1000$ N
opposing [2]. Net, not engine, goes into $ma$.

### Example 2 — JAMB lift weight [5 marks]

60 kg woman in lift accelerating up 2 m/s² ($g = 10$). Apparent weight?

**Solution:** $R = m(g+a) = 60(12) = 720\,\mathrm{N}$ [3: formula 1, subst 1, value 1].
Down accel 2 → $60(8) = 480$ N. Free fall → 0. Unit N [1], direction note [1].
Trap: mass stays 60 kg — weight changes, mass doesn't.

### Example 3 — Friction limit + braking [7 marks]

800 kg car, $\mu = 0.6$, $g = 10$. Find max friction, braking $a$, stopping from 20 m/s.

**Solution:**

- $R = 8000$ N [1]; $F_{lim} = 0.6(8000) = 4800$ N [2].
- $a = F/m = 6\,\mathrm{m/s^2}$ (or $\mu g$) [2].
- $s = v^2/2a = 400/12 = 33.3\,\mathrm{m}$ [2: formula 1, value+unit 1].

### Example 4 — Incline slide [8 marks]

Block 5 kg on 30° rough incline, $\mu = 0.2$. Find $a$ down. Does it slide unaided?

**Solution:**

- $R = mg\cos30 = 50(0.866) = 43.3$ N [2].
- Down pull $= 50\sin30 = 25$ N [1]; max friction $= 0.2(43.3) = 8.66$ N [2].
- Net $= 16.34$ N; $a = 16.34/5 = 3.27\,\mathrm{m/s^2}$ [2]; slides since $25 > 8.66$ [1].
- Check $\tan30 = 0.577 > 0.2$ → slides ✓.

### Example 5 — Atwood + tension [8 marks]

3 kg vs 2 kg over smooth pulley, $g = 10$. Find $a$, $T$.

**Solution:**

- Net $= (3-2)10 = 10$ N [1]; total $5$ kg [1]; $a = 2\,\mathrm{m/s^2}$ [2].
- $T = 2(10+2) = 24$ N [2] (check $3(10-2) = 24$ ✓) [1]; N [1].

### Example 6 — Moments + Lami (WAEC style) [10 marks]

Uniform 1 m rule (weight 2 N) pivoted at 30 cm mark, 6 N hangs at 0 cm.
Where must 4 N hang on other side to balance?

**Solution:**

- Rule weight at 50 cm: 20 cm right of pivot → moment $2(0.20) = 0.40$ N·m clockwise [3].
- 6 N at 30 cm left → $6(0.30) = 1.80$ anticlockwise [2].
- Need clockwise $1.80-0.40 = 1.40$ from 4 N: $d = 1.40/4 = 0.35$ m right of pivot
  → at 65 cm mark [4]; unit + side stated [1].
- Lami check form accepted if force-board variant.

## 7. Diagrams (3)

```diagram
{"title": "Free-body + incline resolution", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "box", "x": 150, "y": 250, "w": 120, "h": 80, "label": "block: W down, N perp, F opp motion"}, {"type": "arrow", "from": [210, 250], "to": [210, 350], "label": "W=mg"}, {"type": "arrow", "from": [210, 330], "to": [330, 330], "label": "applied vs friction"}, {"type": "box", "x": 600, "y": 330, "w": 250, "h": 50, "label": "slope theta"}, {"type": "arrow", "from": [725, 300], "to": [725, 400], "label": "mg: sin down, cos in"}]}
```

*Caption: Flat — vertical $W$ vs $R$, horizontal applied vs friction.
Slope — $mg$ splits; friction caps at $\mu R$. Net along motion $= ma$.*
**Label this for marks:** all four arrows, $R \perp$ surface, friction opposing motion.

```diagram
{"title": "Action-reaction + lift scale", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "circle", "x": 250, "y": 200, "r": 40, "label": "hand hits door F"}, {"type": "arrow", "from": [290, 200], "to": [420, 200], "label": "door hits hand -F"}, {"type": "box", "x": 650, "y": 150, "w": 150, "h": 120, "label": "lift + person R"}, {"type": "arrow", "from": [725, 270], "to": [725, 350], "label": "W=mg down"}]}
```

*Caption: Pairs on different bodies — never cancel. Lift scale reads $R = m(g\pm a)$,
not $mg$, when accelerating. Free fall → scale zero.*
**Label this for marks:** two bodies per pair, $R$ vs $W$ arrows, $\pm a$ note.

```diagram
{"title": "Moments balance + couple", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "arrow", "from": [100, 300], "to": [900, 300], "label": "metre rule, pivot triangle"}, {"type": "arrow", "from": [200, 300], "to": [200, 400], "label": "W1 down d1"}, {"type": "arrow", "from": [700, 300], "to": [700, 400], "label": "W2 down d2"}, {"type": "box", "x": 100, "y": 100, "w": 300, "h": 60, "label": "couple: F up + F down = twist"}]}
```

*Caption: $W_1d_1 = W_2d_2$ about pivot (add rule weight at 50 cm).
Couple = two equal-opposite separated forces; turns without translating (steering, tap).*
**Label this for marks:** pivot, $d_1$/$d_2$ brackets, clockwise vs anticlockwise arcs.

## 8. Solved Demo

**WAEC theory (10 marks).** *State N1, N2, N3 [6]. A 2000 kg car tows 1000 kg trailer
with engine 6000 N, friction 1000 N total. Find $a$ and tow-bar pull [4].*

Model: N1 inertia/zero-net [2]; N2 $F = ma$ + 1 N definition [2]; N3 pair + different-bodies [2].
Numbers: net $= 5000$ N, total $3000$ kg → $a = 1.67\,\mathrm{m/s^2}$ [2];
trailer needs $1000(1.67) +$ its friction share — simplified: tow pull $= m_{tr}a + f_{tr}$;
with equal split $f_{tr} = 333$ → $2000$ N approx [2, method credited].
FBD with engine forward, friction back required.

**JAMB speed MCQ.** *A book rests on a table. Action-reaction pair to its weight is?
A. normal on book B. book on table C. earth pull on book D. book pull on earth.*

Log: weight = earth-on-book gravity. Pair = book-on-earth gravity (swap bodies, same type).
A is contact, different type — out. B is contact pair to normal — out. C restates weight — out.
**D.** 15-second N3 test.

## 9. Practice (18)

**MCQ (10):**

1. 2 kg mass, net 10 N → $a$? A. 20 B. 5 C. 12 D. 0.2 m/s²
2. Passenger lurches forward on braking — which law? A. N1 B. N2 C. N3 D. Hooke
3. Static friction vs applied (before slip)? A. equal-opposite B. zero C. max D. double
4. $\mu = F/R$: unit? A. N B. dimensionless C. N/m D. kg
5. Block 10 N on 30° smooth slope, down-force? A. 10 B. 8.66 C. 5 D. 0 N
6. Lift accelerates down 3 m/s², 50 kg apparent? ($g=10$) A. 650 B. 500 C. 350 D. 0 N
7. Action-reaction act on? A. same body B. different bodies C. same line only D. cancel
8. Moment unit? A. N B. J C. N·m D. W
9. Atwood 4 kg vs 1 kg ($g=10$), $a$? A. 10 B. 6 C. 2 D. 7.5 m/s²
10. Angle of friction $\lambda$: $\tan\lambda =$ ? A. μ B. 1/μ C. mg D. R

**WAEC (5):**

11. State N1/N2/N3 with one example each [6]. Define 1 N [2]. Total [8].
12. 1500 kg car, engine 4500 N, friction 1500 N. Find $a$ [4]. Tow 500 kg trailer — tow force? [4]. Total [8].
13. 4 kg block, $\mu = 0.3$, flat ($g=10$). Max friction? [3]. Push 15 N — moves? $a$? [4]. Total [7].
14. Uniform rule 1 m, 3 N weight, pivot 40 cm, 8 N at 0 cm. Where 5 N balances? [6]. Two stability factors? [2]. Total [8].
15. Describe inclined-plane experiment for $\mu = \tan\phi$, table + two precautions [8].

**Fill blank (3):**

16. Limiting friction $F =$ ______.
17. Lift accelerating up: apparent weight $R = $ ______.
18. Equilibrium needs ΣF = 0 and ______.

## 10. Answer Key With Steps

1. **B** — $10/2$.
2. **A** — inertia continues.
3. **A** — adjusts to match until max.
4. **B**.
5. **C** — $10\sin30$.
6. **C** — $50(10-3) = 350$.
7. **B**.
8. **C** — same dims as energy, different concept.
9. **B** — $(3)(10)/5 = 6$.
10. **A**.
11. Laws + examples [6]; 1 N = 1 kg·m/s² [2].
12. Net 3000, total 1500 → $a = 2$ [4]; trailer $500(2) = 1000$ + share friction [4: method].
13. $R = 40$, $F_{lim} = 12$ N [3]; 15 > 12 moves; $a = (15-12)/4 = 0.75$ (using kinetic≈max) [4].
14. Rule moment $3(0.10) = 0.30$ right [1]; 8 N moment $8(0.40) = 3.20$ left [2];
    need $2.90$ right from 5 N → $0.58$ m right of pivot → 98 cm mark (overhang — discuss) [3];
    stability: low CG, wide base [2].
15. Raise till slip, $\phi$ = repose, $\mu = \tan\phi$ [4]; table angle/repeat [2]; precautions:
    clean surfaces, slow raise, normal protractor view [2].
16. $\mu R$.
17. $m(g+a)$.
18. ΣM = 0 (moments balance).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Gross $F$ into $ma$ | Forgets friction | Net = applied − friction; FBD first |
| Weight = mass | Everyday scale | Mass kg constant; weight $mg$ N varies |
| Pairs cancel | Same-body illusion | Different bodies → no cancellation; swap bodies to find pair |
| Friction helps motion | Direction slip | Always opposes relative/impending motion |
| $\mu$ has units N | Formula blur | Ratio $F/R$ → dimensionless |
| Moment = energy | Unit coincidence | N·m turning vs J work; no displacement in moment |
| $R = mg$ always | Flat-only habit | Slope: $mg\cos\theta$; lift: $m(g\pm a)$ |
| Static = kinetic | One-number myth | Static adjusts to max; kinetic lower constant |
| Pivot choice changes answer | Moment fear | Any pivot works; pick to kill unknowns |
| Centrifugal in FBD | Feeling error | Only centripetal inward; inertia explains the rest |

## 12. Formula Sheet

- N2 $F_{net} = ma$; weight $W = mg$; lift $R = m(g\pm a)$.
- Friction $F_{lim} = \mu R$; flat $R = mg$; slope $R = mg\cos\theta$;
  slide if $\tan\theta > \mu$; $\tan\lambda = \mu$.
- Slope $a = g(\sin\theta-\mu\cos\theta)$; Atwood $a = (m_1-m_2)g/(m_1+m_2)$.
- Moment $M = Fd_{\perp}$; ΣF = 0, ΣM = 0; couple $F\times$gap.
- Lami $F_1/\sin\alpha = F_2/\sin\beta = F_3/\sin\gamma$.

## 13. Checklist + Next

- ☐ N1/N2/N3 stated + example + pair test
- ☐ FBD + per-axis ΣF = ma in <60 s
- ☐ Friction trio ($F_{lim}$, slope, braking $a = \mu g$)
- ☐ Incline + Atwood + lift formulas derived
- ☐ Moments + Lami + stability recited

**Next:** → phy-06-work-energy-power (forces acting through distance).
