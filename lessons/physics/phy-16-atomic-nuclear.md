---
topic_id: phy-16-atomic-nuclear
title: Atomic, Photoelectric and Nuclear Physics
formulas:
  - "E = hf = hc/\\lambda"
  - "hf = W_0 + \\tfrac{1}{2}mv^2_{max}"
  - "E = mc^2"
  - "\\Delta m = mass\\ defect"
  - "N = N_0(1/2)^{t/T_{1/2}}"
prerequisites:
  - phy-10-waves-sound (f, lambda, EM spectrum)
  - phy-13-electrostatics-fields (eV, electron energy)
outcomes:
  - Compute photon E = hf and photoelectric KE with threshold
  - Balance nuclear equations (A, Z) and compute E = mc2 binding
  - Apply half-life powers of half and safety/uses for theory
---

# phy-16 — Atomic, Photoelectric and Nuclear Physics

## 1. Hook — Harmattan Sunburn, Hospital X-Ray, Okada Smoke vs Power

Harmattan sun burns your skin (UV photons knock chemistry) but never your radio —
frequency, not loudness, decides ($E = hf$). Hospital X-ray sees bones — high-$f$
photons penetrate flesh. A candle and a nuclear plant both release stored energy —
chemical eV vs nuclear MeV (million times denser, $E = mc^2$). Banana in your bag is
slightly radioactive (K-40) — half-life clocks it.

WAEC: Rutherford/Bohr models, $E = hf$ numbers, photoelectric threshold + $KE_{max}$,
$A$/$Z$ balancing, fission/fusion + binding, half-life, hazards/uses.
JAMB: $c = f\lambda$ flip, work-function cut-off, half-life halving speed.

**After this lesson:** photon joules↔eV, photoelectric stop/no-emission verdicts,
nuclear balancing + mass-energy, half-life table/fraction/power-of-half.

## 2. Nigerian Real World

- **Harmattan sunburn.** UV $f \sim 10^{15}$ Hz → $E \sim 4$ eV breaks bonds; radio
  $10^8$ Hz → µeV tickles antenna only. Sunscreen absorbs UV; shade is shielding.
- **Hospital X-ray (UCH).** $10^{18}$ Hz → keV photons pierce soft tissue, stopped by bone;
  lead apron ($\rho$ high) shields; dosage badge tracks $T_{1/2}$-style decay of risk.
- **Okada vs nuclear fuel.** 1 L fuel ~35 MJ chemical; 1 g U-235 ~82 TJ ($E = mc^2$ fission) —
  million-fold density. That's why submarines refuel yearly, danfos hourly.
- **NEPA smoke detector.** Americium-241 α ionises air; smoke blocks current → alarm.
  α stopped by paper — safe inside, hazard if inhaled.
- **Banana + granite (Radon).** K-40/U-chain trace radioactivity; Jos tin-mine radon needs
  ventilation (α lung dose). Background counts in Geiger practical.
- **C Hopkins: cassava irradiation.** γ kills weevils (no residue, unlike chemicals);
  half-life-picked Co-60 source replaced on schedule.
- **Phone Li-ion vs atom.** Battery moves eV electrons; nucleus packs MeV per nucleon —
  different basements of the same energy building.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Photon | J/eV | — | Light packet | $E = hf = hc/\lambda$; $h = 6.63\times10^{-34}$ |
| Planck $h$ | J·s | h | Quantum size | $6.63\times10^{-34}$; $hf$ granularity |
| Threshold $f_0$ | Hz | $f_0$ | Entry ticket | $W_0 = hf_0$; below → zero emission (any intensity) |
| Work function | J/eV | $W_0$/φ | Escape fee | Surface binding; photoelectric minus |
| Stopping $V_s$ | V | $V_s$ | Brake voltage | $eV_s = KE_{max}$; higher $f$ → higher $V_s$ |
| Nucleon number | — | A | Headcount | Protons + neutrons; top in $^A_ZX$ |
| Proton number | — | Z | Identity | Protons (= electrons neutral); bottom; element |
| Isotope/isobar | — | — | Siblings/cousins | Same Z diff A (C-12/14) vs same A diff Z |
| α/β/γ | — | — | Big/mid/ghost bullets | α $^4_2He$ (paper), β $e^\pm$ (foil, $Z\pm1$), γ photon (lead, no $A$/$Z$ change) |
| Binding energy | MeV | BE | Glue savings | $\Delta m\,c^2$; per nucleon peaks Fe-56 |
| Mass defect | kg/u | Δm | Missing glue mass | $Zm_p+Nm_n-M_{nucleus}$; $1u = 931.5$ MeV $= 1.66\times10^{-27}$ kg |
| Fission/fusion | MeV | — | Split/combine | Heavy→mid + neutrons (reactors); light→heavy (sun, $T$ huge) |
| Half-life | s/days/yrs | $T_{1/2}$ | Halving time | $N = N_0(1/2)^{t/T}$; $\lambda = 0.693/T$; activity $\propto N$ |
| Activity | Bq | A | Clicks per second | $\lambda N$; $1\,\mathrm{Bq} = 1$ decay/s |
| Reactor parts | — | — | Fire control | Fuel (U-235), moderator (slow), control rods (absorb), coolant (carry heat) |

$c = 3\times10^8$, $1\,\mathrm{eV} = 1.6\times10^{-19}$ J, $1\,\mathrm{MeV} = 1.6\times10^{-13}$ J.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Photon $E = hf = hc/\lambda$

Planck: energy packets proportional to $f$:

$$ E = hf = \frac{hc}{\lambda},\qquad c = f\lambda $$

Units $\mathrm{(J\cdot s)(1/s)} = \mathrm{J}$ ✓. $hc = 1.99\times10^{-25}$ J·m
$= 1240$ eV·nm shortcut: $E(\mathrm{eV}) = 1240/\lambda(\mathrm{nm})$.
Red 620 nm → 2.0 eV; UV 310 nm → 4.0 eV; X-ray 0.1 nm → 12.4 keV.
Intensity = photons/s (number), frequency = punch each (energy) — photoelectric moral.

### 4.2 Photoelectric $hf = W_0 + KE_{max}$, $eV_s = KE_{max}$

Photon in → work fee + leftover kick:

$$ hf = W_0 + \tfrac{1}{2}mv^2_{max},\qquad eV_s = KE_{max} $$

Threshold $hf_0 = W_0$; $f<f_0$ → zero (bright red still zero if $f$ low).
$KE$-$f$ plot straight slope $h$, intercept $-W_0$, cut $f_0$.
Brighter (same $f>f_0$) → more electrons (current up), same $KE$.
Higher $f$ → higher $KE$/$V_s$. Wave theory fails (would predict intensity-only);
quantum wins. Uses: solar (PV ejects to circuit), night vision, photometry.

### 4.3 Bohr atom + spectra (awareness lines)

Rutherford: tiny +nucleus, mostly empty (α scatter 1/8000 back). Bohr: shells $n$,
$E_n = -13.6/n^2$ eV (H); photon $= E_{high}-E_{low}$ (emission) / absorbed jump up.
Lines (Lyman UV, Balmer visible, Paschen IR). Ground state lowest; ionisation to ∞.
WAEC: draw nucleus + shells, label K/L/M, arrow transitions.

### 4.4 Nuclear $A$/$Z$ balancing

Conserve $A$ (top) and $Z$ (charge, bottom) separately:

$$ ^A_ZX \to ^{A-4}_{Z-2}Y + ^4_2He\ (\alpha),\quad
^n \to ^p + e^- + \bar\nu\ (\beta^-:\ Z+1),\quad \gamma:\ \text{no change} $$

Examples: $^{238}_{92}U \to ^{234}_{90}Th + ^4_2He$ ($A$ 238 = 234+4 ✓, $Z$ 92 = 90+2 ✓).
$^{14}_6C \to ^{14}_7N + \beta^-$. Fission: $^{235}_{92}U + n \to ^{141}_{56}Ba + ^{92}_{36}Kr + 2n$.
Fusion: $4H \to He + 2e^+ + 2\nu$ (sun, mass → energy).

### 4.5 Mass-energy $E = \Delta m\,c^2$ + binding curve

$$ E = \Delta m\,c^2,\qquad 1u = 931.5\,\mathrm{MeV} $$

Units $\mathrm{kg\cdot(m/s)^2} = \mathrm{J}$ ✓. BE/nucleon rises to Fe-56 (~8.8 MeV) then falls:
both fission (heavy→mid) and fusion (light→mid) climb toward iron, releasing $\Delta m$.
Reactor ~200 MeV/fission (kinetic + γ + ν). Sun $4\times10^9$ kg/s → $3.8\times10^{26}$ W.

### 4.6 Half-life $N = N_0(1/2)^{t/T}$ + safety/uses

$$ N = N_0\left(\tfrac{1}{2}\right)^{t/T_{1/2}},\quad A = \lambda N,\ \lambda = 0.693/T_{1/2} $$

Halve per $T$; $n$ lives → $(1/2)^n$. $t = 3T$ → 1/8; $t = 4.5T$ → interpolate or $(1/2)^{4.5}$.
Uses: power (U-235, Pu-238 space), medicine (I-131 thyroid, Co-60 γ knife, Tc-99m trace),
industry (gauges, tracers, sterilise), dating (C-14 ~5730 y, K-Ar rocks).
Hazards: α inside (ingest), β skin/eyes, γ deep (dose, cancer, mutations).
Guards: time/distance/shielding (paper/foil/lead), no ingest, badges, ventilation (radon),
licensed storage. Background subtract in counts practical.

## 5. Graph Reading + Practical Setup

**Photoelectric $KE$ vs $f$:** straight, slope $h$, $f$-cut $= f_0$, $KE$-cut $= -W_0$.
$I$-$V$ photocell: current saturates (all electrons collected), reverse $V_s$ stops.
**Decay $N$ vs $t$:** exponential halves; semi-log straight; $T_{1/2}$ read at $N_0/2$.
GM background: lead castle + no source = background rate, subtract.

**Half-life practical (dice/thorium analogue or GM):**

1. Count background 5 min → rate $b$.
2. Count source per minute intervals; net $= gross-b$.
3. Table $t$, net; plot $\ln N$ vs $t$ straight, slope $-\lambda$; $T_{1/2} = 0.693/\lambda$.
4. Or read halving directly off $N$-$t$ curve twice, mean.
5. Precautions: fixed geometry (distance), same intervals, subtract background,
   no handling (tongs), time/distance/shield, repeat + mean.

Marks: $E = hf$ [1], Einstein eq [1], $A$/$Z$ balance [2], half-life powers [2], safety [2].

## 6. Worked Examples (6)

### Example 1 — Photon easy + shortcut [5 marks]

Green 500 nm. $E$ in J and eV?

**Solution:** $E = hc/\lambda = 1.99e{-25}/5e{-7} = 3.98\times10^{-19}$ J [3].
$/1.6e{-19} = 2.49$ eV [1]; check $1240/500 = 2.48$ ✓ [1].

### Example 2 — Photoelectric verdict + $V_s$ [7 marks]

$W_0 = 2.0$ eV. Light 400 nm ($3.10$ eV): emit? $KE_{max}$? $V_s$? Red 700 nm ($1.77$ eV)?

**Solution:** $3.10 > 2.0$ → yes [1]; $KE = 1.10$ eV $= 1.76\times10^{-19}$ J [3];
$V_s = 1.10$ V [1]. Red $1.77 < 2.0$ → zero whatever brightness [2].

### Example 3 — Balance $A$/$Z$ [6 marks]

Balance $^{226}_{88}Ra \to ^{222}_{86}Rn + ?$. Identify. Second: $^{210}_{82}Pb \to ^{210}_{83}Bi + ?$.

**Solution:** Missing $A = 4$, $Z = 2$ → $^4_2He$ (α) [3]. Second $A$ same, $Z+1$ → $\beta^-$ (electron) [3].

### Example 4 — Mass-energy binding [7 marks]

Δm $= 0.2u$ per fission. MeV? Joules? Power at $10^{20}$ fissions/s?

**Solution:** $0.2(931.5) = 186.3$ MeV [2]; ×$1.6e{-13} = 2.98\times10^{-11}$ J [3];
$P = 10^{20}(2.98e{-11}) = 2.98\times10^9$ W $\approx 3$ GW [2].

### Example 5 — Half-life powers [7 marks]

I-131 $T = 8$ days. 80 g → ? after 24 days. After 20 days (non-integer)?

**Solution:** $n = 3$ → $(1/2)^3 = 1/8$ → $10$ g [4]. $n = 2.5$ → $(1/2)^{2.5} = 0.1768$ →
$80(0.1768) = 14.1$ g [3: power 1, value 1, unit 1].

### Example 6 — Reactor + safety paragraph [8 marks]

(a) Name fuel, moderator, control, coolant roles [4]. (b) Two hazards + guards [4].

**Solution:** Fuel U-235 fissions; moderator (water/graphite) slows neutrons; rods (B/Cd) absorb;
coolant carries heat to steam [4]. Hazards: γ dose/cancer, contamination/ingest [2];
guards: shielding (lead/concrete), time/distance, badges, sealed handling [2].

## 7. Diagrams (3)

```diagram
{"title": "Photoelectric head + KE-f line", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "arrow", "from": [150, 250], "to": [350, 250], "label": "photon hf hits metal"}, {"type": "arrow", "from": [350, 250], "to": [550, 200], "label": "electron out KE=hf-W0"}, {"type": "axes", "origin": [650, 350], "x_end": [950, 350], "y_end": [650, 100], "label": "f vs KE: slope h, cut f0"}]}
```

*Caption: Fee first ($W_0$), kick with change. Below ticket — nobody flies.
Slope is Planck's constant; brighter same-$f$ = more flyers, same speed.*
**Label this for marks:** $W_0$ fee, $KE$ arrow, $f_0$ cut, $h$ slope.

```diagram
{"title": "Nucleus AZ + decay arrows", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 150, "y": 180, "w": 200, "h": 100, "label": "X A top Z bottom"}, {"type": "arrow", "from": [350, 230], "to": [500, 230], "label": "alpha: A-4 Z-2"}, {"type": "arrow", "from": [350, 260], "to": [500, 260], "label": "beta: A same Z+1"}, {"type": "box", "x": 600, "y": 180, "w": 200, "h": 100, "label": "BE/n peak Fe-56"}]}
```

*Caption: Tops balance, bottoms balance. α heavy lump, β charge shift, γ energy only.
Climb toward iron releases glue ($\Delta m$).*
**Label this for marks:** $A$/$Z$ positions, decay tags, Fe peak.

```diagram
{"title": "Half-life staircase + reactor", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "axes", "origin": [100, 350], "x_end": [500, 350], "y_end": [100, 100], "label": "t vs N: halves each T"}, {"type": "box", "x": 600, "y": 150, "w": 300, "h": 150, "label": "fuel/moderator/rods/coolant"}]}
```

*Caption: Each $T$ halves — $3T$ → 1/8. Read $T$ at half height twice, mean.
Rods in = calm, out = race (Chernobyl lesson).*
**Label this for marks:** $T$ brackets, 1→½→¼→⅛ tags, four reactor parts.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define work function [2]. Light $f = 7\times10^{14}$ Hz on metal
$W_0 = 2.0$ eV ($h = 6.63e$-34). Find photon eV, $KE_{max}$, and $V_s$ [6]. Why no emission
below $f_0$? [2].*

Model: minimum escape energy [2]. Photon $= 6.63e{-34}(7e14) = 4.64e{-19}$ J $= 2.90$ eV [3].
$KE = 0.90$ eV [2]; $V_s = 0.90$ V [1]. Photon $<$ fee → zero (intensity irrelevant) [2].

**JAMB speed MCQ.** *Sample 40 g, $T = 5$ days. Mass after 15 days?
A. 20 B. 10 C. 5 D. 2.5 g.*

Log: $n = 3$ → $1/8$ → $5$. **C in 10 s.** Trap B = two lives, A = one.

## 9. Practice (18)

**MCQ (10):**

1. $E = hf$: unit $h$? A. J B. J·s C. eV D. Hz
2. Red vs UV photon? A. red bigger B. UV bigger C. equal D. zero
3. Below $f_0$, bright light → ? A. fast B. slow C. zero D.½ electrons
4. Brighter same-$f$ ($>f_0$) → ? A. more $KE$ B. more number C. higher $V_s$ D. nothing
5. $^{238}_{92}U$ α → ? $Z$? A. 92 B. 90 C. 94 D. 91
6. β⁻ changes? A. $A-4$ B. $Z+1$, $A$ same C. $Z-2$ D. nothing
7. $1u$ = ? A. 1 eV B. 931.5 MeV C. 1 J D. 1 kg
8. $T = 10$ y, 100 g → 25 g time? A. 10 B. 20 C. 30 D. 5 y
9. Fission fuel? A. H-2 B. U-235 C. Fe-56 D. C-14
10. γ shield? A. paper B. foil C. lead D. air

**WAEC (5):**

11. Define photon + write $E = hf = hc/\lambda$ [3]. λ 600 nm → eV? [4]. Total [7].
12. State Einstein photoelectric eq [2]. $W_0 = 1.8$ eV, light $3.0$ eV. $KE$, $V_s$? [4]. Redo 1.5 eV light? [2]. Total [8].
13. Balance $^{226}_{88}Ra \to ? + ^4_2He$ [3]. β⁻ of $^{14}_6C$? [3]. γ effect on $A$/$Z$? [1]. Total [7].
14. Δm $0.15u$ per event. MeV + J? [5]. $10^{19}$/s power? [3]. Total [8].
15. Describe half-life $N$-$t$ determination + two safety guards [8].

**Fill blank (3):**

16. $hf = W_0 + $ ______.
17. β⁻: $Z \to Z$ ______ ($A$ unchanged).
18. $N = N_0(1/2)$ ______.

## 10. Answer Key With Steps

1. **B**.
2. **B** — $E\propto f$.
3. **C**.
4. **B** — number, not punch.
5. **B** — $Z-2$.
6. **B**.
7. **B**.
8. **B** — ¼ = two lives.
9. **B**.
10. **C** (α paper, β foil).
11. Packet $hf$ [3]; $1240/600 = 2.07$ eV ($3.31e$-19 J) [4: shortcut 2, J 2].
12. $hf = W_0+KE$ [2]; $1.2$ eV, $1.2$ V [4: diff 2, $V_s$ 2]; zero (below fee) [2].
13. $^{222}_{86}Rn$ [3: $A$ 1, $Z$ 1, symbol 1]; $^{14}_7N + e^-$ [3]; none [1].
14. $139.7$ MeV [2]; $2.24e$-11 J [3: ×1.6e-13 2, value 1]; $224$ MW [3? scaled 2+1].
15. Counts − background, curve, halve twice mean [5]; tongs/distance/shield/badge any two [2]; units [1].
16. $KE_{max}$ ($\tfrac{1}{2}mv^2$, $eV_s$).
17. $+1$.
18. $^{t/T_{1/2}}$ (power).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Bright low-$f$ emits | Intensity myth | Punch = $f$; number = intensity; threshold absolute |
| $KE$ rises with brightness | Same myth | $KE$ from $f$ only; brightness → current |
| $A$/$Z$ top-bottom swap | Notation flip | Top headcount $A$, bottom identity $Z$ |
| γ changes $A$/$Z$ | Radiation blur | γ energy only; α/β shift |
| $1u = 931$ eV | Mega drop | MeV; ×10⁶ |
| Half-life = half mass gone forever | Decay stop myth | Continue halving; daughters may decay |
| Fission = fusion | Direction blur | Split heavy vs join light; both toward Fe |
| eV as voltage | Unit slide | Energy ($V\times e$); $V_s$ in volts matches number |
| $c = f\lambda$ flip | Algebra rush | $f = c/\lambda$; short λ = high $f$ |
| Background ignored | Count inflation | Subtract first; fixed geometry |

## 12. Formula Sheet

- $c = f\lambda$; $E = hf = hc/\lambda$; $hc = 1240$ eV·nm; $h = 6.63\times10^{-34}$.
- $hf = W_0+KE_{max}$; $eV_s = KE_{max}$; cut $f_0 = W_0/h$.
- $^A_ZX$; α $A-4$/$Z-2$; β $Z\pm1$; γ none. $E = \Delta m\,c^2$; $1u = 931.5$ MeV.
- $N = N_0(1/2)^{t/T}$; $\lambda = 0.693/T$; $A = \lambda N$.

## 13. Checklist + Next

- ☐ Photon eV shortcut + $c = f\lambda$
- ☐ Threshold verdicts + $KE$/$V_s$
- ☐ $A$/$Z$ balance trio
- ☐ Δm MeV↔J + Fe-peak line
- ☐ Half-life powers + safety quartet

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. $h$ unit? → J·s ($6.63\times10^{-34}$).
2. Blue vs red photon? → Blue bigger ($E \propto f$).
3. Below $f_0$, intense beam → ? → Zero emission (any intensity).
4. Brighter same-$f$ ($>f_0$) → ? → More electrons, same $KE$.
5. $^{238}_{92}U$ α daughter $Z$? → $90$ ($Z-2$).
6. β⁻: $A$, $Z$? → $A$ same, $Z+1$.
7. $1u$? → $931.5$ MeV ($1.66\times10^{-27}$ kg).
8. $T = 6$ h, 80 g → 10 g time? → $18$ h (1/8 = three lives).
9. γ shield? → Lead (α paper, β foil).
10. Fission vs fusion direction? → Both toward Fe-56 (mid-mass binding peak).

## Appendix B — WAEC Wording Bank

- "A photon carries $E = hf = hc/\lambda$; intensity counts photons per second while
  frequency sets each photon's punch, with $E(\mathrm{eV}) = 1240/\lambda(\mathrm{nm})$."
- "Einstein $hf = W_0+KE_{max}$: below threshold $f_0 = W_0/h$ no electrons escape at any
  brightness; above it $eV_s = KE_{max}$ rises with frequency while brightness raises number."
- "Nuclear $^A_ZX$ conserves $A$ and $Z$: α drops $A-4$/$Z-2$, β⁻ keeps $A$ and raises $Z$ by one,
  γ changes neither; mass defect $\Delta m$ releases $E = \Delta m\,c^2$
  ($1u = 931.5$ MeV) toward Fe-56 binding peak."
- Practical closer: "I subtracted background with fixed geometry, counted at equal intervals,
  plotted net rate against time to read two successive halvings, took the mean as $T_{1/2}$,
  and observed time/distance/shielding with tongs throughout."

## Appendix C — 5-Minute Recall (Say Aloud, No Notes)

1. $E(\mathrm{eV}) = 1240/\lambda($______).
2. Below $f_0$: emission is ______ at any brightness.
3. α: $A$______ $Z$______; β⁻: $A$______ $Z$______.
4. $1u = $ ______ MeV.
5. After 3 lives, fraction left is ______.

*Answers: nm; zero; −4/−2, same/+1; 931.5; 1/8.*

**Next:** → phy-17-practical-reasoning (Paper 3: tables, graphs, slopes, precautions).
