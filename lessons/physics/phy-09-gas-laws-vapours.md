---
topic_id: phy-09-gas-laws-vapours
title: Gas Laws, Kinetic Theory and Vapours
formulas:
  - "P_1V_1/T_1 = P_2V_2/T_2"
  - "PV = nRT"
  - "P = \\tfrac{1}{3}\\rho \\overline{c^2}"
  - "U = \\tfrac{3}{2}nRT"
  - "RH = e/e_s \\times 100\\%"
prerequisites:
  - phy-08-temperature-expansion (Kelvin, heat)
  - phy-07-pressure-fluids (pressure, density)
outcomes:
  - Apply Boyle/Charles/Pressure law and combined gas equation in K
  - Use PV = nRT with correct R and units
  - Distinguish gas vs vapour, humidity, dew point for theory
---

# phy-09 — Gas Laws, Kinetic Theory and Vapours

## 1. Hook — Danfo Tyre at Noon, Harmattan Breath, Pressure Cooker

Morning tyre 200 kPa cold; noon sun heats it toward 220 kPa — same air, hotter,
harder. Harmattan breath fogs outside (vapour → droplets) but not inside a warm room.
Pressure cooker whistles at high $T$ — boiling point rises with pressure, food cooks faster.
One combined law ($P_1V_1/T_1 = P_2V_2/T_2$, $T$ in kelvin) plus molecular bangs explains all.

WAEC: Boyle/Charles graphs, Kelvin trap, kinetic assumptions, humidity/dew definitions.
JAMB: combined-law arithmetic, $PV = nRT$ moles, rms-speed $T$ dependence.

**After this lesson:** pick Boyle/Charles/pressure/combined by held-constant variable,
convert to K first, run $nRT$, and write kinetic-theory + vapour paragraphs for full marks.

## 2. Nigerian Real World

- **Danfo tyre noon.** $P \propto T$ (constant $V$): 300 K → 330 K lifts 200 → 220 kPa.
  Overload + heat = blowout; inflate cold to spec.
- **Borehole pump bubble.** Air pocket compressed ($P_1V_1 = P_2V_2$) then expands —
  sputtering tap. Bleed air.
- **NEPA syringe (hospital).** Pull plunger ($V$ up, $P$ down) draws drug; push injects.
  Boyle in your hand.
- **Harmattan fog/dew.** Dawn grass wet (cooled to dew point, vapour condenses);
  noon dry (warm air holds more). Relative humidity high dawn, low noon.
- **Pressure cooker (mama's kitchen).** Sealed lid raises $P$ → boiling $>100^\circ\mathrm{C}$ →
  faster soft beans. High-altitude Jos: lower $P$ → boils $<100^\circ\mathrm{C}$ → slower.
- **Okada exhaust.** Hot gas expands doing work (power stroke); Charles + work link.
- **Rainy-season mould.** Humid air (RH ~90%) won't take sweat → sticky; harmattan RH ~20%
  dries washing fast. Evaporation needs unsaturated air + wind + heat.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Pressure | Pa | P | Bangs per area | Gas $P$ from molecular hits |
| Volume | m³ | V | Room to roam | Container size |
| Absolute temp | K | T | Molecular speed level | $T_K = T_C+273$; ratios only in K |
| Mole | mol | n | $6.02\times10^{23}$ pack | $m/M$; $PV = nRT$ count |
| Gas constant | J/mol·K | R | Per-mole stiffness | 8.31; $R = N_Ak$ |
| Boltzmann $k$ | J/K | k | Per-molecule stiffness | $1.38\times10^{-23}$; $PV = NkT$ |
| Boyle | — | — | Squeeze halves room | $P_1V_1 = P_2V_2$ ($T$ const) |
| Charles | — | — | Heat grows room | $V_1/T_1 = V_2/T_2$ ($P$ const) |
| Pressure law | — | — | Heat hardens (sealed) | $P_1/T_1 = P_2/T_2$ ($V$ const) |
| Combined | — | — | All-in-one | $P_1V_1/T_1 = P_2V_2/T_2$ |
| Dalton | Pa | — | Each gas pushes alone | $P_{tot} = \Sigma p_i$ |
| rms speed | m/s | $c_{rms}$ | Typical molecular speed | $\sqrt{3RT/M} = \sqrt{3P/\rho}$ |
| Internal energy | J | U | Hidden molecular savings | $\tfrac{3}{2}nRT$ (ideal monoatomic) |
| Vapour | — | — | Gas near liquid (wet) | Below critical $T$; can liquefy by $P$ |
| Saturated/unsat | — | — | Full vs thirsty air | SVP max at $T$; unsaturated takes more |
| Dew point | °C/K | — | Fog-start temperature | Cool to saturation; hygrometer/regnault |
| Relative humidity | % | RH | Fullness % | $e/e_s\times100\%$ at same $T$ |
| Evaporation/boiling | — | — | Surface escape vs bulk bubbles | Evap any $T$; boil at SVP = external $P$ |

Gas = superheated vapour (can't liquefy by pressure alone); vapour = condensable.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Boyle $P_1V_1 = P_2V_2$ ($T$ const)

Halve $V$ → double hit rate → double $P$. $PV = k$; $p$-$V$ hyperbola,
$P$ vs $1/V$ straight through origin. Units $\mathrm{Pa\cdot m^3} = \mathrm{J}$ ✓
(energy-like $nRT$). Syringe, pump, breathing, bubbles rising ($P$ falls, $V$ grows).

### 4.2 Charles $V_1/T_1 = V_2/T_2$ ($P$ const)

Heat → faster molecules → need more room to keep $P$. $V/T = k$; $V$-$T$ straight,
intercept −273°C (absolute zero extrapolation!). Hot-air balloon, exhaust, tyre-volume creep.
$T$ MUST be kelvin — doubling 20°C→40°C is $293\to313$ (×1.07), NOT ×2.

### 4.3 Pressure law $P_1/T_1 = P_2/T_2$ ($V$ const)

Sealed tin/tyre: heat → harder hits, same $V$ → $P$ up. $P$-$T$ straight to −273°C.
Pressure cooker, aerosol "do not incinerate", bulb filament fill.

### 4.4 Combined + ideal $PV = nRT$

Merge: $PV/T = \text{const} = nR$:

$$ \frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2},\qquad PV = nRT $$

$R = 8.31\,\mathrm{J/mol\cdot K}$; $n = m/M$ ($M$ kg/mol). Units:
$\mathrm{Pa\cdot m^3} = \mathrm{J} = \mathrm{mol\cdot(J/molK)\cdot K}$ ✓.
STP: $0^\circ\mathrm{C}$ (273 K), $1.013\times10^5$ Pa → $V_m = 22.4$ L.
Moles shortcut drills: $M_{air} \approx 29$ g/mol, $M_{H_2O} = 18$, $M_{O_2} = 32$.

### 4.5 Kinetic $P = \tfrac{1}{3}\rho\overline{c^2}$ + rms

One molecule bounces $x$-walls: $\Delta p = 2mc_x$, hits $2l/c_x$ apart →
$F = mc_x^2/l$. $N$ molecules average $\overline{c_x^2} = \overline{c^2}/3$ (isotropic):

$$ P = \frac{Nm\overline{c^2}}{3V} = \tfrac{1}{3}\rho\overline{c^2} $$

Units $\mathrm{(kg/m^3)(m^2/s^2)} = \mathrm{N/m^2}$ ✓. Equate $PV = NkT$:

$$ \tfrac{1}{2}m\overline{c^2} = \tfrac{3}{2}kT \;\Rightarrow\;
c_{rms} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3P}{\rho}} $$

$T$ kelvin! Double $T$ → ×$\sqrt{2}$ speed. Hot gas faster, lighter gas faster
($H_2$ vs $O_2$ at same $T$: 4× speed since $M$ 1/16 — Graham's diffusion).

Assumptions (WAEC list): huge $N$, negligible molecular volume, no intermolecular forces
except collisions, elastic collisions, random motion, negligible collision time,
Newtonian mechanics obeyed.

### 4.6 Internal energy $U = \tfrac{3}{2}nRT$

Monoatomic ideal: 3 translational $\tfrac{1}{2}kT$ each → $U = \tfrac{3}{2}NkT = \tfrac{3}{2}nRT$.
Depends only on $T$ (not $P$/$V$) — heating at constant $V$ all goes to $U$;
at constant $P$ part does work ($W = P\Delta V$).

### 4.7 Vapours, SVP, humidity, dew, boiling vs evaporation

Vapour in closed space saturates at SVP($T$) (rises steeply with $T$).
Saturated: dynamic equilibrium (evap = condense); unsaturated: net evap.
RH $= e/e_s(T)\times100\%$. Dew point: cool until $e = e_s(T_{dew})$ → mist on cold bottle,
dawn grass. Hygrometer/Regnault measures it.

Boiling: SVP = external $P$ → bubbles anywhere (not just surface); $T$ fixed till all gone ($mL$).
Pressure cooker raises $P$ → higher boil; altitude lowers → lower boil.
Evaporation: surface, any $T$, faster with heat/wind/area/low humidity; causes cooling
(sweat, water-pot fridge — fastest molecules leave).

## 5. Graph Reading + Practical Setup

**Gas graphs (identify held-constant + K trap):**

- $P$ vs $V$ ($T$ const): hyperbola; $P$ vs $1/V$: straight origin.
- $V$ vs $T_K$: straight (Charles); vs $T_C$: straight intercept −273.
- $P$ vs $T_K$ ($V$ const): straight; slope $nR/V$.
- SVP vs $T$: steep curve (not linear) — RH denominator grows fast.

**Boyle practical (air column + oil/mercury):**

Apparatus: J-tube/reservoir, dry air column, mm scale, thermometer.

1. Fix $T$ (room, wait equilibrium); vary reservoir height → $P = P_0 \pm h\rho g$.
2. Read trapped length $l$ ($V \propto l$, uniform bore); table $P$, $l$, $1/l$ or $PV$.
3. Plot $P$ vs $1/l$ straight → $PV$ constant (±5%).
4. Precautions: dry air (oil pellet), same $T$ (slow moves, no hand heat), eye normal,
   uniform bore assumed, leak check ($PV$ drift), repeat + mean.

Marks: $P = P_0\pm h\rho g$ [2], table [2], plot + constancy [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Boyle easy [4 marks]

Gas 2.0 L at 100 kPa compressed to 0.5 L ($T$ const). New $P$?

**Solution:** $P_2 = 100(2.0/0.5) = 400$ kPa [4: formula 1, subst 1, value 1, unit 1].

### Example 2 — Charles with K trap [6 marks]

$V = 300\,\mathrm{cm^3}}$ at $27^\circ\mathrm{C}$ heated to $87^\circ\mathrm{C}$ ($P$ const). New $V$?

**Solution:** $T_1 = 300$ K [1], $T_2 = 360$ K [1]; $V_2 = 300(360/300) = 360\,\mathrm{cm^3}$ [4].
°C ratio $87/27$ gives 967 — zero.

### Example 3 — Combined (tyre + cooker hybrid) [7 marks]

Tyre $P_1 = 200$ kPa, $V$ const, $T_1 = 300$ K → $T_2 = 330$ K. $P_2$?
If $V$ also +5%? (general drill.)

**Solution:** $P_2 = 200(330/300) = 220$ kPa [4].
With $V_2 = 1.05V_1$: $P_2 = 200(1/1.05)(330/300) = 209.5$ kPa [3].

### Example 4 — $PV = nRT$ moles [7 marks]

0.64 kg $O_2$ ($M = 32$ g/mol) in 0.5 m³ at 300 K. $P$? ($R = 8.31$.)

**Solution:** $n = 640/32 = 20$ mol [2]; $P = nRT/V = 20(8.31)(300)/0.5 = 99\,720 \approx 1.0\times10^5$ Pa [5].

### Example 5 — rms speed ratio [6 marks]

(a) $c_{rms}$ of $N_2$ ($M = 28$ g) at 300 K? (b) Ratio $H_2$:$O_2$ at same $T$?

**Solution:**

- (a) $c = \sqrt{3(8.31)(300)/0.028} = \sqrt{267\,107} \approx 517$ m/s [3].
- (b) $\sqrt{32/2} = 4$ [3: inverse-$M$ root 2, value 1]. Lighter 4× faster.

### Example 6 — Humidity + dew (theory numbers) [8 marks]

Air SVP at 30°C = 4.24 kPa, actual $e = 2.12$ kPa. RH? Cooled to 20°C SVP = 2.34 kPa.
What happens? Define dew point.

**Solution:** RH $= 2.12/4.24\times100 = 50\%$ [3].
At 20°C $e_s = 2.34 > 2.12$ still unsaturated (RH $\approx 91\%$) — no fog yet [2];
cool more until $e_s = 2.12$ → dew point, condensation [3: definition 2, logic 1].

## 7. Diagrams (3)

```diagram
{"title": "Boyle hyperbola + PV origin line", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "axes", "origin": [120, 350], "x_end": [500, 350], "y_end": [120, 80], "label": "V vs P: hyperbola PV=k"}, {"type": "axes", "origin": [600, 350], "x_end": [950, 350], "y_end": [600, 80], "label": "1/V vs P: straight origin"}]}
```

*Caption: Same data, two views. $P$-$1/V$ straightness proves Boyle; slope $= $ const.
$T$ fixed — state it or lose the law mark.*
**Label this for marks:** axes + units, $T$ const tag, slope $= k$.

```diagram
{"title": "Molecular bangs + rms", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 150, "y": 120, "w": 250, "h": 200, "label": "box: hits -> P"}, {"type": "arrow", "from": [275, 220], "to": [400, 220], "label": "bounce 2mc: P=1/3 rho c2"}, {"type": "box", "x": 600, "y": 150, "w": 250, "h": 150, "label": "hot: faster, harder, more P"}]}
```

*Caption: Pressure is wall hits. Hotter = faster = harder + more often.
$T$ in kelvin because $T \propto \overline{c^2}$ from absolute zero.*
**Label this for marks:** $2mc$ arrow, $\rho$/$c^2$ tags, hot vs cold arrows.

```diagram
{"title": "SVP curve + dew cooling", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [120, 330], "x_end": [900, 330], "y_end": [120, 80], "label": "T vs SVP steep curve"}, {"type": "arrow", "from": [300, 330], "to": [300, 180], "label": "cool e const to curve = dew"}, {"type": "box", "x": 550, "y": 200, "w": 250, "h": 80, "label": "RH=e/es: es falls -> RH rises"}]}
```

*Caption: Cool unsaturated air at fixed $e$ until it hits the SVP curve — that $T$ is dew.
Boiling where SVP meets external $P$ (cooker raises intersection).*
**Label this for marks:** SVP curve, dew arrow, boil intersection.

## 8. Solved Demo

**WAEC theory (10 marks).** *State Boyle and Charles [4]. Sketch $P$-$1/V$ [2].
A gas 600 cm³ at 27°C heated at constant $P$ to 87°C. New $V$ [4].*

Model: Boyle $PV$ const ($T$ const) [2]; Charles $V/T$ const ($P$ const) [2].
Sketch straight origin [2]. $T_1 = 300$, $T_2 = 360$ [1]; $V_2 = 600(360/300) = 720$ cm³ [3].

**JAMB speed MCQ.** *Sealed tin $P$ at 300 K is 100 kPa. At 600 K?
A. 50 B. 100 C. 200 D. 300 kPa.*

Log: $V$ const → $P \propto T_K$ → double $T$ doubles $P$. **C in 10 s.**
Trap: °C doubling illusion — always +273 first (here already K).

## 9. Practice (18)

**MCQ (10):**

1. Boyle holds at constant? A. $P$ B. $T$ C. $V$ D. $nRT$
2. $P$-$1/V$ shape? A. hyperbola B. straight origin C. flat D. circle
3. Charles $V_1/T_1 = V_2/T_2$: $T$ in? A. °C B. °F C. K D. any
4. 300 cm³ at 27°C → 57°C ($P$ const)? A. 330 B. 633 C. 600 D. 150 cm³
5. $R$ = ? A. 1.38e-23 B. 8.31 J/mol·K C. 6.02e23 D. 1.01e5
6. $c_{rms} \propto$ ? A. $T$ B. $\sqrt{T}$ C. $1/T$ D. $T^2$
7. Same $T$, $H_2$ vs $O_2$ speed? A. equal B. 4× C. 16× D. 1/4
8. Saturated vapour: evap vs condense? A. evap> B. equal C. evap< D. zero both
9. Dew point is $T$ where? A. boils B. $e = e_s$ C. RH 0 D. $P = 0$
10. Boiling occurs when SVP? A. = external $P$ B. = 0 C. max D. min

**WAEC (5):**

11. State kinetic assumptions (any four) [4]. Derive $c_{rms} = \sqrt{3P/\rho}$ in two lines [3]. Total [7].
12. Gas 2.5 L at 98 kPa, 27°C → 1.0 L, 150 kPa. Find $T_2$ [6]. In °C? [1]. Total [7].
13. Define saturated vapour + RH [4]. SVP 30°C 4.24 kPa, $e = 3.18$. RH? [3]. Total [7].
14. Distinguish evaporation vs boiling (four points) [4]. Why cooker faster? [2]. Why sweat cools? [2]. Total [8].
15. Describe Boyle J-tube test, readings + two precautions [8].

**Fill blank (3):**

16. Combined law: $P_1V_1/T_1 = $ ______.
17. $PV = $ ______ (moles form).
18. RH $= $ ______ $/e_s \times 100\%$.

## 10. Answer Key With Steps

1. **B**.
2. **B**; $P$-$V$ is hyperbola.
3. **C**.
4. **A** — $300\to330$ K: $300(330/300) = 330$; B uses °C ratio.
5. **B**; A is $k$.
6. **B**.
7. **B** — $\sqrt{32/2}$.
8. **B** — dynamic equilibrium.
9. **B**.
10. **A**.
11. Huge $N$, negligible volume, elastic, random, no forces — any four [4];
    $P = \tfrac{1}{3}\rho c^2 \Rightarrow c = \sqrt{3P/\rho}$ [3].
12. $T_2 = T_1(P_2V_2/P_1V_1) = 300(150/98)(1.0/2.5) = 183.7$ K [6: formula 1, K 1,
    subst 2, value 1, unit 1]; $= -89.3^\circ\mathrm{C}$ [1].
13. Saturated = max vapour at $T$, equilibrium [2]; RH = $e/e_s$ [2]; $75\%$ [3].
14. Surface/any-$T$ vs bulk/fixed-$T$; silent vs bubbles; cooling vs $mL$; wind/humidity vs pressure dependence [4];
    higher $P$ → higher boil [2]; fastest leave + latent [2].
15. $P = P_0\pm h\rho g$, $l$ column, $P$ vs $1/l$ [5]; dry air, const $T$, normal view [any two, 2]; repeat [1].
16. $P_2V_2/T_2$.
17. $nRT$.
18. $e$ (actual vapour pressure).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| °C ratio | Kelvin skip | +273 BEFORE ratio; circle K step |
| Boyle at varying $T$ | Law blur | Name held-constant; check experiment |
| $P$-$V$ straight | Graph swap | Hyperbola; $P$-$1/V$ straight |
| Moles vs mass in $nRT$ | $n$ confusion | $n = m/M$; $M$ kg/mol; $R = 8.31$ |
| $c_{rms} \propto T$ | Root drop | Square root; double $T$ → ×1.414 |
| Gas = vapour always | State blur | Vapour condensable by $P$; gas beyond critical |
| RH >100% | Denominator lag | $e_s$ at same $T$; cool → $e_s$ falls |
| Boil = evap | Surface/bulk mix | Bulk bubbles at SVP = $P_{ext}$ vs surface always |
| STP in °C | Standard slip | 273 K + $1.013\times10^5$ Pa |
| $U$ depends on $V$ | Ideal confusion | Monoatomic $U = \tfrac{3}{2}nRT$ only |

## 12. Formula Sheet

- Boyle $P_1V_1 = P_2V_2$; Charles $V_1/T_1 = V_2/T_2$; pressure $P_1/T_1 = P_2/T_2$;
  combined $P_1V_1/T_1 = P_2V_2/T_2$ ($T$ kelvin!).
- $PV = nRT = NkT$; $n = m/M$; $R = 8.31$, $k = 1.38\times10^{-23}$.
- $P = \tfrac{1}{3}\rho c^2$; $c_{rms} = \sqrt{3RT/M} = \sqrt{3P/\rho}$;
  $U = \tfrac{3}{2}nRT$.
- RH $= e/e_s\times100\%$; boil SVP $= P_{ext}$; Dalton $P = \Sigma p_i$.

## 13. Checklist + Next

- ☐ Law picker by held-constant + K first
- ☐ Combined + $nRT$ arithmetic clean
- ☐ rms ratio + $U$ dependence
- ☐ Vapour/RH/dew/boil paragraphs
- ☐ Boyle practical + graphs recited

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. Boyle at constant? → $T$ ($P_1V_1 = P_2V_2$).
2. Charles $V$ 400 cm³ at 300 K → 600 K ($P$ const)? → $800$ cm³.
3. Sealed tin 100 kPa at 300 K → 450 K? → $150$ kPa.
4. $PV = nRT$: 2 mol, 300 K, 0.05 m³. $P$? → $\approx 99\,720$ Pa.
5. $R$ vs $k$? → $R = 8.31$ J/mol·K per mole; $k = 1.38\times10^{-23}$ per molecule.
6. $c_{rms} \propto$? → $\sqrt{T}$ (double $T$ → ×1.414 speed).
7. $H_2$ vs $O_2$ speed same $T$? → $4\times$ (inverse-$\sqrt{M}$).
8. RH $= e/e_s \times 100\%$; $e = e_s$ means? → Saturated (dew on cooling).
9. Boiling occurs when? → SVP = external $P$.
10. $V$-$T$ intercept in °C? → $-273^\circ\mathrm{C}$ (absolute zero).

## Appendix B — WAEC Wording Bank

- "Boyle's law: at constant temperature $P_1V_1 = P_2V_2$; Charles: at constant pressure
  $V_1/T_1 = V_2/T_2$; pressure law: at constant volume $P_1/T_1 = P_2/T_2$ with $T$ in kelvin."
- "Kinetic theory assumes a huge number of tiny elastic molecules in random motion with
  negligible volume and intermolecular forces; pressure is molecular bombardment,
  $P = \tfrac{1}{3}\rho\overline{c^2}$, giving $c_{rms} = \sqrt{3RT/M}$."
- "A vapour below its critical temperature can be liquefied by pressure; saturated vapour
  is in dynamic equilibrium ($RH = 100\%$); dew point is the temperature at which cooling
  saturates the air, and boiling occurs when SVP equals external pressure."
- Practical closer: "I used dry air, kept the temperature constant by slow movements,
  read the trapped length and reservoir difference normally, and plotted $P$ against
  $1/l$ to verify $PV$ constant within experimental error."

**Next:** → phy-10-waves-sound (vibrations that travel: $v = f\lambda$).
