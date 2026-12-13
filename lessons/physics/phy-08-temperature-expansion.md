---
topic_id: phy-08-temperature-expansion
title: Temperature and Thermal Expansion
formulas:
  - "T_K = T_C + 273"
  - "\\Delta l = \\alpha l_0 \\Delta T"
  - "\\Delta A = 2\\alpha A_0 \\Delta T"
  - "\\Delta V = 3\\alpha V_0 \\Delta T"
  - "Q = mc\\Delta T,\\ Q = mL"
prerequisites:
  - phy-01-measurements-units (units, Kelvin)
  - phy-07-pressure-fluids (density varies with T)
outcomes:
  - Convert C/F/K and read any thermometer with fixed points
  - Compute linear/area/volume expansion with unit checks
  - Solve heat-capacity/latent calorimetry including mixtures
---

# phy-08 — Temperature and Thermal Expansion

## 1. Hook — Harmattan Mornings, NEPA Wires, Borehole Gaps

Harmattan dawn in Kano: thermometer reads 14°C, your breath fogs. Afternoon 34°C —
same air, 20 K hotter, molecules faster. NEPA aluminium wires sag low at noon,
tight at dawn — metal breathes with temperature. Railway lines in the north leave
gaps; bridges rest on rollers. All from $\Delta l = \alpha l_0\Delta T$ plus the rule
that thermometers are just expansion made readable.

JAMB: fixed points, $T_K$ conversion, $\alpha$ numbers, $Q = mc\Delta T$ vs $mL$.
WAEC Paper 2: thermometer calibration, bimetal, expansion gaps, calorimetry mixtures.
Paper 3: cooling curve / specific heat capacity practical.

**After this lesson:** calibrate any scale from ice/steam points, expand rods/plates/cavities
correctly, separate sensible vs latent heat, and run mixture calorimetry without sign errors.

## 2. Nigerian Real World

- **Harmattan thermometer.** $14^\circ\mathrm{C} = 287$ K dawn, $34^\circ\mathrm{C} = 307$ K noon.
  Gas-law ratios use 287/307, never 14/34. Clinical thermometer 35–42°C kink holds max.
- **NEPA sag.** 100 m Al line ($\alpha = 23\times10^{-6}$) noon 20 K hotter:
  $\Delta l = 23\times10^{-6}(100)(20) = 0.046$ m (4.6 cm). Enough to sag visibly;
  cold snap snaps overtight lines.
- **Borehole pipe burst.** Water in exposed pipe freezes/boils → volume jump cracks joints.
  Leave expansion loops; lag pipes.
- **Danfo tyre pressure.** Morning 200 kPa at 300 K, noon 330 K → $\approx 220$ kPa
  ($P\propto T$). Under-inflate + heat = blowout. Check cold.
- **Market bimetal (fire alarm).** Brass + iron strip bends to iron side when hot
  (brass $\alpha$ bigger). Thermostat breaks circuit — same strip in pressing iron.
- **Concrete bridge rollers.** 50 m deck, 40 K swing: $\Delta l \approx 2.4$ cm
  (concrete $\alpha \approx 12\times10^{-6}$). Rollers + gaps swallow it; fixed ends crack.
- **Palm-oil bottle.** Oil contracts dawn (bottle looks half), expands noon. Density
  $\rho = m/V$ falls as $V$ grows — hydrometer RD shifts with $T$.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Temperature | K (°C) | T | Hotness level |remeasure of mean molecular KE; determines heat flow direction |
| Heat | J | Q | Energy on the move | Flows hot→cold; $mc\Delta T$ / $mL$ |
| Celsius | °C | — | Water-anchored scale | Ice 0, steam 100 (1 atm) |
| Kelvin | K | — | Absolute scale | Ice 273, steam 373; $T_K = T_C+273$; no negatives |
| Fahrenheit | °F | — | US scale | Ice 32, steam 212; $F = 1.8C+32$ |
| Fixed points | °C/K | — | Thermometer anchors | Ice + steam at 1 atm; divide interval |
| Linear expansivity | /K | α | Stretch per degree | $\Delta l/l_0\Delta T$; steel $12\times10^{-6}$ |
| Area expansivity | /K | β | Spread per degree | $2\alpha$; holes expand like material |
| Volume expansivity | /K | γ | Swell per degree | $3\alpha$ solids; liquids/gases bigger |
| Bimetal | — | — | Two-metal bender | Differential α → curve; thermostats/alarms |
| Anomalous water | — | — | 0–4°C shrink | Contracts to 4°C max density, then expands; pipes burst, lakes freeze top-down |
| Specific heat $c$ | J/kg·K | c | Heating stubbornness | $Q/m\Delta T$; water 4200 (high) |
| Heat capacity $C$ | J/K | C | Whole-body stubbornness | $mc$; $Q = C\Delta T$ |
| Latent heat $L$ | J/kg | L | Hidden melting/boiling energy | $Q = mL$; fusion 336k (ice), vaporisation 2.26M (steam) |
| Calorimetry | — | — | Heat accounting | Loss = gain (isolated); include calorimeter $C$ |

Fixed upper/lower vary with pressure/purity — state "at standard atmospheric pressure".

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Scales from fixed points

Two anchors (ice $X_0$, steam $X_{100}$) linear property $X$:

$$ \frac{X - X_0}{X_{100}-X_0}\times100 = T_C,\qquad T_K = T_C + 273 $$

Mercury thread length, resistance, emf all linearised this way. Kelvin shifts zero to
−273.15°C (absolute zero, molecular motion stops). Ratios/differences for gas laws
MUST use K. Interval same size: $1\,\mathrm{K} = 1^\circ\mathrm{C}$ step.

Fahrenheit: $F = \tfrac{9}{5}C + 32$. Body $37^\circ\mathrm{C} = 98.6^\circ\mathrm{F}$.

### 4.2 Linear $\Delta l = \alpha l_0\Delta T$

Experiment: longer rod / hotter → bigger stretch, proportional both:

$$ \Delta l = \alpha l_0\Delta T,\qquad \alpha = \frac{\Delta l}{l_0\Delta T} $$

Units $\mathrm{m/(m\cdot K)} = \mathrm{K^{-1}}$ ✓. Values: invar ~$10^{-6}$,
steel $12\times10^{-6}$, brass $19\times10^{-6}$, aluminium $23\times10^{-6}$ per K.
Steel 1 m, 50 K: $\Delta l = 0.6$ mm — small per metre, huge per bridge.
Gaps/rollers/sag allow it; rivets heated then cooled clamp (thermal stress).

### 4.3 Area $\Delta A = 2\alpha A_0\Delta T$, volume $\Delta V = 3\alpha V_0\Delta T$

Square side $l_0(1+\alpha\Delta T)$: area $l_0^2(1+2\alpha\Delta T+...)$; drop $(\alpha\Delta T)^2$ tiny:

$$ \beta = 2\alpha,\qquad \gamma = 3\alpha\ (\text{solids}) $$

Holes/cavities expand as if filled (ring inner diameter grows — heats onto shaft looser,
cools grip). Liquids: container expands too — apparent = real − container; water anomaly
0–4°C excepted. Gases $\gamma \approx 1/273$ per °C (Charles).

### 4.4 Bimetal bend direction

Heat: high-α side longer → strip curves toward low-α side (brass-iron bends to iron).
Cool: reverse. Thermostat: bend breaks/makes contact at set $T$. Iron steps gap:
heat to expand, fit, cool to grip (shrink-fit).

### 4.5 Sensible $Q = mc\Delta T$ vs latent $Q = mL$

Heat to warm (temperature changes):

$$ Q = mc\Delta T $$

Units $\mathrm{kg\cdot(J/kgK)\cdot K} = \mathrm{J}$ ✓. High $c$ (water 4200) → slow to heat,
slow to cool (sea breeze lag, car radiator, hot-water bottle).

Heat to change state (temperature flat):

$$ Q = mL $$

Fusion (solid↔liquid, 0°C ice $L_f = 3.36\times10^5$), vaporisation (liquid↔gas,
100°C steam $L_v = 2.26\times10^6$). Steam burns worse than boiling water (extra $mL$).
Cooling curve plateaus at melting/boiling points — read $L$ there.

### 4.6 Mixture calorimetry (heat lost = heat gained)

Isolated vessel:

$$ m_1c_1(T_1-T_f) = m_2c_2(T_f-T_2) + C_{cal}(T_f-T_2) $$

Hot drop = cold rise + vessel rise. Sign discipline: hotter minus final = positive.
Include calorimeter copper $C$ when given. Phase change: add $mL$ leg
(e.g., ice at 0°C to water at $T_f$: $mL_f + mcT_f$).
Final $T_f$ between hot and cold — sanity check; outside → algebra sign error.

## 5. Graph Reading + Practical Setup

**Cooling curve:** $T$ vs $t$: steep fall (liquid cooling, $mc\Delta T$), flat plateau
(freezing, $mL$ out at constant $T$), steep fall (solid cooling). Plateau length ∝ $mL$.
Heating curve mirrored with boiling plateau at 100°C.

**Expansion graph:** $\Delta l$ vs $\Delta T$: straight through origin, slope $\alpha l_0$.
$F$ vs $e$ for springs distinct — don't confuse slopes.

**SHC practical (method of mixtures / electrical):**

Apparatus: copper calorimeter + lagging, thermometer (0.1°C), balance, hot water/heater,
stopwatch, stirrer.

1. Mass calorimeter $m_c$, water $m_w$; record $T_{cold}$.
2. Add known hot water ($T_{hot}$) or run heater $P = IV$ for $t$ ($Q = Pt$).
3. Stir, record max/final $T_f$ (eye normal, no parallax).
4. Table masses/temps; $c = Q/m\Delta T$ corrected for $C_{cal}$.
5. Precautions: lagging/lid (cut loss), stir (uniform $T$), max $T_f$ quickly (before loss),
   repeat + mean, zero-check balance, draught-free.

Marks: $Q = mc\Delta T$ [1], loss=gain [1], substitution [1], $c$ + units [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Scale conversion + gas trap [4 marks]

$27^\circ\mathrm{C}$ to K. Gas at $27^\circ\mathrm{C}$ heated to $54^\circ\mathrm{C}$ at constant $p$.
Volume ratio?

**Solution:** $27+273 = 300$ K [1]. $54^\circ\mathrm{C} = 327$ K [1].
$V_2/V_1 = 327/300 = 1.09$ [2]. NOT $54/27 = 2$ — °C ratio fails.

### Example 2 — Rail gap [6 marks]

Steel rail 20 m at 30°C, cools to 10°C ($\alpha = 12\times10^{-6}$). Contraction?
Gap needed per rail for 40 K swing?

**Solution:** $\Delta l = 12\times10^{-6}(20)(-20) = -4.8\times10^{-3}$ m $= 4.8$ mm shrink [4].
40 K swing: $12\times10^{-6}(20)(40) = 9.6$ mm gap [2].

### Example 3 — Bimetal + hole (theory pair) [6 marks]

(a) Brass-iron strip heated — which way bends? (b) Metal ring heated — hole bigger or smaller?

**Solution:**

- (a) Brass ($\alpha$ bigger) longer → bends toward iron [3: differential 1, direction 2].
- (b) Bigger — every linear dimension ×$(1+\alpha\Delta T)$, hole as if material [3].

### Example 4 — Sensible heat [5 marks]

Heat 2 kg water 20°C → 80°C ($c = 4200$). $Q$? Time with 1 kW heater (no loss)?

**Solution:** $Q = 2(4200)(60) = 504\,000$ J [3]. $t = Q/P = 504$ s $= 8.4$ min [2].

### Example 5 — Latent + steam burn [7 marks]

(a) Melt 0.5 kg ice at 0°C ($L_f = 3.36\times10^5$). (b) Condense 0.1 kg steam ($L_v = 2.26\times10^6$)
+ cool water 100→40°C. Total out?

**Solution:**

- (a) $Q = 0.5(3.36\times10^5) = 1.68\times10^5$ J [2].
- (b) $0.1(2.26\times10^6) = 226\,000$ [2]; $0.1(4200)(60) = 25\,200$ [2]; total $251\,200$ J [1].
- Extra $mL$ explains steam-burn severity.

### Example 6 — Mixture (WAEC style) [10 marks]

200 g water at 20°C + 100 g water at 80°C, calorimeter negligible. $T_f$?
If calorimeter $C = 40\,\mathrm{J/K}$ at 20°C included?

**Solution:**

- $0.1(4200)(80-T_f) = 0.2(4200)(T_f-20)$ [3]; divide 4200: $8-0.1T_f = 0.2T_f-4$
  → $12 = 0.3T_f \Rightarrow T_f = 40^\circ\mathrm{C}$ [3].
- With $C$: RHS $+ 40(T_f-20)$ [2]; solve $0.1(4200)(80-T_f) = [0.2(4200)+40](T_f-20)$
  → $33\,600-420T_f = 880T_f-17\,600 \Rightarrow 1300T_f = 51\,200 \Rightarrow T_f \approx 39.4^\circ\mathrm{C}$ [2].

## 7. Diagrams (3)

```diagram
{"title": "Fixed points + Kelvin shift", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [100, 300], "x_end": [900, 300], "y_end": [100, 100], "label": "property X vs T"}, {"type": "box", "x": 200, "y": 180, "w": 120, "h": 60, "label": "ice X0 0C 273K"}, {"type": "box", "x": 600, "y": 180, "w": 120, "h": 60, "label": "steam X100 100C 373K"}, {"type": "arrow", "from": [320, 210], "to": [600, 210], "label": "divide x100"}]}
```

*Caption: Two anchors, linear interpolation. Kelvin = Celsius + 273 (same step,
different zero). Gas ratios/intervals in K; steps either scale.*
**Label this for marks:** $X_0$, $X_{100}$, 1 atm note, +273 arrow.

```diagram
{"title": "Expansion gaps + bimetal", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 100, "y": 200, "w": 300, "h": 40, "label": "rail + gap dl"}, {"type": "box", "x": 450, "y": 200, "w": 300, "h": 40, "label": "bridge roller"}, {"type": "arrow", "from": [150, 300], "to": [650, 300], "label": "brass long / iron short -> bends to iron"}]}
```

*Caption: Gaps/rollers swallow $\alpha l\Delta T$. Bimetal always flees the high-α side
when hot — thermostat contact logic follows.*
**Label this for marks:** gap bracket, roller, brass vs iron sides.

```diagram
{"title": "Heating curve plateaus", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [100, 320], "x_end": [900, 320], "y_end": [100, 80], "label": "t vs T: slopes=mc, flats=mL"}, {"type": "arrow", "from": [100, 320], "to": [900, 100], "label": "solid warm, melt flat, water warm, boil flat"}]}
```

*Caption: Slopes = sensible ($mc$); flats = latent ($mL$, $T$ constant).
Steeper = smaller $mc$. Plateau length measures $L$.*
**Label this for marks:** melt/boil $T$, $Q = mc\Delta T$ vs $mL$ tags.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define linear expansivity [2]. A brass rod 2 m at 20°C
heated to 120°C ($\alpha = 19\times10^{-6}$). Find $\Delta l$ [4]. Two applications of
expansion [2]. One disadvantage + prevention [2].*

Model: $\Delta l/l\Delta T$ + /K [2]. $\Delta l = 19\times10^{-6}(2)(100) = 3.8\times10^{-3}$ m
$= 3.8$ mm [4]. Apps: bimetal thermostat, shrink-fit, hot rivets — any two [2].
Disadvantage: buckling/sag/burst + gaps/rollers/sag allowance/loops [2].

**JAMB speed MCQ.** *Heat to melt ice at 0°C without $T$ change is?
A. sensible B. latent fusion C. specific heat D. expansivity.*

Log: $T$ flat + state change → latent. Melt → fusion. **B in 10 s.**

## 9. Practice (18)

**MCQ (10):**

1. $25^\circ\mathrm{C}$ in K? A. 25 B. 273 C. 298 D. 300 K
2. Thermometer fixed points at? A. vacuum B. 1 atm C. any $p$ D. 0 Pa
3. α unit? A. m B. /K C. J D. K
4. $\Delta A$ vs α? A. α B. 2α C. 3α D. α²
5. Bimetal brass-iron heated bends to? A. brass B. iron C. straight D. melts
6. Heat 1 kg water 10 K ($c=4200$)? A. 420 B. 4200 C. 42 kJ D. 420 kJ
7. Melt 1 kg ice ($L=336$ kJ/kg)? A. 336 kJ B. 3.36 kJ C. 33.6 kJ D. 0
8. Water 0–4°C heated? A. expands B. contracts C. same D. boils
9. Hole in plate heated? A. shrinks B. expands C. same D. closes
10. Mixture final $T$? A. hottest B. coldest C. between D. 0°C

**WAEC (5):**

11. Define upper/lower fixed points [2]. Mercury 10 cm at ice, 30 cm at steam. Length 22 cm — $T$? [4]. Total [6].
12. Steel bridge 60 m, ΔT 50 K ($\alpha=12\times10^{-6}$). $\Delta l$? [4]. Two allowances? [2]. Total [6].
13. Distinguish sensible vs latent with formulas [4]. 3 kg water heated 25→75°C. $Q$? [3]. Total [7].
14. 0.2 kg steam 100°C condenses + cools to 30°C. Heat out? ($L=2.26$M, $c=4200$) [7]. Why worse than water burn? [2]. Total [9].
15. Describe mixture SHC practical, table + two precautions [8].

**Fill blank (3):**

16. $T_K = T_C + $ ______.
17. Volume expansivity of a solid $\gamma = $ ______.
18. Heat for state change $Q = $ ______.

## 10. Answer Key With Steps

1. **C** — $25+273$.
2. **B**.
3. **B**.
4. **B**; volume 3α.
5. **B** — flees brass.
6. **C** — $1(4200)(10) = 42\,000$.
7. **A**.
8. **B** — anomalous contracts to 4°C.
9. **B**.
10. **C**.
11. Ice/steam at 1 atm [2]; $(22-10)/(30-10)\times100 = 60^\circ\mathrm{C}$ [4].
12. $36$ mm [4: formula 1, subst 2, value+unit 1]; gaps/rollers/loops any two [2].
13. $mc\Delta T$ ($T$ changes) vs $mL$ ($T$ flat) [4]; $3(4200)(50) = 630\,kJ$ [3].
14. $452\,000 + 58\,800 = 510\,800$ J [7: condense 3, cool 3, sum 1]; extra $mL$ [2].
15. Masses + temps + loss=gain [5]; lag/stir/quick $T_f$ any two [2]; units [1].
16. 273 (273.15).
17. $3\alpha$.
18. $mL$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| °C in gas ratio | Scale blindness | +273 first; box K step |
| α as length | Unit blur | /K; multiply $l\Delta T$ |
| Area ×3α | Power confusion | Area 2α, volume 3α; holes count |
| Bimetal wrong side | Memory flip | Flees high-α when hot |
| $Q = mc\Delta T$ for melting | Formula grab | Flat $T$ → $mL$; slope → $mc$ |
| Final outside hot–cold | Sign error | Hot−final = final−cold; sanity bracket |
| Calorimeter ignored | Small-mass myth | Add $C_{cal}\Delta T$ when given |
| Water 0–4 like others | Anomaly forget | Contracts to 4°C; max density there |
| Thermometer any $p$ | Fixed-point drift | State 1 atm; $p$ shifts boiling |
| Steam = water burn | Latent miss | Steam dumps $mL$ extra |

## 12. Formula Sheet

- $T_K = T_C+273$; $F = 1.8C+32$; calibration $(X-X_0)/(X_{100}-X_0)\times100$.
- $\Delta l = \alpha l_0\Delta T$; $\Delta A = 2\alpha A_0\Delta T$;
  $\Delta V = 3\alpha V_0\Delta T$; $\alpha$ steel 12, brass 19, Al 23 ×10⁻⁶/K.
- $Q = mc\Delta T$; $Q = mL$; mixture loss = gain + calorimeter.
- Water: $c = 4200$, $L_f = 3.36\times10^5$, $L_v = 2.26\times10^6$.

## 13. Checklist + Next

- ☐ K conversion + fixed-point calibration
- ☐ α trio + hole + bimetal direction
- ☐ Sensible vs latent sorted + plateau read
- ☐ Mixture equation with signs
- ☐ SHC practical + precautions

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. $40^\circ\mathrm{C}$ in K? → $313$ K.
2. Steel 2 m, ΔT 50 K ($\alpha = 12\times10^{-6}$). Δl? → $1.2$ mm.
3. Area expansivity vs α? → $2\alpha$; volume $3\alpha$.
4. Bimetal brass-iron heated bends to? → Iron (flees high-α brass).
5. Heat 0.5 kg water 30 K ($c = 4200$)? → $63\,000$ J.
6. Melt 0.25 kg ice ($L = 3.36\times10^5$)? → $84\,000$ J.
7. Water 0–4°C heated: expands or contracts? → Contracts (anomaly).
8. Hole in plate heated: bigger or smaller? → Bigger.
9. Mixture 100 g 90°C + 100 g 30°C (no calorimeter)? → $60^\circ\mathrm{C}$.
10. Steam burn worse than boiling water because? → Extra $mL_v$ condensing.

## Appendix B — WAEC Wording Bank

- "Linear expansivity $\alpha = \Delta l/l_0\Delta T$ per kelvin; area $2\alpha$,
  volume $3\alpha$ for solids; cavities expand as if filled with the material."
- "Sensible heat $Q = mc\Delta T$ changes temperature; latent heat $Q = mL$ changes
  state at constant temperature (fusion 0°C, vaporisation 100°C)."
- "In calorimetry, heat lost by the hot body equals heat gained by the cold body plus
  calorimeter, $m_1c_1(T_1-T_f) = m_2c_2(T_f-T_2) + C_{cal}(T_f-T_2)$."
- Practical closer: "I lagged the calorimeter, stirred to ensure uniform temperature,
  recorded the maximum final temperature quickly, and repeated readings to obtain
  the mean before computing $c = Q/m\Delta T$."

**Next:** → phy-09-gas-laws-vapours (hot air obeys $PV = nRT$).
