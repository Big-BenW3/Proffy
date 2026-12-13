---
topic_id: phy-14-current-circuits
title: Current, Circuits and Electrical Energy
formulas:
  - "I = Q/t,\\ V = W/Q"
  - "V = IR,\\ R = \\rho l/A"
  - "P = IV = I^2R = V^2/R"
  - "E = V + Ir\\ (terminal)"
  - "series R = \\Sigma R_i,\\ parallel 1/R = \\Sigma 1/R_i"
prerequisites:
  - phy-13-electrostatics-fields (V, Q, eV)
  - phy-06-work-energy-power (P, kWh bills)
outcomes:
  - Apply V = IR with series/parallel reduction in 60 s
  - Solve resistivity, emf/internal r and E = V+Ir
  - Cost kWh, fuse and meter (shunt/multiplier) questions
---

# phy-14 — Current, Circuits and Electrical Energy

## 1. Hook — PHCN Bill, Danfo Battery, Harmattan Static vs Current

NEPA bill counts kilowatt-hours — current doing work over time ($E = Pt = IVt$).
Danfo won't start: battery 12 V reads 8 V cranking — internal resistance $r$ eats volts
($V = E-Ir$). Harmattan shock is static (parked charge); socket current is flowing charge
($I = Q/t$). Resistors throttle it ($V = IR$), wires resist by $\rho l/A$, meters tap it.

JAMB: series/parallel $R$, $P = IV$ variants, $E = Pt$ cost, $V = E-Ir$ drop.
WAEC Paper 2: network reduction, resistivity, potentiometer/metre-bridge $R$,
heating $I^2Rt$ + fuse choice. Paper 3: Ohm $V$-$I$ slope $= R$, $E$+$r$ from $V$-$I$ intercept.

**After this lesson:** $I$/$V$ definitions, Ohm + $\rho$, $P$ trio, series∥parallel flip
(opposite of capacitors!), $E$/$r$ terminal logic, kWh billing.

## 2. Nigerian Real World

- **PHCN prepaid (6 kWh/day).** 2 kW hotplate 3 h = 6 kWh @₦70 = ₦420. LED 10 W same time
  = 0.03 kWh. Bills multiply $P\times t$; check meter $I$-$V$ drift.
- **Danfo battery crank.** $E = 12.6$ V open, $r = 0.02$ Ω; crank 200 A → drop $4$ V →
  terminal $8.6$ V. Dim lights + slow crank = sulphated (high $r$).
- **Borehole pump wire.** Long thin extension ($\rho l/A$ big) sags volts ($IR$),
  pump hums hot ($I^2R$) — use thick short copper. Aluminium cheaper, $\rho$ higher.
- **Harmattan vs socket.** Comb shock ~µJ static; 220 V mains sustained kW — fuse/breaker
  + earth save lives. Never bypass fuse with nail.
- **Phone charger (5 V, 2 A).** $P = 10$ W; 3 h = 30 Wh. Fast-charge 65 W = higher $IV$.
  Cable thin → hot ($I^2R$).
- **Market generator sharing.** Two 100 W bulbs series on 220 V: each ~55 V dim
  ($R$ divides $V$); parallel each 220 V bright ($V$ same). Wiring choice visible.
- **NEPA step-down.** 33 kV → 220 V transformer; high-$V$ low-$I$ transmission cuts
  $I^2R$ loss ($P = VI$ const → thin wires).

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Current | ampere | I | Flow rate of charge | $Q/t$; conventional + to − (electrons − opposite) |
| Voltage/p.d. | volt | V | Push per coulomb | $W/Q$; across component |
| emf | volt | E/ε | Battery total push | Open-terminal $V$; chemical work per $Q$ |
| Internal r | ohm | r | Battery hidden drag | $V = E-Ir$ under load; short $I = E/r$ |
| Resistance | ohm | R | Throttle | $V/I$; opposes $I$; heat $I^2R$ |
| Resistivity | Ω·m | ρ | Material stubbornness | $R = \rho l/A$; copper $1.7\times10^{-8}$, nichrome $10^{-6}$ |
| Conductance | siemens | G | Ease | $1/R$ |
| Ohmic/non-ohmic | — | — | Straight vs bent $V$-$I$ | Metal (Ohm) vs filament/diode/gas (bend) |
| Series/parallel | Ω | — | Chain vs split | Series $I$ same ($R$ sum); parallel $V$ same ($1/R$ sum) |
| Power | watt | P | Work rate | $IV = I^2R = V^2/R$ |
| Energy/bill | joule/kWh | E | Meter count | $Pt = IVt$; $1\,kWh = 3.6\times10^6$ J |
| Fuse/breaker | A rating | — | Sacrificial guard | Melts at $I^2R$ over rating; choose ~125% load |
| Shunt/multiplier | Ω | — | Meter range setter | Shunt ∥ galvanometer (ammeter); multiplier series (voltmeter) |
| Potentiometer | — | — | Null voltmeter | No-draw $E$ compare; $E \propto l$ balance |
| Kirchhoff | — | — | Junction/loop account | Σ$I_{in}$ = Σ$I_{out}$; Σ$V$ = 0 round loop |

Conventional $I$ +→−; electron flow −→+. Ammeter series (low $R$), voltmeter parallel (high $R$).

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 $I = Q/t$, $V = W/Q$ → $P = IV$

$$ I = \frac{Q}{t},\qquad V = \frac{W}{Q} $$

Units $\mathrm{C/s} = \mathrm{A}$, $\mathrm{J/C} = \mathrm{V}$ ✓.
Power: $P = W/t = (VQ)/t = VI$. Variants $P = I^2R = V^2/R$ via $V = IR$.
Electron count: 1 A = $6.25\times10^{18}$ e/s.

### 4.2 Ohm $V = IR$ + resistivity $R = \rho l/A$

Metal at const $T$: $V \propto I$ (straight origin, slope $R$):

$$ V = IR,\qquad R = \rho\frac{l}{A} $$

Units $\mathrm{V/A} = \mathrm{Ω}$, $\mathrm{Ω\cdot m}$ ✓.
Long thin → big $R$ (fuse wire, heater nichrome); short thick → small (mains copper).
$R_T = R_0(1+\alpha\Delta T)$ (filament rises with $T$ — non-ohmic bend).
 Conductors (small ρ), insulators (huge), semiconductors (middle, $T$-sensitive).

### 4.3 Series vs parallel (opposite of capacitors!)

Series (chain, same $I$; $V$ adds):

$$ R = R_1+R_2+\dots,\qquad V_i = IR_i $$

Biggest eats most $V$. Parallel (split, same $V$; $I$ adds):

$$ \frac{1}{R} = \frac{1}{R_1}+\frac{1}{R_2}+\dots,\qquad I_i = V/R_i $$

Two: $R = R_1R_2/(R_1+R_2)$. Equal $n$: $R/n$. $R$ below smallest branch.
Short flips: series $V$ divides (dim bulbs), parallel $I$ divides $1/R$.

### 4.4 Power/heat $E = Pt = I^2Rt = V^2t/R$ + kWh

$$ P = IV = I^2R = \frac{V^2}{R},\qquad E = Pt $$

Filibuster: series $P$ divides $1/R$? Use $I^2R$ (same $I$); parallel use $V^2/R$ (same $V$).
Fuse: $I_{rate} \approx 1.25\times I_{load}$; heater $R = V^2/P$ (2 kW 220 V → $24.2$ Ω).
Bill: $E_{kWh} = P_{kW}\times t_h$; cost $= E\times$ tariff. $1\,kWh = 3.6$ MJ.

### 4.5 emf + internal $V = E-Ir$ (terminal sag)

Chemical $E$ pushes, internal $r$ drops $Ir$:

$$ V_{terminal} = E - Ir,\qquad I = \frac{E}{R+r} $$

Open ($I = 0$): $V = E$. Short ($R = 0$): $I = E/r$ huge. Two cells: series $E$ adds
(aiding) / subtracts (opposing); parallel same-$E$ shares load.
$V$-$I$ plot: intercept $E$, slope $-r$. WAEC $E$+$r$ practical reads exactly this.

### 4.6 Meters, bridges, potentiometer (awareness + $R$ hunts)

Galvanometer → ammeter: shunt $R_s = (I_gR_g)/(I-I_g)$ parallel (tiny).
→ voltmeter: multiplier $R_m = (V/I_g)-R_g$ series (huge).
Metre bridge: $R_1/R_2 = l_1/l_2$ (null $G$). Potentiometer: $E_1/E_2 = l_1/l_2$
(null draws no $I$ — true $E$ unlike voltmeter). Jockey light touch; uniform wire.

## 5. Graph Reading + Practical Setup

**$V$-$I$ shapes:** metal straight (Ohm, slope $R$); filament bends flat ($R$ rises with $T$);
diode one-way knee; thermistor NTC falls. $V$ vs $I$ slope $= R$; $I$ vs $V$ slope $= 1/R$.
$P$ vs $I^2$ straight slope $R$.

**Ohm + $E$/$r$ practical (Paper 3 core):**

Circuit: cell → switch → rheostat → ammeter (series) + voltmeter across $R$/cell.
Vary rheostat 5× ($I$, $V$ pairs).

1. Table $I/\mathrm{A}$, $V/\mathrm{V}$; heads quantity/unit.
2. Plot $V$ vs $I$: Ohm → origin line, slope $R$; cell-loaded → intercept $E$, slope $-r$.
3. Big triangle (≥½ line) for slope; units Ω/V/A.
4. Precautions: tight clean terminals (contact $R$), open switch between reads (heat drift),
   parallax-free, zero-check meters, correct polarity, jockey light (bridge).

Marks: circuit [1], table [2], plot [2], slope + $R$/$E$/$r$ [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy Ohm + power trio [5 marks]

12 V across 4 Ω. Find $I$, $P$ three ways check.

**Solution:** $I = 12/4 = 3$ A [2]. $P = 36$ W via $IV = 36$, $I^2R = 9(4) = 36$,
$V^2/R = 144/4 = 36$ [3: any two + consistency].

### Example 2 — Series∥parallel reduction [7 marks]

2 Ω + (3 Ω ∥ 6 Ω). Total? Current from 12 V? Branch currents?

**Solution:** Parallel $= 3(6)/9 = 2$ Ω [2]; total $= 4$ Ω [1]; $I = 12/4 = 3$ A [2].
Parallel $V = 3(2) = 6$ V → $I_3 = 2$ A, $I_6 = 1$ A (ratio inverse $R$) [2].

### Example 3 — Resistivity wire choice [6 marks]

Copper ($\rho = 1.7\times10^{-8}$) 50 m, 1 mm². $R$? If aluminium $2.8\times10^{-8}$ same size?

**Solution:** $A = 1\times10^{-6}$ m² [1]; $R_{Cu} = 1.7e{-8}(50)/1e{-6} = 0.85$ Ω [2];
$R_{Al} = 1.40$ Ω [2]; copper lower loss [1].

### Example 4 — $E$/$r$ terminal sag [7 marks]

Cell $E = 12$ V, $r = 0.5$ Ω drives 3.5 Ω load. Find $I$, terminal $V$, lost power.

**Solution:** $I = 12/4.0 = 3.0$ A [2]; $V = 12-3(0.5) = 10.5$ V [3: formula 1, subst 1, value 1];
lost $= I^2r = 4.5$ W [2].

### Example 5 — kWh bill + fuse [7 marks]

2.5 kW cooker 2 h + 5×10 W LEDs 6 h. kWh? Cost @₦80? Fuse for cooker on 220 V?

**Solution:** $5.0 + 0.3 = 5.3$ kWh [3]. Cost $5.3(80) = ₦424$ [2].
$I = 2500/220 = 11.4$ A → 13 A fuse (~15 A commercial) [2].

### Example 6 — $V$-$I$ slope + meter range (practical style) [9 marks]

$V$-$I$ points (0.10 A, 1.5 V) to (0.50 A, 7.5 V). Find $R$. Galvanometer $100$ Ω, $1$ mA to $1$ A ammeter: shunt?

**Solution:** $R = (7.5-1.5)/(0.50-0.10) = 6.0/0.40 = 15$ Ω [4].
Shunt: $V_g = 0.1$ V; $I_s = 0.999$ A → $R_s = 0.1/0.999 \approx 0.10$ Ω parallel [5:
formula 2, subst 2, value 1].

## 7. Diagrams (3)

```diagram
{"title": "Series chain vs parallel split", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 120, "y": 180, "w": 350, "h": 80, "label": "series: I same, R adds, V splits IR"}, {"type": "box", "x": 550, "y": 180, "w": 350, "h": 80, "label": "parallel: V same, 1/R adds, I splits V/R"}]}
```

*Caption: Series biggest $R$ hogs $V$ ($P = I^2R$); parallel smallest hogs $I$
($P = V^2/R$). Capacitors do the opposite — flag the flip.*
**Label this for marks:** $I$/$V$ sameness, formulas, dim vs bright bulb note.

```diagram
{"title": "V-I lines + E-r intercept", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [120, 320], "x_end": [450, 320], "y_end": [120, 80], "label": "I vs V: slope=1/R; filament bends"}, {"type": "axes", "origin": [600, 320], "x_end": [900, 320], "y_end": [600, 80], "label": "V vs I cell: cut E, slope -r"}]}
```

*Caption: Metal straight; filament flattens (hot $R$). Cell line falls: open $E$,
short $E/r$. Big triangle, state units.*
**Label this for marks:** slope tags, $E$ intercept, $-r$ slope, bend reason.

```diagram
{"title": "Rho wire + meter taps", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 120, "y": 200, "w": 300, "h": 60, "label": "wire l/A: R=rho l/A"}, {"type": "box", "x": 550, "y": 180, "w": 150, "h": 100, "label": "A series low R"}, {"type": "box", "x": 750, "y": 180, "w": 150, "h": 100, "label": "V parallel high R"}]}
```

*Caption: Long thin = big $R$. Ammeter breaks line (series, tiny $R$);
voltmeter bridges (parallel, huge $R$). Reversed = blown fuse/wrong reading.*
**Label this for marks:** $l$/$A$ brackets, series vs bridge wiring.

## 8. Solved Demo

**WAEC theory (10 marks).** *State Ohm [2]. Two 6 Ω parallel + 4 Ω series on 12 V.
Find total, current, branch $V$ [6]. Why filament non-ohmic? [2].*

Model: $V\propto I$ const $T$ [2]. Parallel $3$ Ω [2]; total $7$ Ω [1]; $I = 1.71$ A [1];
series $V = 6.86$, parallel $5.14$ V [2]. Hot $R$ rises → bends [2].

**JAMB speed MCQ.** *2 kW heater 220 V. $R$?
A. 24.2 Ω B. 110 Ω C. 9.1 Ω D. 440 Ω.*

Log: $R = V^2/P = 48\,400/2000 = 24.2$. **A in 15 s.** Trap B $= V/I$ miscalc ($I = 9.1$ A).

## 9. Practice (18)

**MCQ (10):**

1. $I$ = ? A. $W/Q$ B. $Q/t$ C. $IR$ D. $QV$
2. 6 V across 3 Ω: $I$? A. 18 B. 2 C. 9 D. 0.5 A
3. 3 Ω + 3 Ω parallel? A. 6 B. 1.5 C. 3 D. 9 Ω
4. Same series? A. 1.5 B. 6 C. 3 D. 0.67 Ω
5. $P$ for 10 V, 2 A? A. 5 B. 20 C. 12 D. 0.2 W
6. 2 kW 3 h = ? A. 6 kWh B. 0.667 C. 2000 J D. 6 J
7. $E = 12$, $r = 1$, $R = 5$: $I$? A. 12 B. 2 C. 2.4 D. 1 A
8. Terminal then? A. 12 B. 10 C. 2 D. 14 V
9. Ammeter connects? A. parallel high B. series low C. either D. no wire
10. Filament $V$-$I$? A. straight B. bends flat C. zero D. vertical

**WAEC (5):**

11. Define $I$, $V$, $R$ with units [6]. 8 V drives 2 A. $R$? $P$? [3]. Total [9].
12. 4 Ω + (6 Ω∥3 Ω) on 10 V. Total? $I$? Parallel $V$? [6]. Branch $I$s? [2]. Total [8].
13. Wire 2 m, 0.5 mm², $\rho = 1.0\times10^{-6}$. Find $R$ [4]. Double $l$ + halve $A$ → ? [3]. Total [7].
14. Battery $E = 9$ V, $r = 0.5$ Ω, load 8.5 Ω. Find $I$, $V$, lost $P$ [6]. Open vs short? [2]. Total [8].
15. Describe Ohm $V$-$I$ practical for $R$, circuit + two precautions [8].

**Fill blank (3):**

16. $V = $ ______.
17. Parallel: $1/R = $ ______.
18. $1\,\mathrm{kWh} = $ ______ J.

## 10. Answer Key With Steps

1. **B**.
2. **B**.
3. **B** — half.
4. **B** — sum.
5. **B**.
6. **A**.
7. **B** — $12/6$.
8. **B** — $12-2$.
9. **B**.
10. **B** — hot $R$.
11. Defs + A/V/Ω [6]; $4$ Ω [1]; $16$ W [2: formula 1, value 1].
12. Parallel $2$ Ω [2]; total $6$ Ω [1]; $I = 1.67$ A [1]; $V_p = 3.33$ V [2]; branches $0.56$, $1.11$ A [2].
13. $A = 5\times10^{-7}$; $R = 1e{-6}(2)/5e{-7} = 4$ Ω [4]; ×4 → $16$ Ω [3].
14. $I = 9/9 = 1$ A [2]; $V = 8.5$ V [2]; $0.5$ W [2]; open $9$ V, short $18$ A [2].
15. Series A + parallel V + rheostat [3]; table $I$/$V$ [2]; slope $R$ [1]; tight/open-switch/zero any two [2].
16. $IR$.
17. $\Sigma1/R_i$.
18. $3.6\times10^6$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| $R$ series/parallel swap with $C$ | Cross-chapter | $R$: series sum; $C$: series $1/C$ — chant flip |
| $P$ wrong variant | Same-$I$ vs same-$V$ blind | Series $I^2R$, parallel $V^2/R$ |
| Terminal $= E$ loaded | $r$ forget | $V = E-Ir$; open only $= E$ |
| Ammeter parallel | Meter swap | A series tiny; V parallel huge |
| AC/DC electron drift myth | Speed confusion | Drift mm/s; signal ~$c$ field wave |
| kW vs kWh bill | Power/energy mix | kWh $= P\times t$; tariff on energy |
| Filament Ohmic | Line hope | Bends (hot $R$); state const-$T$ limit |
| Short $I = 0$ | Resistance flip | $R = 0$ → max $E/r$; open $I = 0$ |
| ρ unit Ω/m | Area drop | Ω·m; $R = \rho l/A$ |
| Fuse = exact load | Margin miss | ~125% + standard up; nail never |

## 12. Formula Sheet

- $I = Q/t$; $V = W/Q$; $V = IR$; $R = \rho l/A$.
- Series $R = \Sigma R_i$; parallel $1/R = \Sigma 1/R_i$ (two: product/sum).
- $P = IV = I^2R = V^2/R$; $E = Pt$; $1\,kWh = 3.6$ MJ.
- $V = E-Ir$; $I = E/(R+r)$; $V$-$I$ intercept $E$, slope $-r$.

## 13. Checklist + Next

- ☐ $V = IR$ + $\rho$ + units cold
- ☐ Reduction both ways <60 s
- ☐ $P$ trio picker (series vs parallel)
- ☐ $E$/$r$ sag + $V$-$I$ read
- ☐ kWh + fuse + meter wiring

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. 9 V across 3 Ω. $I$? → $3$ A; $P$? → $27$ W.
2. 4 Ω + 4 Ω series? → $8$ Ω; parallel? → $2$ Ω.
3. 3 kW 2 h? → $6$ kWh $= 2.16\times10^7$ J.
4. $E = 12$, $r = 2$, $R = 4$. $I$? → $2$ A; terminal? → $8$ V.
5. Ammeter: series or parallel? → Series, low $R$.
6. Voltmeter: series or parallel? → Parallel (bridging), high $R$.
7. Heater 1 kW 220 V. $R$? → $V^2/P = 48.4$ Ω.
8. Fuse for 2 kW 220 V ($I \approx 9.1$ A)? → $13$ A commercial (~125%).
9. $I$-$V$ slope (Ohmic $V$-$I$)? → $R$ ($\Delta V/\Delta I$).
10. Short vs open: $I$? → Short $E/r$ max; open $0$ ($V = E$).

## Appendix B — WAEC Wording Bank

- "Current $I = Q/t$ is charge flow per second and voltage $V = W/Q$ work per coulomb;
  Ohm's law $V = IR$ at constant temperature gives resistance, with $R = \rho l/A$."
- "Resistors in series add $R = \Sigma R_i$ (current same) and in parallel
  $1/R = \Sigma1/R_i$ (voltage same) — the opposite of capacitors."
- "Power $P = IV = I^2R = V^2/R$ and energy $E = Pt$ bills as kilowatt-hours
  ($1\,\mathrm{kWh} = 3.6\times10^6$ J); terminal voltage sags as $V = E-Ir$."
- Practical closer: "I connected the ammeter in series and voltmeter across the resistor
  with correct polarity, tightened clean terminals, opened the switch between readings
  to prevent heating drift, and used a large $V$-$I$ triangle to obtain $R$ as the slope."

## Appendix C — 5-Minute Recall (Say Aloud, No Notes)

1. $I = Q/$______; $V = W/$______.
2. Series $R$ ______; parallel $1/R$ ______.
3. Same-$I$ branch uses $P = $______; same-$V$ uses $P = $______.
4. Terminal $V = E$ ______ $Ir$.
5. $1\,\mathrm{kWh} = $ ______ J; fuse ≈ ______% of load.

*Answers: $t$, $Q$; sums, sums reciprocals; $I^2R$, $V^2/R$; minus; $3.6\times10^6$, 125.*

**Next:** → phy-15-magnetism-induction (currents make fields that make currents).
