---
topic_id: phy-01-measurements-units
title: Measurements, Units and Dimensions
formulas:
  - "rho = m/V"
  - "[X] = M^a L^b T^c"
  - "relative\\ error = \\Delta x / x"
  - "percentage\\ error = (\\Delta x/x) \\times 100\\%"
  - "LC_{vernier} = 1MSD - 1VSD = 0.01\\,cm"
  - "LC_{micrometer} = pitch/divisions = 0.01\\,mm"
prerequisites:
  - Basic arithmetic and powers of 10
  - Length, mass, time intuition from JSS science
outcomes:
  - State 5 key SI base units and convert prefixes fluently
  - Find dimensions of any mechanics quantity and test homogeneity
  - Take Vernier/micrometer readings with zero-error correction
  - Compute absolute, relative and percentage errors
---

# phy-01 — Measurements, Units and Dimensions

## 1. Hook — Why This Topic Decides Your Physics Grade

Imagine you enter Oshodi market to buy 5 kg of rice and the trader's scale reads 4.2 kg
but charges you for 5 kg. You have been cheated by a bad measurement.
Physics is the science that refuses to be cheated: every claim must be a number plus a unit,
taken with a calibrated instrument, quoted to the correct precision.

This single chapter controls marks everywhere else:

- Every mechanics formula you will meet (force, work, power, pressure) is checked by dimensions.
- Every practical (pendulum, lens, Ohm law) starts with reading an instrument to its least count.
- Every JAMB Paper 1 has 2–4 direct questions here: unit conversion, dimensions pair,
  Vernier reading, error percentage. They are the cheapest marks — if you drill them.
- Every WAEC Paper 3 table demands quantity/unit column heads, consistent decimals,
  and zero-error correction. Students who miss this lose 6–8 marks before the graph.

New School Physics (Anyakoha) opens with exactly this point: physics rests on fundamental
quantities (length, mass, time, current, temperature, amount, luminous intensity) and derived
quantities built from them. WAEC syllabus lists length, mass, time, electric current,
temperature as fundamentals with units m, kg, s, A, K. Master them now and the other
16 lessons become plug-and-play.

**What you will be able to do after this lesson:**

- Convert km/h to m/s, g/cm³ to kg/m³, cm³ to m³ in under 10 seconds without a calculator slip.
- Write dimensions of any quantity from its definition and test any equation for homogeneity.
- Read a Vernier caliper and micrometer screw gauge diagram cold, including zero-error sign.
- Compute mean, absolute, relative and percentage errors and combine them correctly.

## 2. Nigerian Real World — Okada, NEPA, Borehole, Harmattan, Danfo

- **Okada odometer (Lagos–Ibadan ~130 km).** Your bike speedometer reads 65 km/h.
  Time = distance / speed = 130 / 65 = 2 h. That division only works because both use
  consistent units. If distance were in metres and speed in km/h, you must convert first.
  JAMB exploits exactly this: it gives u in km/h and expects SUVAT in m/s.
  Reflex: divide km/h by 3.6 to get m/s. 36 → 10, 72 → 20, 108 → 30. Memorise.
- **NEPA/PHCN prepaid meter.** The meter bills energy in kilowatt-hour (kWh).
  That is joules wearing agbada: $1\,\mathrm{kWh} = 1000\,\mathrm{W} \times 3600\,\mathrm{s}
  = 3.6 \times 10^6\,\mathrm{J}$. A 2 kW hotplate for 3 hours = 6 kWh.
  Every energy bill is a unit-conversion question.
- **Borehole jerrycan.** A 20-litre yellow jerrycan is
  $20\,\mathrm{L} = 20 \times 10^{-3}\,\mathrm{m^3} = 0.02\,\mathrm{m^3}$,
  because $1\,\mathrm{L} = 1\,\mathrm{dm^3} = 10^{-3}\,\mathrm{m^3}$.
  Volume conversions hide in density and pressure questions.
- **Harmattan thermometer.** Morning in Kano reads $14^\circ\mathrm{C}$,
  afternoon $32^\circ\mathrm{C}$. In kelvin: $T_K = T_C + 273$,
  so 287 K and 305 K. You must add 273 BEFORE any gas-law ratio or energy-per-kelvin step.
  Putting °C into $P_1/T_1 = P_2/T_2$ is the classic zero-score move.
- **Danfo braking.** Speed 72 km/h = 20 m/s. Stopping distance scales with $v^2$,
  so the difference between 36 and 72 km/h is not double but four times the distance.
  That $v^2$ carries units $\mathrm{m^2/s^2}$ balancing $2as$ — dimensions guarantee it.
- **Tailor at Aba.** Measures 34 inches for trousers: $1\,\mathrm{inch} = 2.54\,\mathrm{cm}$,
  so $34 \times 2.54 = 86.36\,\mathrm{cm}$. Non-SI units must be converted to SI before physics.
- **MTN billing per second.** Time measured by quartz clock, call duration rounded up.
  Random error (network jitter) averages out; systematic error (wrong tariff clock) does not.
  Same distinction scores WAEC theory marks.

## 3. Terminology Encyclopaedia

Read as: quantity | SI unit | symbol | street meaning | exam definition.

| Quantity | SI unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Length | metre | m | How far from your gate to the junction | Fundamental; distance between two points |
| Mass | kilogram | kg | How much rice is in the bag | Fundamental; quantity of matter; resists acceleration |
| Time | second | s | How long NEPA light stays before blinking off | Fundamental; interval between events |
| Electric current | ampere | A | How much charge flows per second | Fundamental; $I = Q/t$ |
| Temperature | kelvin | K | How hot, counted from absolute zero | Fundamental; $T_K = T_C + 273$ |
| Amount of substance | mole | mol | How many particles (6.02e23 per mole) | Fundamental |
| Luminous intensity | candela | cd | How bright the bulb looks | Fundamental |
| Area | square metre | m² | How much wrapper covers the table | Derived; $A = l \times b$, $[L^2]$ |
| Volume | cubic metre | m³ | How much water the jerrycan holds | Derived; $V = l^3$, $[L^3]$ |
| Density | kg/m³ | ρ (rho) | How tightly matter is packed; stone vs foam | Derived; $\rho = m/V$, $[ML^{-3}]$ |
| Speed / velocity | m/s | v | How fast okada eats road | Derived; $v = s/t$, $[LT^{-1}]$ |
| Acceleration | m/s² | a | How fast speed itself changes | Derived; $a = v/t$, $[LT^{-2}]$ |
| Force | newton | N | How hard you push danfo | Derived; $F = ma$, $[MLT^{-2}]$ |
| Work / energy | joule | J | How much push over distance | Derived; $W = Fd$, $[ML^2T^{-2}]$ |
| Power | watt | W | How fast energy is spent | Derived; $P = W/t$, $[ML^2T^{-3}]$ |
| Pressure | pascal | Pa | How squeezed; heel vs flat shoe | Derived; $p = F/A$, $[ML^{-1}T^{-2}]$ |
| Dimension | — | $[M^aL^bT^c]$ | Recipe of mass-length-time inside a quantity | Powers to which M, L, T are raised |
| Least count | m or mm | LC | Smallest change your ruler can taste | Smallest measurable value of instrument |
| Accuracy | — | — | Hitting the true mark (archer on bullseye) | Closeness to true value |
| Precision | — | — | Hitting same spot every time, even if off-centre | Repeatability / resolution |
| Absolute error | unit of x | Δx | How far off in real units | $\|x_{measured} - x_{true}\|$ or half least count |
| Relative error | — | — | Fraction off | $\Delta x / x$ |
| Percentage error | % | — | Fraction off × 100 | $(\Delta x/x)\times 100\%$ |
| Zero error | unit of x | — | Instrument lies even at zero | Reading when jaws closed; correct with sign |
| Parallax | — | — | Eye position lies to you | Apparent shift; view scale normally |
| Significant figures | — | s.f. | Digits that mean something | All certain digits + first uncertain |

WAEC expects: fundamental examples (length, mass, time, current, temperature) with units
m, kg, s, A, K; derived examples (volume m³, density kg/m³, speed m/s); use of string,
metre rule, Vernier, micrometer with degree of accuracy noted.

## 4. Deep Dive — Derive EVERY Formula Step by Step (KaTeX + Unit Checks)

### 4.1 Density and the ×1000 rule

Definition: mass per unit volume.

$$ \rho = \frac{m}{V} $$

- Units: $\mathrm{kg} / \mathrm{m^3} = \mathrm{kg\,m^{-3}}$. Check: $[M]/[L^3] = [ML^{-3}]$. ✓
- Relative density (specific gravity): $RD = \rho / \rho_{water}$, dimensionless.
  Since $\rho_{water} = 1000\,\mathrm{kg/m^3} = 1\,\mathrm{g/cm^3}$, $RD$ is numerically
  equal to density in g/cm³.

Derive the famous conversion:

$$ 1\,\mathrm{g\,cm^{-3}} = \frac{10^{-3}\,\mathrm{kg}}{(10^{-2}\,\mathrm{m})^3}
= \frac{10^{-3}}{10^{-6}}\,\mathrm{kg\,m^{-3}} = 10^3\,\mathrm{kg\,m^{-3}} $$

So **multiply g/cm³ by 1000** to get kg/m³. Reverse: divide by 1000.
$2.5\,\mathrm{g/cm^3} = 2500\,\mathrm{kg/m^3}$. $860\,\mathrm{kg/m^3} = 0.86\,\mathrm{g/cm^3}$.

Volume ladder (cube every linear step):

- $1\,\mathrm{cm} = 10^{-2}\,\mathrm{m}$, so $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$.
- $1\,\mathrm{mm^3} = 10^{-9}\,\mathrm{m^3}}$.
- $1\,\mathrm{L} = 1\,\mathrm{dm^3} = (0.1\,\mathrm{m})^3 = 10^{-3}\,\mathrm{m^3}$.
- $1\,\mathrm{m^3} = 1000\,\mathrm{L}$.

Students who convert cm³ with ×10⁻² fail; you must cube: ×10⁻⁶.

### 4.2 Dimensions — the master recipe $[M^aL^bT^c]$

Write every mechanics quantity from definitions, checking units each line.

- Velocity $v = s/t$: $[v] = \mathrm{L}/\mathrm{T} = \mathrm{LT^{-1}}$,
  unit $\mathrm{m\,s^{-1}}$. ✓
- Acceleration $a = (v-u)/t$: $[a] = \mathrm{LT^{-1}}/\mathrm{T} = \mathrm{LT^{-2}}$,
  unit $\mathrm{m\,s^{-2}}$. ✓
- Force $F = ma$: $[F] = \mathrm{M}\times\mathrm{LT^{-2}} = \mathrm{MLT^{-2}}$,
  unit newton: $1\,\mathrm{N} = 1\,\mathrm{kg\,m\,s^{-2}}$. ✓
- Work $W = Fd$: $[W] = \mathrm{MLT^{-2}}\times\mathrm{L} = \mathrm{ML^2T^{-2}}$,
  unit joule: $1\,\mathrm{J} = 1\,\mathrm{N\,m}$. ✓
- Energy (all forms) same as work: KE $\tfrac{1}{2}mv^2$:
  $[\mathrm{M}][\mathrm{LT^{-1}}]^2 = \mathrm{ML^2T^{-2}}$. ✓ Torque same dimensions, different story.
- Power $P = W/t$: $[P] = \mathrm{ML^2T^{-2}}/\mathrm{T} = \mathrm{ML^2T^{-3}}$,
  unit watt: $1\,\mathrm{W} = 1\,\mathrm{J\,s^{-1}}$. ✓
- Pressure $p = F/A$: $[p] = \mathrm{MLT^{-2}}/\mathrm{L^2} = \mathrm{ML^{-1}T^{-2}}$,
  unit pascal: $1\,\mathrm{Pa} = 1\,\mathrm{N\,m^{-2}}$. ✓
- Momentum $p = mv$: $[p] = \mathrm{MLT^{-1}}$, unit $\mathrm{kg\,m/s}$. ✓
- Impulse $J = Ft$: $[J] = \mathrm{MLT^{-2}}\times\mathrm{T} = \mathrm{MLT^{-1}}$. Same as momentum. ✓
- Frequency $f = 1/T$: $[f] = \mathrm{T^{-1}}$, unit hertz. ✓

**Homogeneity test** on $s = ut + \tfrac{1}{2}at^2$:

$$ [LHS] = [s] = \mathrm{L} $$

$$ [ut] = \mathrm{LT^{-1}}\cdot\mathrm{T} = \mathrm{L} $$

$$ [at^2] = \mathrm{LT^{-2}}\cdot\mathrm{T^2} = \mathrm{L} $$

All three are L. Homogeneous. Dimensionless numbers ($\tfrac{1}{2}$, 2, $\pi$)
and trig functions ($\sin\theta$) vanish from the check.

Test $F = mv^2/r$:

$$ [RHS] = \frac{\mathrm{M}\cdot\mathrm{L^2T^{-2}}}{\mathrm{L}} = \mathrm{MLT^{-2}} = [F] $$

Homogeneous. Test $v = \sqrt{P/\rho}$? $[P/\rho] = \mathrm{ML^{-1}T^{-2}}/\mathrm{ML^{-3}}
= \mathrm{L^2T^{-2}}$, square root = $\mathrm{LT^{-1}} = [v]$. ✓ (speed of sound form).

Uses of dimensions (WAEC loves listing three):

1. Verify correctness / homogeneity of an equation.
2. Derive relation between quantities (e.g., pendulum $T \propto \sqrt{l/g}$).
3. Convert units from one system to another; obtain derived units.

Example derivation: assume $T = k\,l^x g^y$. Then $[\mathrm{T}] = [\mathrm{L}]^x
[\mathrm{LT^{-2}}]^y = \mathrm{L}^{x+y}\mathrm{T}^{-2y}$.
Equate: $-2y = 1 \Rightarrow y = -1/2$; $x + y = 0 \Rightarrow x = 1/2$.
So $T = k\sqrt{l/g}$; experiment gives $k = 2\pi$.

### 4.3 Prefixes and scientific notation (JAMB speed table)

| Prefix | Symbol | Power | Memory hook |
|---|---|---|---|
| tera | T | $10^{12}$ | Too big (terabyte HDD) |
| giga | G | $10^9$ | Glo data GB |
| mega | M | $10^6$ | Mega church crowd |
| kilo | k | $10^3$ | Keke 1000 m |
| deci | d | $10^{-1}$ | — |
| centi | c | $10^{-2}$ | kobo to naira ×100 |
| milli | m | $10^{-3}$ | millimetre |
| micro | µ | $10^{-6}$ | microscope |
| nano | n | $10^{-9}$ | nanometre transistor |
| pico | p | $10^{-12}$ | — |

Conversions drilled:

- $2.5\,\mathrm{cm} = 2.5 \times 10^{-2}\,\mathrm{m} = 25\,\mathrm{mm}$.
- $500\,\mathrm{mA} = 0.5\,\mathrm{A}$; $250\,\mathrm{mV} = 0.25\,\mathrm{V}$.
- $2\,\mathrm{MW} = 2\times 10^6\,\mathrm{W}$; $1.5\,\mathrm{GHz} = 1.5\times 10^9\,\mathrm{Hz}$.
- $72\,\mathrm{km/h} = 72 \times 1000/3600 = 72/3.6 = 20\,\mathrm{m/s}$.
  General: $\div 3.6$ forward, $\times 3.6$ backward.
- $1\,\mathrm{eV} = 1.6\times 10^{-19}\,\mathrm{J}$ (atomic unit → SI).
- $1\,\mathrm{kWh} = 3.6\times 10^6\,\mathrm{J}$.

### 4.4 Vernier caliper — least count derivation

Standard school Vernier: 10 vernier divisions = 9 mm.
So $10\,\mathrm{VSD} = 9\,\mathrm{mm}$, $1\,\mathrm{VSD} = 0.9\,\mathrm{mm}$,
$1\,\mathrm{MSD} = 1\,\mathrm{mm}$:

$$ LC = 1\,\mathrm{MSD} - 1\,\mathrm{VSD} = 1.0 - 0.9 = 0.1\,\mathrm{mm} = 0.01\,\mathrm{cm} $$

Reading formula:

$$ \text{Reading} = MSR + (n \times LC) - \text{zero error} $$

where $MSR$ = last main-scale mark before vernier zero, $n$ = coinciding vernier line.
Sign rule: positive zero error → subtract; negative zero error → add.
Example: MSR 2.30 cm, $n = 4$: raw $= 2.30 + 4(0.01) = 2.34\,\mathrm{cm}$.
Zero error $-0.03$ cm → true $= 2.34 + 0.03 = 2.37\,\mathrm{cm}$.

Parts to label for marks: main scale, vernier scale, outside jaws (diameter),
inside jaws (internal diameter), depth rod (depth of beaker), locking screw.

### 4.5 Micrometer screw gauge — least count derivation

Pitch = distance moved per full turn, usually $0.5\,\mathrm{mm}$.
Thimble has 50 divisions:

$$ LC = \frac{\text{pitch}}{\text{divisions}} = \frac{0.5\,\mathrm{mm}}{50} = 0.01\,\mathrm{mm}
= 0.001\,\mathrm{cm} $$

Reading = sleeve (main) + thimble × LC, then zero correction.
Example: sleeve 3.5 mm, thimble 28: $3.5 + 28(0.01) = 3.78\,\mathrm{mm}$,
zero $+0.02$ mm → true $3.76\,\mathrm{mm}$.

Note factor 10: Vernier $0.01\,\mathrm{cm}$ vs micrometer $0.01\,\mathrm{mm}$.
JAMB swaps them deliberately. Micrometer is 10× finer.

### 4.6 Errors — absolute, relative, percentage, combination

- Absolute error: $\Delta x$. e.g., $l = 12.4 \pm 0.1\,\mathrm{cm}$, $\Delta l = 0.1$ cm.
- Relative error: $\Delta x / x = 0.1/12.4 \approx 0.00806$.
- Percentage error:

$$ \%\,\text{error} = \frac{\Delta x}{x}\times 100\% \approx 0.81\% $$

Combination rules (WAEC theory favourite):

- Sum/difference $z = x \pm y$: add absolute errors, $\Delta z = \Delta x + \Delta y$.
- Product/quotient $z = xy$ or $x/y$: add percentage errors.
- Power $z = x^n$: multiply % error by $n$. So for $T^2$, double the % error in $T$.
- Mean $\bar x = \Sigma x / n$ kills random error, not systematic.

Systematic (zero error, bad calibration, parallax habit) shifts all readings one way —
averaging cannot remove it; recalibrate. Random (reaction time, draught, estimation)
scatters both ways — repeat and average; time 20 oscillations ÷ 20.

Significant figures: record all certain digits + one estimated. Final answer to least
precise input. $2.5 \times 3.42 = 8.55 \to 8.6$ (2 s.f. because 2.5 has 2).

## 5. Graph Reading + Practical Setup (WAEC Paper 3 Marks)

No graph in this chapter per se, but instrument-reading diagrams ARE the practical:

**Apparatus:** metre rule (1 mm), Vernier caliper (0.1 mm), micrometer (0.01 mm),
beam/lever balance (mass), stopwatch (time), measuring cylinder (volume).

**Procedure for full marks (any measurement table):**

1. State instrument + least count. Choose correctly: biro diameter → Vernier;
   thin wire → micrometer; room length → tape/rule.
2. Check zero error with jaws closed; record sign.
3. Place object correctly; view scale normally (eye perpendicular) — parallax costs a mark.
4. Record to instrument precision: rule 0.1 cm, Vernier 0.01 cm, micrometer 0.001 cm.
   Keep consistent decimals down a column.
5. Head columns quantity/unit: $l/\mathrm{cm}$, $d/\mathrm{mm}$. No unit → row invalid.
6. Repeat (≥3 readings), mean for random error; keep 2–3 s.f., never round mid-working.

**Precautions bank (quote 2–3 verbatim):**

- I viewed the scale normally to avoid parallax error.
- I corrected for zero error (stated sign and operation).
- I avoided worn zero end of rule / used a stop at the end.
- I repeated readings and took the mean to reduce random error.
- I recorded to the least count with consistent decimal places.

**Method marks pattern:** formula stated [1], substitution with units [1],
value [1], unit [1]. Dimension question: LHS [1–2], each RHS term [2], conclusion [1–2].

## 6. Worked Examples (6 — Easy → JAMB Speed → WAEC Theory + Graph/Practical)

### Example 1 — Easy conversion [4 marks]

Convert $2.5\,\mathrm{g\,cm^{-3}}$ to $\mathrm{kg\,m^{-3}}$.

**Solution:**

State factor: $1\,\mathrm{g\,cm^{-3}} = 1000\,\mathrm{kg\,m^{-3}}$ [1].

$$ 2.5 \times 1000 = 2500\,\mathrm{kg\,m^{-3}} = 2.50 \times 10^3\,\mathrm{kg\,m^{-3}} $$

Substitution [1], value [1], unit [1]. Done in 20 s.

### Example 2 — Density in SI (multi-step) [7 marks]

Block $m = 250\,\mathrm{g}$, $V = 100\,\mathrm{cm^3}$. Find $\rho$ in SI.

**Solution:**

- $m = 250/1000 = 0.25\,\mathrm{kg}$ [1].
- $V = 100 \times 10^{-6} = 1.0 \times 10^{-4}\,\mathrm{m^3}$ [2: factor 1, value 1].
- $\rho = m/V$ [1].
- $= 0.25 / 1.0\times 10^{-4} = 2500$ [2].
- Unit $\mathrm{kg\,m^{-3}}$ [1]. Answer $2.5\times 10^3\,\mathrm{kg\,m^{-3}}$.

Trap: students who do $250/100 = 2.5$ and tag kg/m³ score 1/7.

### Example 3 — JAMB speed: dimensions pair [3 marks]

Which pair has same dimensions? A. work/power B. momentum/impulse C. force/energy D. pressure/force.

**Solution (elimination log, ~25 s):**

- A: power = work/time, extra $T^{-1}$ — no.
- C: energy = force × distance, extra L — no.
- D: pressure = force/area, extra $L^{-2}$ — no.
- B: $p = mv \to \mathrm{MLT^{-1}}$; $J = Ft \to \mathrm{MLT^{-2}}\times\mathrm{T}
  = \mathrm{MLT^{-1}}$. Match. **Answer B.**

Shortcut memory: work/torque/energy share $\mathrm{ML^2T^{-2}}$;
pressure/stress/modulus share $\mathrm{ML^{-1}T^{-2}}$; impulse/momentum share
$\mathrm{MLT^{-1}}$.

### Example 4 — Vernier with zero error (WAEC practical style) [8 marks]

MSR $= 2.30\,\mathrm{cm}$, 4th vernier line coincides, LC $0.01\,\mathrm{cm}$,
zero error $-0.03\,\mathrm{cm}$. Correct reading?

**Solution:**

- Raw $= MSR + n\times LC = 2.30 + 4(0.01) = 2.34\,\mathrm{cm}$ [3: formula 1, subst 1, value 1].
- Zero error negative → add $+0.03$ [2: rule 1, operation 1].
- True $= 2.34 + 0.03 = 2.37\,\mathrm{cm}$ [2].
- Quoted to 0.01 cm [1]. Label main + vernier + coincidence for diagram mark.

### Example 5 — Micrometer + errors [8 marks]

Micrometer sleeve 5.0 mm, thimble 32, zero error $+0.03\,\mathrm{mm}$.
Find true diameter and % error if absolute uncertainty is LC.

**Solution:**

- Observed $= 5.0 + 32(0.01) = 5.32\,\mathrm{mm}$ [2].
- Positive zero → subtract: $5.32 - 0.03 = 5.29\,\mathrm{mm}$ [2].
- SI: $5.29\times 10^{-3}\,\mathrm{m}$ [1].
- % error $= (0.01/5.29)\times 100\% \approx 0.19\%$ [3: formula 1, subst 1, value+unit 1].

### Example 6 — Homogeneity proof + error combination [10 marks]

(a) Show $v^2 = u^2 + 2as$ is homogeneous [4]. (b) $l = 12.4\pm0.1$ cm, $b = 8.2\pm0.1$ cm.
Find $A = lb$ with absolute error [6].

**Solution:**

(a)

$$ [v^2] = \mathrm{L^2T^{-2}},\quad [u^2] = \mathrm{L^2T^{-2}},\quad
[2as] = \mathrm{LT^{-2}}\cdot\mathrm{L} = \mathrm{L^2T^{-2}} $$

All $\mathrm{L^2T^{-2}}$ [3], so homogeneous; 2 dimensionless [1].

(b)

- $A = 12.4\times 8.2 = 101.68 \approx 102\,\mathrm{cm^2}$ [2].
- % errors: $0.1/12.4 = 0.81\%$, $0.1/8.2 = 1.22\%$ [2].
- Sum $= 2.03\%$; absolute $= 0.0203\times 101.68 \approx 2.1\,\mathrm{cm^2}$ [1].
- $A = (102 \pm 2)\,\mathrm{cm^2}$ [1].

## 7. Diagrams (3 — Copy + Caption + Label for Marks)

```diagram
{"title": "Vernier scale + prefix ladder", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [80, 480], "x_end": [920, 480], "y_end": [80, 480], "label": "length: mm -> cm -> m (x10, x100)"}, {"type": "box", "x": 140, "y": 330, "w": 420, "h": 60, "label": "main scale MSR 2.3 cm"}, {"type": "arrow", "from": [560, 360], "to": [760, 360], "label": "vernier n=4 x LC=0.01 cm"}, {"type": "circle", "x": 840, "y": 200, "r": 45, "label": "eye normal: no parallax"}]}
```

*Caption: Main scale gives cm, vernier coincidence × LC gives fraction.
Eye must be perpendicular — slanted viewing shifts the coincidence line and loses
the practical mark. Prefix ladder: mm→cm ÷10, cm→m ÷100; cube for volume.*
**Label this for marks:** MSR, vernier zero, coinciding line n=4, eye-normal arrow.

```diagram
{"title": "Dimension homogeneity check", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 80, "y": 150, "w": 220, "h": 80, "label": "LHS: s [L]"}, {"type": "arrow", "from": [300, 190], "to": [420, 190], "label": "=?"}, {"type": "box", "x": 420, "y": 150, "w": 220, "h": 80, "label": "ut [L]"}, {"type": "box", "x": 680, "y": 150, "w": 220, "h": 80, "label": "1/2 a t^2 [L]"}]}
```

*Caption: Free-body of dimensions — every additive term must carry [L].
Dimensionless constants (½) and trig functions vanish from the check.
Use same boxes for F = mv²/r (all MLT⁻²).*
**Label this for marks:** each box dimension, "=?" arrow, note "½ dimensionless".

```diagram
{"title": "Micrometer + error bars", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "box", "x": 150, "y": 220, "w": 300, "h": 60, "label": "sleeve 3.5 mm"}, {"type": "circle", "x": 520, "y": 250, "r": 50, "label": "thimble 28 x 0.01"}, {"type": "arrow", "from": [600, 250], "to": [800, 250], "label": "zero error +/- correct"}, {"type": "box", "x": 150, "y": 350, "w": 650, "h": 50, "label": "mean kills random, not systematic"}]}
```

*Caption: Sleeve + thimble × LC minus zero error. Repeated readings cluster
(precision); closeness to true (accuracy) needs zero correction. Mean the repeats.*
**Label this for marks:** sleeve, thimble, ratchet, anvil/spindle, zero-error arrow.

## 8. Solved Demo — WAEC Timed + JAMB Elimination Log

**WAEC theory (8 marks, ~10 min).** *Define fundamental and derived quantities,
give two examples each with SI units, and show $s = ut + \\tfrac{1}{2}at^2$
is dimensionally consistent.*

Model answer:

- Fundamental: independent, base units [1]. Examples: length (m), mass (kg),
  time (s), current (A), temperature (K) — any two with units [2].
- Derived: built from fundamentals [1]. Examples: speed (m/s), density (kg/m³),
  force (N) — any two with units [2].
- Homogeneity: $[s] = L$ [1]; $[ut] = L$ [1]; $[at^2] = L$ [1]; all L so consistent [1].
  Total 8. Write dimensions line-by-line; examiners tick each.

**JAMB speed MCQ (target 30 s).** *Least count of Vernier caliper?
A. 1 mm B. 0.1 mm C. 0.01 mm D. 1 cm.*

Elimination log: D is rule-scale nonsense — out. A is metre-rule LC — out.
C is micrometer LC (0.01 mm) — trap, out. **B 0.1 mm = 0.01 cm.** Recall pair:
Vernier 0.01 cm, micrometer 0.01 mm — factor 10 apart. Tick and move.

Second JAMB: *$36\,\mathrm{km/h}$ in m/s? A. 10 B. 12.96 C. 129.6 D. 100.*
Log: ÷3.6 reflex → 10. B multiplies by 0.36 wrong; C multiplies; D guesses.
**Answer A in ~10 s.**

## 9. Practice (18 Questions)

**MCQ (10) — JAMB style, 1 mark each:**

1. SI unit of temperature? A. °C B. K C. J D. W
2. $36\,\mathrm{km/h}$ in m/s? A. 10 B. 12.96 C. 129.6 D. 100
3. Dimensions of energy? A. MLT⁻² B. ML²T⁻² C. ML²T⁻³ D. ML⁻¹T⁻²
4. LC of Vernier? A. 0.1 mm B. 1 mm C. 0.01 mm D. 0.1 cm
5. $1\,\mathrm{dm^3}$ = ? A. 10⁻⁶ m³ B. 10⁻³ m³ C. 10³ m³ D. 10⁻² m³
6. Which is dimensionless? A. RD B. density C. force D. velocity
7. Which pair shares dimensions? A. force/pressure B. work/torque C. power/energy D. momentum/force
8. Micrometer reading 2.50 mm + 24 divisions, zero −0.02 mm. True? A. 2.76 B. 2.72 C. 2.74 D. 2.70 mm
9. $1\,\mathrm{kWh}}$ = ? A. 3600 J B. 3.6×10⁶ J C. 1000 J D. 60 J
10. Absolute error 0.2 cm on 20.0 cm → % error? A. 0.1% B. 1% C. 0.01% D. 10%

**WAEC structured (5) — with marks:**

11. (a) Define least count [2]. (b) Vernier MSR 3.10 cm, n=6, zero +0.02 cm. Find true reading [4].
    (c) State two precautions when using a metre rule [2]. Total [8].
12. Show $F = mv^2/r$ is dimensionally consistent [4]. State two uses of dimensions [2]. Total [6].
13. (a) Distinguish accuracy from precision with a sketch description [4].
    (b) Length $15.6\pm0.1$ cm, breadth $10.0\pm0.1$ cm. Find area + absolute error [5]. Total [9].
14. (a) Convert 72 km/h to m/s [2]. (b) Convert $1.2\,\mathrm{g/cm^3}$ to kg/m³ [2].
    (c) Explain why °C must become K in gas laws [2]. Total [6].
15. Describe how to measure the diameter of a wire with a micrometer, including zero correction
    and two precautions [8].

**Fill in the blank — units (3):**

16. SI unit of electric current is the ______.
17. $1\,\mathrm{eV} = $ ______ J.
18. Dimensions of power are ______.

## 10. Answer Key With Steps

1. **B** — kelvin; °C is not SI base.
2. **A** — 36/3.6 = 10.
3. **B** — $ML^2T^{-2}$ (work = force × distance).
4. **A** — 0.1 mm (= 0.01 cm); C is micrometer trap.
5. **B** — $1\,dm = 0.1\,m$, cubed $10^{-3}$.
6. **A** — RD = ratio, no units.
7. **B** — both $ML^2T^{-2}$; A differs by $L^2$; C by T; D by T.
8. **A** — observed $2.50+0.24 = 2.74$, minus? zero −0.02 → add: $2.76$ mm.
9. **B** — $1000\times3600$.
10. **B** — $0.2/20\times100 = 1\%$.
11. (a) Smallest measurable value [2]. (b) Raw $3.10+0.06=3.16$ [2]; minus 0.02 → $3.14$ cm [2].
    (c) Normal viewing; avoid worn end; consistent decimals — any two [2].
12. LHS $MLT^{-2}$ [1]; RHS $M\cdot L^2T^{-2}/L = MLT^{-2}$ [2]; equal → consistent [1].
    Uses: check equations, derive relations, get units [any two, 2].
13. (a) Accuracy = closeness to true; precision = repeatability; tight-off-centre = precise not
    accurate [4]. (b) $A = 156\,cm^2$ [1]; % = 0.64+1.0 = 1.64% [2]; abs ≈ $2.6\,cm^2$ [1];
    $(156\pm3)\,cm^2$ [1].
14. (a) $72/3.6 = 20\,m/s$ [2]. (b) $1200\,kg/m^3$ [2]. (c) Gas ratios need absolute zero base;
    °C shifts origin, ratios break [2].
15. Close jaws, record zero [2]; sleeve + thimble×LC [2]; subtract/add zero [2];
    precautions: ratchet light touch, normal view / repeat [2].
16. ampere.
17. $1.6\times10^{-19}$.
18. $ML^2T^{-3}$.

## 11. Misconception Clinic (8+ Rows)

| Mistake | Why it happens | Fix + exam-safe habit |
|---|---|---|
| cm³→m³ with ×10⁻² | Linear thinking | Cube it: ×10⁻⁶; write $(10^{-2})^3$ every time |
| °C into gas ratio | Forgets absolute zero | +273 FIRST, then ratio; box the K step |
| Mid-working rounding | Calculator laziness | Keep 3–4 s.f. till end; round once |
| Zero-error sign flip | Memory slip | +ve subtract, −ve add; write rule before numbers |
| Parallax viewing | Rushing | Eye normal; head to scale level |
| Vernier vs micrometer LC swap | Factor-10 blur | Vernier 0.01 cm, micro 0.01 mm; chant pair |
| s.f. overkill (8 digits) | Calculator dump | Final to least precise input (2–3 s.f.) |
| Systematic vs random swap | Vague reading | Systematic = one-way (recalibrate); random = scatter (average) |
| Unit missing in answer | Focus on number | Number + unit or zero; circle unit check |
| Adding % errors for sum | Rule confusion | Sums → absolute; products → %; power → ×n |

## 12. Formula Sheet (Tear-Off Memory)

- $\rho = m/V$; $RD = \rho/\rho_{water}$; $1\,g/cm^3 = 1000\,kg/m^3$.
- $[v]=LT^{-1}$, $[a]=LT^{-2}$, $[F]=MLT^{-2}$, $[W]=ML^2T^{-2}$,
  $[P]=ML^2T^{-3}$, $[p]=ML^{-1}T^{-2}$, $[p_{mom}]=MLT^{-1}$.
- $LC_{vernier} = 0.1\,mm = 0.01\,cm$; Reading $= MSR + n\cdot LC \mp$ zero.
- $LC_{micro} = 0.01\,mm = 0.001\,cm$; same reading formula.
- $\%\text{error} = \Delta x/x \times 100\%$; sum → Δ add; product → % add; $x^n$ → ×n.
- km/h → m/s ÷3.6; m/s → km/h ×3.6; $T_K = T_C + 273$; $1\,kWh = 3.6\times10^6\,J$.

## 13. Checklist + Next

**Checklist — tick before leaving:**

- ☐ 5+ base units + symbols from memory
- ☐ Prefix ladder both directions in <15 s
- ☐ 8 dimension formulae + 3 same-dimension pairs
- ☐ Vernier + micrometer LC + zero-sign rule
- ☐ Error types + combination rules + s.f. habit
- ☐ 6 worked examples redone closed-book
- ☐ 18 practice attempted, answers checked with steps

**Next:** → phy-02-scalars-vectors (adding arrows with parallelogram law;
dimensions tell you WHAT, vectors tell you WHICH WAY).
