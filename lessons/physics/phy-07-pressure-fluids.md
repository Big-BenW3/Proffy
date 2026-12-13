---
topic_id: phy-07-pressure-fluids
title: Pressure, Fluids and Equilibrium of Bodies
formulas:
  - "p = F/A"
  - "p = h\\rho g"
  - "F_{up} = W_{displaced} = V\\rho g"
  - "Upthrust = real - apparent"
  - "RD = \\rho/\\rho_{water}"
prerequisites:
  - phy-01-measurements-units (density, units)
  - phy-05-newton-laws-friction (forces, moments)
outcomes:
  - Compute p = F/A and h-rho-g with unit checks
  - Apply Archimedes/flotation to density and submarine problems
  - Explain hydraulics, barometer and capillarity for WAEC theory
---

# phy-07 — Pressure, Fluids and Equilibrium of Bodies

## 1. Hook — Heel vs Flat Shoe, Borehole Depths, Danfo Jack

A lady in stilettos dents the tiles; a soldier in boots doesn't — same weight,
different area. A borehole 30 m deep pushes water up hard — depth, not width, sets
pressure. A danfo jack lifts 2 tonnes with one hand — small piston pressure piped
to a big piston multiplies force. One equation ($p = F/A$) plus one fluid rule
($p = h\rho g$) runs all of it, and WAEC asks both yearly.

Hydraulics, barometers, Archimedes, flotation, capillarity, surface tension:
this chapter is wide but shallow — definitions + two derivations + experiment lines
score everything.

**After this lesson:** heel/bed-of-nails numbers, $h\rho g$ columns, hydraulic lift
ratios, upthrust/RD by displacement, float/sink test, barometer/tube readings.

## 2. Nigerian Real World

- **Stiletto vs boot.** 600 N woman: heel $1\,\mathrm{cm^2}$ ($10^{-4}\,\mathrm{m^2}$)
  → $6\times10^6$ Pa; boot $300\,\mathrm{cm^2}$ → $2\times10^4$ Pa (300× less).
  Sharp knife, drawing pin, camel feet — same $1/A$ law.
- **Borehole pressure.** 30 m water column: $p = 30(1000)(10) = 3\times10^5$ Pa
  (3 atm gauge). Leaks at joints scale with $h$, not tank width. Dams thicken at base.
- **Danfo hydraulic jack.** Effort 100 N on $2\,\mathrm{cm^2}$ → $p$; load piston
  $200\,\mathrm{cm^2}$ → $10\,000$ N. Force ×100, distance ÷100 (volume conserved).
- **NEPA transformer oil.** Coolant + insulator; hydrometer checks RD; expansion tank
  takes $h\rho g$ breathing.
- **Harmattan well bucket.** Feels lighter in water (upthrust) — apparent loss =
  weight of displaced water. Same trick weighs yam in brine for density.
- **Market canoe (Makoko).** Floats when weight = displaced water weight; loads until
  waterline hits Plimsoll mark. Submarine squeezes air out to sink (average density > water).
- **Mosquito on water.** Surface tension skin holds needle/insect; detergent breaks it.
  Capillary rise waters harmattan seedlings through soil pores; ink climbs chalk.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Pressure | pascal | p | Squeeze per area | $F/A$; $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$ |
| Atmospheric | Pa/atm/mmHg | $P_0$ | Air ocean weight | $\approx 1.013\times10^5$ Pa = 760 mmHg = 10.3 m water |
| Gauge vs absolute | Pa | — | Above air vs above vacuum | Absolute = gauge + $P_0$ |
| Density | kg/m³ | ρ | Packing | $m/V$; water 1000 |
| Relative density | — | RD | Vs water | $\rho/\rho_{water}$; = SG |
| Upthrust/buoyancy | N | U | Water pushing up | Weight of displaced fluid |
| Archimedes | — | — | Eureka rule | Loss = displaced weight |
| Flotation | — | — | Float condition | $W = U$; average $\rho \le$ fluid $\rho$ |
| Hydraulics | — | — | Pressure pipes force | Same $p$, $F \propto A$ (Pascal's law) |
| Viscosity | Pa·s | η | Thickness (palm oil vs water) | Resists flow; slows terminal fall |
| Surface tension | N/m | γ | Water skin | Cohesion film; drops beading |
| Cohesion/adhesion | — | — | Self-stick vs wall-stick | Mercury convex (cohesion), water concave |
| Capillarity | m rise | h | Climb in thin tube | $h = 2\gamma\cos\theta/\rho gr$; narrower → higher |
| Barometer | mmHg | — | Air weighing scale | Mercury ~760 mm; water ~10.3 m; aneroid dial |
| Manometer | cm fluid | — | Gas pressure gauge | $p = P_0 \pm h\rho g$ |

Averages for floaters: ship steel + air average < water → floats despite steel > water.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 $p = F/A$ and why area rules

$$ p = \frac{F}{A} $$

Units $\mathrm{N/m^2} = \mathrm{Pa}$ ✓. Dimensions
$\mathrm{MLT^{-2}/L^2} = \mathrm{ML^{-1}T^{-2}}$ ✓.
Same $F$, smaller $A$ → bigger $p$ (pin, blade, heel). Same $p$, bigger $A$ → bigger $F$
(hydraulics, suction cups, dam wall total $F = p_{avg}A$).

### 4.2 Fluid column $p = h\rho g$

Column height $h$, area $A$: weight $= mg = (\rho Ah)g$; pressure:

$$ p = \frac{\rho Ahg}{A} = h\rho g $$

Units $\mathrm{m\cdot kg/m^3\cdot m/s^2} = \mathrm{N/m^2}$ ✓.
Independent of tube width/shape (hydrostatic paradox) — only vertical $h$ and fluid $\rho$.
Dam: $p$ grows with depth → wall thicker at base. Total force on wall width $w$:
$F = \tfrac{1}{2}\rho g w H^2$ (triangle average $h/2$).

U-tube difference: $\Delta p = \Delta h\,\rho g$. Mercury 76 cm ↔ water 10.3 m:

$$ h_{water} = \frac{13\,600}{1000}\times0.76 \approx 10.3\,\mathrm{m} $$

since $\rho_{Hg} = 13\,600\,\mathrm{kg/m^3}$.

### 4.3 Pascal + hydraulics

Pressure applied to enclosed fluid transmits undiminished:

$$ p_1 = p_2 \;\Rightarrow\; \frac{F_1}{A_1} = \frac{F_2}{A_2}
\;\Rightarrow\; F_2 = F_1\frac{A_2}{A_1} $$

Work conserved: $F_1d_1 = F_2d_2$ so $d_2 = d_1(A_1/A_2)$ — force multiplied,
distance divided. Brakes, jacks, excavators. WAEC numbers: ratios 1:50 → 50× force.

### 4.4 Archimedes + upthrust

Immersed body displaces volume $V$; fluid would have weighed $V\rho g$; pressure
difference bottom−top supplies exactly that upward:

$$ U = W_{displaced} = V_{sub}\rho_{fluid}g $$

Apparent weight $= W_{real} - U$. Floats when $W = U$ fully-or-partly submerged:

$$ V_{sub}/V_{body} = \rho_{body}/\rho_{fluid} $$

Ice ($\rho$ 917) in water: 91.7% submerged. RD by displacement:
$RD = W_{air}/(W_{air}-W_{water})$ (loss = displaced water weight).
Bottle method: $RD = (m_{liquid}-m_{empty})/(m_{water}-m_{empty})$.

Sink/float: $\rho_{avg} < \rho_f$ floats; $=$ suspends; $>$ sinks.
Ships: steel displaces big water volume via hull; submarines vary average via ballast;
hot-air balloons displace air ($U = V\rho_{air}g$).

### 4.5 Atmosphere, barometer, siphon, pumps

Air column weight → $P_0 \approx 1.013\times10^5$ Pa $= 76\,\mathrm{cmHg} = 10.3$ m water.
Mercury barometer: $P_0 = h\rho g$; rises with high pressure (fair harmattan),
falls before rain. Aneroid: evacuated box flex. Siphon: runs while outlet below inlet
surface ($P_0$ pushes over hump; gravity drains). Suction pump limited to ~10.3 m water
($P_0$ ceiling); force pump/pressure pushes beyond. Borehole submersible pushes from below.

### 4.6 Viscosity, surface tension, capillarity (theory lines)

Viscosity η: honey/palm oil slow (big η), water fast; $F \propto \eta$ drag;
hot oil thins. Surface tension γ: molecules pull in, skin minimizes area (spheres,
beading, needle float, insects walk). Hot/soapy water lowers γ (washing!).
Capillary: adhesion up wall + tension lifts column until weight balances:

$$ h = \frac{2\gamma\cos\theta}{\rho gr} $$

Narrower $r$ → higher $h$ (soil, wick, blotting, xylem). Mercury $\theta > 90°$ → depression.
WAEC asks "explain" — quote cohesion vs adhesion + bore size effect.

## 5. Graph Reading + Practical Setup

**Graphs:** $p$ vs $h$ (same fluid): straight through origin, slope $\rho g$.
$F$ vs $A$ (same $F$): hyperbola ($p$ constant). Upthrust vs $V_{sub}$: straight, slope $\rho g$.
Hydrometer scale non-linear but calibrated in RD.

**RD practical (upthrust or bottle):**

Method A (spring balance): weigh solid air ($W_a$), fully in water ($W_w$);
$RD = W_a/(W_a-W_w)$. Repeat 3×, mean.
Method B (density bottle): masses empty $m_0$, + water $m_w$, + liquid $m_l$;
$RD = (m_l-m_0)/(m_w-m_0)$. Fill brim, no bubbles, dry outside, same temperature.

Table: liquid | $m/\mathrm{g}$ | RD. Precautions: no air bubbles, bottle dry outside,
thread thin/light, fully immersed/no wall touch, eye normal, repeat + mean,
temperature constant (ρ varies).

Marks: $U = W_a-W_w$ [1], ratio [1], value + dimensionless [1], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Heel pressure [4 marks]

600 N on 2 cm² total heel area. Pressure? In kPa.

**Solution:** $A = 2\times10^{-4}\,\mathrm{m^2}$ [1]; $p = 600/2\times10^{-4} = 3\times10^6$ Pa [2];
$= 3000$ kPa [1]. Boots 600 cm² → 10 kPa (300× less).

### Example 2 — $h\rho g$ dam +Hg conversion [7 marks]

(a) Water 5 m down: gauge $p$? (b) Express 760 mmHg in Pa ($\rho = 13\,600$, $g = 10$).

**Solution:**

- (a) $p = 5(1000)(10) = 5\times10^4$ Pa [3].
- (b) $0.76(13\,600)(10) = 103\,360 \approx 1.03\times10^5$ Pa [4: conv 1, subst 1, value 1, unit 1].

### Example 3 — Hydraulic jack [6 marks]

Effort 80 N on 4 cm² lifts load on 200 cm². Load? Distance trade if effort moves 50 cm?

**Solution:** $F_2 = 80(200/4) = 4000$ N [3]. $d_2 = 50(4/200) = 1.0$ cm [3: volume const 1, value 1, unit 1].

### Example 4 — Upthrust + RD [8 marks]

Solid weighs 6.0 N air, 4.5 N water. Find $U$, $V$, RD ($\rho_w = 1000$, $g = 10$).

**Solution:**

- $U = 6.0-4.5 = 1.5$ N [2].
- $V = U/\rho g = 1.5/10\,000 = 1.5\times10^{-4}\,\mathrm{m^3}$ [3].
- $RD = 6.0/1.5 = 4.0$ [2]; dimensionless [1].

### Example 5 — Flotation fraction [6 marks]

Iceberg $\rho = 900$, sea $1025\,\mathrm{kg/m^3}$. Fraction submerged? Why ships float in denser sea easier?

**Solution:** $f = 900/1025 = 0.878$ (87.8%) [3: formula 1, subst 1, value 1].
Higher $\rho_f$ → bigger $U$ per volume → less submergence / more cargo [3].

### Example 6 — Suction limit + siphon [8 marks]

(a) Why can't a suction pump lift water 15 m? (b) Siphon outlet 2 m below tank surface:
exit speed? (Torricelli $v = \sqrt{2gh}$.)

**Solution:**

- (a) $P_0$ supports max $P_0/\rho g \approx 10.3$ m [3]; 15 m needs pushing (force/submersible) [2].
- (b) $v = \sqrt{2(10)(2)} = \sqrt{40} \approx 6.3\,\mathrm{m/s}$ [3: formula 1, value 1, unit 1].

## 7. Diagrams (3)

```diagram
{"title": "Heel vs boot + dam triangle", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 100, "y": 300, "w": 60, "h": 60, "label": "heel small A big p"}, {"type": "box", "x": 250, "y": 300, "w": 150, "h": 60, "label": "boot big A small p"}, {"type": "box", "x": 600, "y": 150, "w": 250, "h": 210, "label": "dam: p grows with h"}, {"type": "arrow", "from": [850, 150], "to": [850, 360], "label": "p=h rho g triangle"}]}
```

*Caption: Same $F$, $p \propto 1/A$. Dam pressure triangle — total force at $H/3$
from base, wall thickest there. Label $h$ vertical only.*
**Label this for marks:** $F$ arrows equal, $A$ brackets, $h$ arrow, $p$ growth arrow.

```diagram
{"title": "Hydraulic lift + U-tube", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 120, "y": 250, "w": 100, "h": 100, "label": "small A1 F1"}, {"type": "box", "x": 400, "y": 250, "w": 200, "h": 100, "label": "big A2 F2=F1A2/A1"}, {"type": "arrow", "from": [220, 250], "to": [400, 250], "label": "same p pipe"}, {"type": "box", "x": 700, "y": 200, "w": 150, "h": 150, "label": "U-tube dh: dp=dh rho g"}]}
```

*Caption: Pressure same, force scales with area, travel scales inverse.
U-tube height gap reads gauge pressure directly.*
**Label this for marks:** $A_1$/$A_2$, $p$ pipe, $\Delta h$ bracket.

```diagram
{"title": "Archimedes + float line", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 150, "y": 200, "w": 200, "h": 150, "label": "tank water"}, {"type": "box", "x": 200, "y": 230, "w": 100, "h": 80, "label": "block Vsub"}, {"type": "arrow", "from": [250, 310], "to": [250, 380], "label": "W down"}, {"type": "arrow", "from": [350, 310], "to": [350, 240], "label": "U up = displaced"}, {"type": "box", "x": 600, "y": 250, "w": 250, "h": 100, "label": "ship: avg rho < water"}]}
```

*Caption: $U$ = displaced weight; apparent = real − $U$. Float line where $W = U$;
fraction submerged = density ratio. Label $V_{sub}$.*
**Label this for marks:** waterline, $W$ vs $U$ arrows, displaced volume shade.

## 8. Solved Demo

**WAEC theory (10 marks).** *State Archimedes [3]. Describe upthrust weighing to find RD
of a solid [5]. Why does a ship float though steel sinks? [2].*

Model: loss = displaced weight [3]. Weigh air, weigh immersed (thin thread, no touch),
$U = W_a-W_w$, $RD = W_a/U$, repeat + mean [5]. Ship average (steel + air) < water;
hull displaces huge volume so $U$ = weight [2].

**JAMB speed MCQ.** *Hydraulic pistons 5 cm² and 100 cm². 20 N effort lifts?
A. 20 B. 100 C. 400 D. 2000 N.*

Log: ratio $100/5 = 20$ → $20(20) = 400$. **C in 10 s.** Trap D uses diameter² wrong.

## 9. Practice (18)

**MCQ (10):**

1. Pressure unit? A. N B. Pa C. J D. W
2. Heel 1 cm² vs boot 500 cm², same $F$: heel $p$? A. equal B. 500× C. 1/500 D. 250×
3. 10 m water gauge ($g=10$)? A. 10⁵ Pa B. 10⁴ C. 10³ D. 10⁶ Pa
4. 76 cmHg ≈ ? A. 10.3 m water B. 1.03 m C. 103 m D. 0.76 m water
5. $U$ equals? A. body weight B. displaced weight C. $mgh$ D. $pA^2$
6. Solid 8 N air, 6 N water → RD? A. 4 B. 3 C. 2 D. 0.75
7. Jack ratio $A_2/A_1 = 25$, effort 40 N → load? A. 1000 B. 65 C. 40 D. 1.6 N
8. Suction pump max water ~? A. 1 m B. 10.3 m C. 76 m D. unlimited
9. Ice ($\rho$ 900) fraction submerged? A. 90% B. 10% C. 50% D. 100%
10. Capillary narrower tube → rise? A. higher B. lower C. same D. zero

**WAEC (5):**

11. Define pressure [2]. 500 N on 0.05 m². Find $p$ [3]. Two ways to reduce $p$? [2]. Total [7].
12. Derive $p = h\rho g$ [4]. Find $p$ 4 m oil ($\rho = 800$, $g=10$) [3]. Total [7].
13. State Pascal's law [2]. Jack $A_1 = 2$, $A_2 = 100\,\mathrm{cm^2}}$, effort 50 N. Load? [4]. Trade-off? [2]. Total [8].
14. State Archimedes [2]. Block 12 N air, 9 N brine ($\rho = 1200$). Find $U$, $V$, RD vs water [6]. Total [8].
15. Describe density-bottle RD of a liquid, steps + two precautions [8].

**Fill blank (3):**

16. SI unit of pressure is ______.
17. Apparent weight $= $ ______ $-$ upthrust.
18. Standard atmosphere $\approx $ ______ Pa.

## 10. Answer Key With Steps

1. **B**.
2. **B** — $1/A$.
3. **A** — $10(1000)(10)$.
4. **A**.
5. **B**.
6. **A** — $8/2$.
7. **A** — $40(25)$.
8. **B** — $P_0$ ceiling.
9. **A** — $900/1000$.
10. **A** — $h \propto 1/r$.
11. $F/A$ + Pa [2]; $10\,000$ Pa [3]; bigger $A$ / smaller $F$ [2].
12. Weight/area algebra [4]; $32\,000$ Pa [3: subst 2, value+unit 1].
13. Transmits undiminished [2]; $50(50) = 2500$ N [4]; small travel, big force [2].
14. Loss = displaced [2]; $U = 3$ N [1]; $V = 3/(1200·10) = 2.5\times10^{-4}$ m³ [2];
    mass $1.2$ kg → $\rho = 4800$? Check: $W = 12 = mg$ → $m = 1.2$, $/V = 4800$,
    RD $= 4.8$ [3: method 2, value 1].
15. $m_0$, $m_w$, $m_l$, ratio [5]; no bubbles, dry, same T [any two, 2]; dimensionless [1].
16. pascal (N/m²).
17. real (true) weight.
18. $1.013\times10^5$ (≈10⁵).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Wide tank = more base $p$ | Volume intuition | Only $h\rho g$; shape/width irrelevant |
| Absolute vs gauge swap | $P_0$ forget | Absolute = gauge + $P_0$; state which |
| $U$ = body weight always | Float-only memory | $U$ = displaced; equals $W$ only floating |
| RD with units | Ratio blur | Dimensionless; tag "no units" |
| Hydraulics free energy | Force-only view | $Fd$ conserved; distance shrinks |
| Suction >10.3 m | Pump myth | $P_0$ ceiling; push from below beyond |
| Steel ship paradox | Material vs average | Average incl. air; hull volume displaces |
| Capillary wider = higher | Bore flip | $h \propto 1/r$; narrower higher |
| mmHg as energy | Unit drift | Pressure length; convert via $h\rho g$ |
| Friction-style $U$ direction | Arrow slip | $U$ always up, $W$ always down |

## 12. Formula Sheet

- $p = F/A$; $p = h\rho g$; $\Delta p = \Delta h\rho g$.
- $P_0 = 1.013\times10^5$ Pa $= 76$ cmHg $= 10.3$ m water.
- Pascal $F_2 = F_1A_2/A_1$; $d_2 = d_1A_1/A_2$.
- $U = V_{sub}\rho g = W_a-W_{app}$; $RD = W_a/(W_a-W_w)$;
  float $V_{sub}/V = \rho_b/\rho_f$.
- $\mu$-style: $\tan\lambda = \mu$ (friction) vs $h = 2\gamma\cos\theta/\rho gr$ (capillary).

## 13. Checklist + Next

- ☐ $F/A$ + $h\rho g$ + $P_0$ values cold
- ☐ Hydraulics ratio both ways
- ☐ Upthrust trio ($U$, $V$, RD) in <2 min
- ☐ Float fraction + ship/submarine lines
- ☐ Barometer/siphon/pump ceiling explained

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. 400 N on 0.02 m². $p$? → $20\,000$ Pa $= 20$ kPa.
2. 6 m water ($g=10$). Gauge $p$? → $60\,000$ Pa.
3. 76 cmHg in Pa ($\rho = 13\,600$, $g=10$)? → $\approx 1.03\times10^5$ Pa.
4. Jack $A_1 = 5$, $A_2 = 150\,\mathrm{cm^2}}$, effort 60 N. Load? → $1800$ N.
5. Body 10 N air, 7 N water. $U$? RD? → $3$ N; $10/3 \approx 3.33$.
6. Ice $\rho = 917$ fraction submerged? → $91.7\%$.
7. Suction pump max water? → $\approx 10.3$ m ($P_0$ ceiling).
8. Narrower capillary → rise? → Higher ($h \propto 1/r$).
9. Standard atmosphere? → $1.013\times10^5$ Pa $= 76$ cmHg $= 10.3$ m water.
10. Submarine dives by? → Raising average density (flooding ballast) above water.

## Appendix B — WAEC Wording Bank

- "Pressure is force per unit area, $p = F/A$; at depth $h$ in a fluid of density
  $\rho$, $p = h\rho g$, independent of the shape or width of the vessel."
- "Archimedes' principle states that a body immersed in a fluid experiences an upthrust
  equal to the weight of fluid displaced; a floating body displaces its own weight,
  so $V_{sub}/V = \rho_{body}/\rho_{fluid}$."
- "A hydraulic press transmits pressure undiminished (Pascal's law), so
  $F_2 = F_1A_2/A_1$ while $F_1d_1 = F_2d_2$ conserves work."
- Practical closer: "I ensured the solid was fully immersed without touching the vessel,
  removed air bubbles, viewed the balance normally, and repeated readings to obtain
  the mean apparent loss before computing RD as $W_{air}/(W_{air}-W_{water})$."

**Next:** → phy-08-temperature-expansion (heat makes things grow; thermometers read it).
