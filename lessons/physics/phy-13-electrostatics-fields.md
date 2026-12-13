---
topic_id: phy-13-electrostatics-fields
title: Electrostatics and Electric Fields
formulas:
  - "F = kQq/r^2"
  - "E = F/q = kQ/r^2"
  - "V = W/q = kQ/r"
  - "C = Q/V,\\ E_{cap} = \\tfrac{1}{2}QV"
  - "series: 1/C = \\Sigma 1/C_i,\\ parallel: C = \\Sigma C_i"
prerequisites:
  - phy-02-scalars-vectors (field as vectors)
  - phy-06-work-energy-power (W = qV energy)
outcomes:
  - Compute Coulomb force/field with vector direction
  - Map field lines and equipotentials for charges/plates
  - Solve capacitor series/parallel and E = V/d uniform fields
---

# phy-13 — Electrostatics and Electric Fields

## 1. Hook — Harmattan Shock, Okada Dust, NEPA Capacitor Bank

Harmattan morning: touch a danfo door — *snap*, tiny lightning. Same physics as
thunderclouds, scaled down. Dust clings to your okada visor — charged attraction.
NEPA substations hum with capacitor banks correcting power factor — stored $Q$ smoothing
the grid. Charges push without touching ($F = kQq/r^2$), fields map the push ($E = F/q$),
capacitors bottle it ($C = Q/V$).

WAEC: gold-leaf electroscope tests, field-line patterns, $E = V/d$ plates,
capacitor combos + energy. JAMB: Coulomb arithmetic ($k = 9\times10^9$),
like-repel/unlike-attract, series vs parallel $C$ flip.

**After this lesson:** Coulomb magnitude + direction, $E$/$V$ at a point,
line patterns drawn, $C$ combos + $\tfrac{1}{2}QV$ energy, electroscope verdicts.

## 2. Nigerian Real World

- **Harmattan shock.** Dry air insulates; wrapper-rubbed charge builds to kV; finger
  discharge snaps (mini-TIR of air breakdown ~3 MV/m). Wet season leaks charge away.
- **Okada dust visor.** Triboelectric dust charged; visor opposite → cling.
  Anti-static spray/damp cloth neutralises.
- **NEPA capacitors.** Banks supply leading VARs, cancelling motor lag; fewer losses,
  lower bills. Failed cap = bulged can + low PF fine.
- **Thunderstorm (rainy season).** Cloud–ground $V$ ~100 MV; leader + return stroke;
  lightning rod provides preferred $E$-concentrated path (sharp point).
- **Photocopy/printing shop.** Drum charged, light discharges image areas, toner attracted
  to charged zones — electrostatics printing your handout.
- **Fuel tanker chain.** Dragging chain bleeds static (sparks + vapour = fire).
  Aircraft refuel bonded for same reason.
- **Borehole PVC pipe.** Rubbed pipe picks paper bits — induction + polarization of
  neutral bits (near side opposite charge).

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Charge | coulomb | Q/q | Electric amount | $Q = It$; $e = 1.6\times10^{-19}$ C; conserved, quantised |
| Coulomb force | N | F | Push/pull of charges | $kQq/r^2$ along line; like repel |
| Field strength | N/C (V/m) | E | Push per coulomb | $F/q = kQ/r^2$; vector away from + |
| Potential | volt | V | Energy per coulomb | $W/q = kQ/r$; scalar; + high to − low |
| Equipotential | — | — | Same-voltage contour | ⊥ field lines; no work moving along |
| Flux/lines | — | — | Field map | + to −, never cross, dense = strong |
| Induction | — | — | Influence at distance | Redistribution without contact (electroscope) |
| Electroscope | — | — | Charge detector | Gold-leaf diverges with charge; test sign by approach |
| Capacitance | farad | C | Bottle size | $Q/V$; plate $ \varepsilon A/d$ |
| Dielectric | — | κ/εᵣ | Insulator boost | ×$C$, lowers $E$; paper/ceramic/mica |
| Series/parallel | F | — | Chain vs stack | Series $1/C$ adds ($Q$ same); parallel $C$ adds ($V$ same) |
| Energy stored | J | $E_c$ | Bottled work | $\tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = Q^2/2C$ |
| Lightning rod | — | — | Safe path | Sharp point concentrates $E$, ionises, guides stroke |

$k = 1/4\pi\varepsilon_0 = 9\times10^9\,\mathrm{N\cdot m^2/C^2}$; $\varepsilon_0 = 8.85\times10^{-12}$.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Coulomb $F = kQq/r^2$

Point charges $Q$, $q$ distance $r$:

$$ F = \frac{1}{4\pi\varepsilon_0}\frac{Qq}{r^2} = k\frac{Qq}{r^2} $$

Units $\mathrm{(N\cdot m^2/C^2)(C^2/m^2)} = \mathrm{N}$ ✓. Vector along line centres:
like signs repel, unlike attract. Inverse-square (like gravity/light) — double $r$ → ¼ $F$.
Net on third charge = vector sum (resolve per phy-02). Conductors share charge on contact
(identical spheres: $Q_{each} = (Q_1+Q_2)/2$).

### 4.2 Field $E = F/q = kQ/r^2$ (vector)

Force per unit +test charge:

$$ E = \frac{kQ}{r^2}\ \text{away from }+Q,\ \text{toward }-Q $$

Units $\mathrm{N/C} = \mathrm{V/m}$ ✓. Superpose vectorially. Uniform between plates:

$$ E = \frac{V}{d}\ \text{(+ to −, parallel lines)} $$

Millikan/electron deflection uses this ($F = qE = qV/d$). Field-line rules: start + end −,
never cross, density ∝ strength, ⊥ conductor surface, ⊥ equipotentials.

### 4.3 Potential $V = kQ/r$, energy $W = qV$

Work per charge from ∞:

$$ V = \frac{kQ}{r},\qquad W = qV $$

Scalar (sign carries): +$Q$ makes +$V$ hill; electron ($-e$) gains $eV$ falling down $V$.
$eV = 1.6\times10^{-19}$ J. Equipotentials: spheres around point charge, planes between plates.
Moving along one: $W = 0$ (⊥ $F$). Capacitor plates 12 V apart: electron crosses → 12 eV.

### 4.4 Capacitor $C = Q/V$, plate $C = \varepsilon A/d$

$$ C = \frac{Q}{V},\qquad C_{plate} = \frac{\varepsilon_0\kappa A}{d} $$

Units $\mathrm{C/V} = \mathrm{F}$ ✓. Big $A$, small $d$, high-κ → big $C$.
Series (chain, same $Q$; voltages add):

$$ \frac{1}{C} = \sum\frac{1}{C_i},\qquad V_i = Q/C_i $$

Smallest dominates. Parallel (stack, same $V$; charges add):

$$ C = \sum C_i $$

Energy (area under $V$-$Q$ line, like spring):

$$ E_c = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = \frac{Q^2}{2C} $$

Units ✓. Series divides voltage (safe ratings); parallel sums capacity (smoothing).

### 4.5 Electroscope logic (WAEC practical favourite)

Charged rod near cap: induction separates (near opposite, far like); leaves diverge.
Touch cap (earth or finger): far charge escapes; remove finger then rod → net trapped
(opposite to rod). Approach test charge: further divergence = same sign, collapse = opposite.
Insulator vs conductor: charging by friction (insulators hold) vs conduction/sharing.

### 4.6 Hazards/uses paragraph

Hazards: shocks, sparks + fuel vapour, lightning, dust explosions.
Guards: earthing/bonding, rods, humidify, anti-static, chains.
Uses: precipitators (chimney dust), photocopy, spray painting (charged mist wraps),
inkjet, powder coating.

## 5. Graph Reading + Practical Setup

**Field maps to draw:** single + (radial out), single − (radial in), dipole (+→− loops),
like pair (null midline repulsion), uniform plates (parallel +→−, edge fringe).
Equipotentials cross at 90°. WAEC awards line direction + non-crossing + density marks.

**Capacitor practical (charge/discharge or $C$ vs $d$):**

Apparatus: plates/capacitor, voltmeter, ammeter/stopwatch, supply, ruler.

1. Charge to $V_0$, discharge through $R$, log $V$-$t$; $RC$ from half-life feel.
2. Or vary $d$, measure $C$ (meter); plot $C$ vs $1/d$ straight, slope $\varepsilon A$.
3. Table $d/\mathrm{mm}$, $C/\mathrm{µF}$; SI convert (µ = 10⁻⁶).
4. Precautions: discharge before handling, correct polarity (electrolytic), no leakage touch,
   eye normal, repeat + mean, dry dielectric.

Marks: $C = Q/V$ [1], combo formula [1], energy [1], lines + equipotentials [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy Coulomb [4 marks]

2 µC and 3 µC, 0.3 m apart in air. $F$? Attract/repel?

**Solution:** $F = 9\times10^9(2\times10^{-6})(3\times10^{-6})/0.09 = 9\times10^9(6\times10^{-12})/0.09$
$= 0.054/0.09 = 0.6$ N [3]; like signs repel [1].

### Example 2 — Field + potential at point [6 marks]

$Q = 4$ nC. $E$ and $V$ at 0.2 m. Force on 2 nC there?

**Solution:** $E = 9\times10^9(4\times10^{-9})/0.04 = 900$ N/C away [2].
$V = 9\times10^9(4\times10^{-9})/0.2 = 180$ V [2]. $F = (2\times10^{-9})(900) = 1.8\times10^{-6}$ N [2].

### Example 3 — Uniform plates + electron energy [7 marks]

Plates 5 mm apart, 100 V. $E$? Force on electron? eV gained crossing?

**Solution:** $E = 100/0.005 = 20\,000$ V/m [2]. $F = eE = 1.6\times10^{-19}(2\times10^4) = 3.2\times10^{-15}$ N [3].
Energy $= 100$ eV $= 1.6\times10^{-17}$ J [2].

### Example 4 — Capacitor combos [7 marks]

2 µF + 3 µF. (a) Series $C$? (b) Parallel $C$? At 12 V each, stored?

**Solution:** (a) $1/C = 1/2+1/3 = 5/6 \Rightarrow 1.2$ µF [3].
(b) $5.0$ µF [1]. Energies: series $\tfrac{1}{2}(1.2)(144) = 86.4$ µJ [1.5];
parallel $\tfrac{1}{2}(5)(144) = 360$ µJ [1.5].

### Example 5 — Sharing + electroscope [7 marks]

Identical spheres A +6 µC, B −2 µC touch then separate. Each? Leaves of + electroscope when − rod approaches?

**Solution:** Total $+4$ → each $+2$ µC [3]. − approach neutralises part → leaves collapse/fall [2];
if − touches, may recharge − and re-diverge [2: test logic].

### Example 6 — Dipole midpoint (vector add) [9 marks]

+5 nC at x=0, −5 nC at x=0.1 m. $E$ at midpoint (0.05 m)? $V$ there?

**Solution:** Each $|E| = 9e9(5e-9)/0.0025 = 18\,000$ N/C [3]; both point toward − (same direction) → total $36\,000$ N/C [3].
$V = k(+q/r) + k(-q/r) = 0$ [3: scalar cancel 2, zero 1]. Field adds, potential cancels — vector vs scalar moral.

## 7. Diagrams (3)

```diagram
{"title": "Coulomb pair + dipole field", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "arrow", "from": [250, 225], "to": [120, 225], "label": "F repel like"}, {"type": "arrow", "from": [350, 225], "to": [480, 225], "label": "F repel like"}, {"type": "box", "x": 600, "y": 150, "w": 250, "h": 150, "label": "dipole + -> - loops, null none mid"}]}
```

*Caption: Forces along centres, inverse-square. Dipole lines + to −; like-pair null
midpoint (field zero, $V$ not). Never cross lines.*
**Label this for marks:** $r$ bracket, $F$ pair arrows, line directions, null point.

```diagram
{"title": "Plates uniform + equipotentials", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 200, "y": 120, "w": 20, "h": 200, "label": "+ plate"}, {"type": "box", "x": 400, "y": 120, "w": 20, "h": 200, "label": "- plate"}, {"type": "arrow", "from": [220, 220], "to": [400, 220], "label": "E=V/d parallel"}, {"type": "box", "x": 650, "y": 150, "w": 200, "h": 150, "label": "dashed V planes perp E"}]}
```

*Caption: Uniform $E = V/d$ (+ to −); dashed equipotentials ⊥ lines; edge fringe.
Electron deflects toward + (parabola).*
**Label this for marks:** $V$/$d$ tags, $E$ arrows, equipotential dashes.

```diagram
{"title": "Capacitors series vs parallel", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 120, "y": 180, "w": 250, "h": 80, "label": "series chain: 1/C adds, Q same"}, {"type": "box", "x": 550, "y": 180, "w": 250, "h": 80, "label": "parallel stack: C adds, V same"}]}
```

*Caption: Series smallest wins (voltage divides); parallel sums (charge adds).
Energy $\tfrac{1}{2}QV$ triangle under $V$-$Q$ line.*
**Label this for marks:** $Q$/$V$ sameness tags, formulas, polarity.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define field + potential [4]. Sketch dipole lines [3].
Two 2 µF in series vs parallel at 10 V: which stores more? Show [3].*

Model: $E = F/q$ vector N/C [2]; $V = W/q$ scalar volt [2]. Sketch +→−, non-cross [3].
Series 1 µF → $50$ µJ; parallel 4 µF → $200$ µJ; parallel more [3].

**JAMB speed MCQ.** *Force between 1 C charges 1 m apart ($\approx$)?
A. 9×10⁹ N B. 9×10⁻⁹ C. 1 N D. 9×10³ N.*

Log: $k(1)(1)/1 = 9\times10^9$. **A in 10 s.** Huge — coulombs are enormous units; µC reality.

## 9. Practice (18)

**MCQ (10):**

1. $k$ = ? A. 8.85e-12 B. 9e9 N·m²/C² C. 1.6e-19 D. 6.02e23
2. Like charges? A. attract B. repel C. ignore D. discharge
3. $E$ unit? A. V B. N/C C. C D. F
4. $Q = 2$ nC at 0.1 m: $E$? A. 180 B. 1800 C. 18 D. 18000 N/C
5. Plates 10 V, 2 mm: $E$? A. 5 B. 20 C. 5000 D. 0.02 V/m
6. 2 µF + 2 µF series? A. 4 B. 1 C. 2 D. 0.5 µF
7. Same parallel? A. 1 B. 4 C. 2 D. 0.5 µF
8. Stored 2 µF at 10 V? A. 100 µJ B. 10 µJ C. 200 µJ D. 20 µJ
9. Electroscope + with − approach: leaves? A. rise B. fall C. same D. spark
10. Field lines: A. cross B. + to −, no cross C. − to + D. circles only

**WAEC (5):**

11. State Coulomb's law [3]. 3 µC + 2 µC at 0.2 m. Find $F$ [4]. Vector note? [1]. Total [8].
12. Define $E$, $V$ with units [4]. $Q = 5$ nC: $E$, $V$ at 0.5 m [4]. Total [8].
13. Derive $E = V/d$ use for electron between 200 V plates 4 mm [5]. Energy in eV? [2]. Total [7].
14. 3 µF + 6 µF series then parallel at 12 V. Find each $C$ + stored [6]. Which bigger? [2]. Total [8].
15. Describe electroscope charge-sign test + two precautions [8].

**Fill blank (3):**

16. $F = kQq/$ ______.
17. Series: $1/C = $ ______; parallel: $C = $ ______.
18. Energy $= \tfrac{1}{2}$ ______.

## 10. Answer Key With Steps

1. **B**.
2. **B**.
3. **B** (= V/m).
4. **B** — $9e9(2e-9)/0.01 = 1800$.
5. **C** — $10/0.002$.
6. **B** — half.
7. **B** — sum.
8. **A** — $\tfrac{1}{2}(2)(100) = 100$.
9. **B** — neutralise → collapse.
10. **B**.
11. $kQq/r^2$ + like/unlike [3]; $9e9(6e-12)/0.04 = 1.35$ N [4: conv 1, subst 1, value 1, unit 1]; along line [1].
12. Defs + units [4]; $E = 180$, $V = 90$ (SI: $9e9(5e-9)/0.25 = 180$; $/0.5 = 90$) [4].
13. $F = qV/d \Rightarrow E = V/d$ [3]; $E = 50\,000$, $F = 8\times10^{-15}$ N [2]; $200$ eV [2].
14. Series $2$ µF → $144$ µJ [3]; parallel $9$ µF → $648$ µJ [3]; parallel bigger [2].
15. Induction/diverge/collapse/recharge logic [5]; discharge hands, dry air, clean cap [any two, 2]; sign verdict [1].
16. $r^2$.
17. $\Sigma1/C_i$; $\Sigma C_i$.
18. $QV$ ($CV^2$, $Q^2/C$).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| $F \propto 1/r$ | Square drop | Double $r$ → ¼; write $r^2$ |
| $E$ scalar add | Vector miss | Direction +/−; midpoint dipole doubles |
| $V$ vector add | Scalar flip | Signs cancel; dipole mid $V = 0$, $E\neq0$ |
| Series/parallel $C$ swap | Resistor habit | Opposite: series $1/C$, parallel sum |
| $V$ from surface | Normal error | $i$/$r$ and $V$ referenced correctly; $E = V/d$ plates only uniform |
| µC as C | Prefix crash | ×10⁻⁶; nC ×10⁻⁹ always convert |
| Leaves = magnitude only | Sign blindness | Approach test: rise = same, fall = opposite |
| $eV$ as voltage | Unit mix | Energy: ×$1.6\times10^{-19}$ J |
| TIR in electrostatics | Chapter bleed | TIR is optics; here field lines never cross |
| Earth = discharge always | Induction miss | Earth + induction = net charging method |

## 12. Formula Sheet

- $F = kQq/r^2$; $E = kQ/r^2$ (vector); $V = kQ/r$ (scalar); $W = qV$.
- Plates $E = V/d$; electron $e = 1.6\times10^{-19}$ C; $1$ eV $= 1.6\times10^{-19}$ J.
- $C = Q/V = \varepsilon A/d$; series $1/C$; parallel sum; $E_c = \tfrac{1}{2}QV$.
- Sharing identical: mean; $k = 9\times10^9$.

## 13. Checklist + Next

- ☐ Coulomb + direction + µ/n conversion
- ☐ $E$/$V$ point calc + line patterns
- ☐ $E = V/d$ + $eV$ fluency
- ☐ $C$ combos + energy trio
- ☐ Electroscope verdicts

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. $k$ electrostatic constant? → $9\times10^9\,\mathrm{N\cdot m^2/C^2}$.
2. 1 µC charges 1 m apart. $F$? → $9\times10^{-3}$ N (µ² = 10⁻¹² × 9e9).
3. $Q = 3$ nC at 0.3 m: $E$? → $9e9(3e{-9})/0.09 = 300$ N/C away.
4. Same point $V$? → $9e9(3e{-9})/0.3 = 90$ V.
5. Plates 50 V, 2 mm: $E$? → $25\,000$ V/m.
6. 2 µF series 2 µF? → $1$ µF; parallel? → $4$ µF.
7. 3 µF at 10 V stored? → $\tfrac{1}{2}(3)(100) = 150$ µJ.
8. + electroscope, − approach: leaves? → Fall (neutralise), may re-diverge on contact.
9. Field lines: cross? → Never; + to −, dense = strong.
10. Sharing +8 µC and −4 µC identical? → $+2$ µC each (total/2).

## Appendix B — WAEC Wording Bank

- "Coulomb's law $F = kQq/r^2$ acts along the line of centres, repulsive for like charges
  and attractive for unlike, with $k = 9\times10^9\,\mathrm{N\cdot m^2/C^2}$."
- "Field strength $E = F/q = kQ/r^2$ is a vector from positive charge while potential
  $V = kQ/r$ is a scalar; between plates $E = V/d$ uniform from positive to negative."
- "Capacitance $C = Q/V$ combines as $1/C = \Sigma1/C_i$ in series (charge same) and
  $C = \Sigma C_i$ in parallel (voltage same), storing $E_c = \tfrac{1}{2}QV$."
- Practical closer: "I discharged the electroscope, kept the air dry to prevent leakage,
  brought the test charge near without touching, observed further divergence (same sign)
  or collapse (opposite), and repeated to confirm the sign verdict."

## Appendix C — 5-Minute Recall (Say Aloud, No Notes)

1. Coulomb $F$ scales as $1/$______.
2. $E$ is a ______; $V$ is a ______.
3. Plates $E = V/$______ from + to ______.
4. Series $C$: ______ add reciprocally; parallel $C$: ______ add.
5. Stored energy three ways: $\tfrac{1}{2}QV = $ ______ $=$ ______.

*Answers: $r^2$; vector, scalar; $d$, −; $1/C_i$, $C_i$; $\tfrac{1}{2}CV^2$, $Q^2/2C$.*

**Next:** → phy-14-current-circuits (charges on the move: $V = IR$).
