---
topic_id: phy-06-work-energy-power
title: Work, Energy and Power
formulas:
  - "W = Fd\\cos\\theta"
  - "KE = \\tfrac{1}{2}mv^2"
  - "PE = mgh"
  - "P = W/t = Fv"
  - "efficiency = P_{out}/P_{in} \\times 100\\%"
prerequisites:
  - phy-03-linear-motion (v, a, s)
  - phy-05-newton-laws-friction (F, mg, friction)
outcomes:
  - Compute work on slopes/inclines with cos-theta
  - Apply KE/PE interconversion and conservation with drops
  - Solve power/efficiency (engine, pump, PHCN bills)
---

# phy-06 — Work, Energy and Power

## 1. Hook — Pushing Danfo That Won't Move vs Climbing Idanre Hills

You push a broken danfo with all strength — it doesn't budge. Physics says you did
ZERO work (no displacement). You carry a bag of cement up Idanre Hills steps slowly:
same height, same $mgh$, whatever the path. Your prepaid meter spins fast when the
hotplate (2 kW) runs, slow for LED (10 W) — power is how fast energy flows.
This chapter converts forces into energy currency and bills it.

JAMB: 2–3 yearly (work by angled force, $mgh$ vs $\tfrac{1}{2}mv^2$, $P = Fv$,
efficiency). WAEC Paper 2: conservation proofs + inclined work + pump/engine numbers.
Paper 3: spring $F$-$e$ area (= stored energy) and $P = IV$ electrical analogue.

**After this lesson:** $W = Fd\cos\theta$ with correct θ, $KE$/$PE$/elastic forms,
conservation drops ($v = \sqrt{2gh}$), $P = Fv$ + efficiency chains.

## 2. Nigerian Real World

- **Danfo no-move.** 500 N push, 0 m → $W = 0$. Sweat ≠ work. WAEC traps "a man pushes
  a wall" — zero.
- **Idanre Hills climb.** 70 kg climber up 300 m: $PE = 70(10)(300) = 210\,kJ$,
  path-independent. Steps zigzag or straight — same $h$.
- **Borehole pump.** Lifts 100 L ($100$ kg) up 20 m in 50 s: $W = 20\,kJ$,
  $P = 400$ W output; 500 W input → 80% efficiency. Pump ratings are this division.
- **NEPA bill.** 2 kW hotplate 3 h = 6 kWh $= 2.16\times10^7$ J. LED 10 W same time
  = 0.03 kWh. Power × time is money.
- **Okada brake heat.** KE $\tfrac{1}{2}mv^2$ → heat in pads/discs. Double speed → 4× heat,
  4× distance. Speed kills via $v^2$.
- **Harmattan bow (archery festival).** Drawn bow stores $\tfrac{1}{2}ke^2$; release →
  arrow KE. Same area under $F$-$e$ line as spring practical.
- **Danfo engine power.** Pulls 2000 N at 15 m/s: $P = Fv = 30$ kW. Uphill needs more
  $F$ (component) → driver gears down for same $P$.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Work | joule | W | Push × road moved | $Fd\cos\theta$; scalar; zero if no $d$ or $\perp$ |
| Joule | J | — | One newton-metre | $1\,\mathrm{J} = 1\,\mathrm{N\cdot m}$ |
| Kinetic energy | J | KE | Motion money | $\tfrac{1}{2}mv^2$; zero if $v = 0$ |
| Potential (grav) | J | PE | Height savings | $mgh$; datum-dependent; path-independent |
| Elastic PE | J | $E_e$ | Stretched-bow savings | $\tfrac{1}{2}ke^2$ = area under $F$-$e$ |
| Chemical/nuclear | J | — | Fuel/battery savings | Converted via engine/reactor |
| Conservation | — | — | No free lunch | Closed-system total constant; transforms only |
| Power | watt | P | How fast money spent | $W/t = Fv$; $1\,\mathrm{W} = 1\,\mathrm{J/s}$ |
| Horsepower | hp | — | Engine bragging | $1\,\mathrm{hp} \approx 746\,\mathrm{W}$ |
| Efficiency | % | η/eff | What survives | $P_{out}/P_{in}\times100\%$; <100% always |
| Machine (lever etc.) | — | MA/VR | Force multiplier | MA $= load/effort$; VR $= effort\,dist/load\,dist$ |
| Spring constant | N/m | k | Stiffness | $F = ke$ (Hooke, elastic limit) |
| Datum | m level | — | Zero-height choice | Reference for $h$; differences matter |

Work/energy scalars — direction only via θ in $W = Fd\cos\theta$.
Perpendicular ($\theta = 90°$) → zero work (carrying load horizontally, satellite circle).

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Work $W = Fd\cos\theta$

Constant force $F$ moves body $d$; only parallel component works:

$$ W = (F\cos\theta)\,d = Fd\cos\theta $$

Units $\mathrm{N\cdot m} = \mathrm{J}$ ✓. Cases: θ = 0° → $Fd$ max;
θ = 90° → 0 (normal, centripetal, carrying bucket level);
θ = 180° → $-Fd$ (friction/braking removes energy).
Variable force → area under $F$-$d$ graph. Lift at constant $v$: work $= mgh$
(net zero, but you supply $mgh$ against gravity).

Dimensions: $[F][d] = \mathrm{MLT^{-2}\cdot L} = \mathrm{ML^2T^{-2}}$ ✓.

### 4.2 Kinetic energy $KE = \tfrac{1}{2}mv^2$

Work to accelerate $m$ from rest to $v$ with net $F = ma$ over $s$:
$v^2 = 2as \Rightarrow s = v^2/2a$. Then:

$$ W = Fs = (ma)\left(\frac{v^2}{2a}\right) = \tfrac{1}{2}mv^2 $$

Units $\mathrm{kg\cdot m^2/s^2} = \mathrm{J}$ ✓. General: work-energy theorem
$W_{net} = \Delta KE = \tfrac{1}{2}mv^2 - \tfrac{1}{2}mu^2$.
Braking: $Fs = \tfrac{1}{2}mu^2$ → $s = u^2/2(F/m)$ — the $v^2$ stopping law.
Double $v$ → 4× KE → 4× heat/distance.

### 4.3 Gravitational $PE = mgh$

Lift $m$ height $h$ at steady speed: force $mg$ up, distance $h$:

$$ W = mgh \;\Rightarrow\; PE = mgh $$

Units ✓. Datum arbitrary (ground, table, sea level) — only $\Delta h$ counts.
Path-independent: slope length longer but force component smaller ($mg\sin\theta \times l = mgh$).
Falling converts $mgh \to \tfrac{1}{2}mv^2$: impact $v = \sqrt{2gh}$ (mass cancels!).

$$ mgh = \tfrac{1}{2}mv^2 \;\Rightarrow\; v = \sqrt{2gh} $$

10 m drop → $\sqrt{200} \approx 14.1$ m/s. Feather vs stone same in vacuum.

### 4.4 Elastic $E = \tfrac{1}{2}ke^2$ (Hooke area)

$F = ke$ line from 0 to $e$; area triangle:

$$ E = \tfrac{1}{2}\times\text{base}\times\text{height} = \tfrac{1}{2}e(ke) = \tfrac{1}{2}ke^2 $$

Units $\mathrm{(N/m)\cdot m^2} = \mathrm{N\cdot m} = \mathrm{J}$ ✓.
Valid within elastic limit; beyond → permanent set, area bigger than recoverable.
Paper 3 spring: plot $F$ vs $e$, slope $= k$, area to any $e$ = stored energy.

### 4.5 Power $P = W/t = Fv$

$$ P = \frac{W}{t},\qquad P = \frac{Fd}{t} = Fv\ (\text{constant }F\parallel v) $$

Units $\mathrm{J/s} = \mathrm{W}$ ✓. General $P = Fv\cos\theta$.
Pump lifting $Q$ kg/s height $h$: $P = (Q/t)gh$ (mass flow × $gh$).
Engine at speed $v$ against drag $F$: needs $P = Fv$ just to cruise.
$kWh = 3.6\times10^6$ J bridge to NEPA bills.

### 4.6 Efficiency + machines

$$ \eta = \frac{\text{useful out}}{\text{total in}}\times100\%
= \frac{P_{out}}{P_{in}}\times100\% = \frac{MA}{VR}\times100\% $$

Always <100% (friction/heat/sound leaks). MA $= load/effort$,
VR $= effort\,dist/load\,dist$. Ideal (frictionless) MA = VR.
Example: pump 400 W out / 500 W in = 80%. Motor 70% + pump 80% chain: $0.7\times0.8 = 56\%$.

Conservation statement (WAEC wording): "Energy can neither be created nor destroyed,
only transformed from one form to another." Losses = heat/sound, still energy —
total conserved. Pendulum $mgh \leftrightarrow \tfrac{1}{2}mv^2$ demo; max $v$ at bottom
$v = \sqrt{2gh}$.

## 5. Graph Reading + Practical Setup

**Work graphs:** $F$-$d$: area = work (rectangle constant $F$, triangle Hooke,
count squares variable). $P$-$t$: area = energy billed. $v$-$t$ area → $s$ → $W = Fs$
(links phy-03).

**Spring practical (energy + $k$):**

Apparatus: helical spring, stand, slotted masses, metre rule, pointer.

1. Record unloaded pointer $l_0$.
2. Add masses stepwise (e.g., 50 g), record $l$, $e = l-l_0$, $F = mg$.
3. Table $F/\mathrm{N}$, $e/\mathrm{m}$; plot $F$ vs $e$ through origin; slope $= k$.
4. Energy to extension $e$: area $\tfrac{1}{2}Fe = \tfrac{1}{2}ke^2$.
5. Precautions: don't exceed elastic limit (check unloading returns), eye normal,
   spring vertical/no oscillation when reading, repeat + mean, zero $l_0$ each set.

Marks: Hooke statement [1], table [2], plot + slope [3], energy area [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Angled work [4 marks]

Push 100 N at 60° to horizontal moves crate 5 m. Work?

**Solution:** $W = Fd\cos\theta$ [1]; $= 100(5)(0.5) = 250$ [2]; J [1].
Vertical component does nothing (⊥ $d$).

### Example 2 — JAMB $mgh \to v$ [5 marks]

10 kg stone drops 20 m ($g = 10$). Impact $v$? KE at ground?

**Solution:** $PE_{lost} = 10(10)(20) = 2000$ J [2]; $= KE_{gain}$ [1];
$v = \sqrt{2(10)(20)} = 20\,\mathrm{m/s}$ [2: formula 1, value 1].
Mass cancels — 5 kg gives same $v$, half KE.

### Example 3 — Slope work + friction [8 marks]

40 kg box pushed 10 m up 30° smooth incline. Work by pusher? If $\mu = 0.1$, extra?

**Solution:**

- Height $h = 10\sin30° = 5$ m [1]; $W = mgh = 40(10)(5) = 2000$ J [3].
- Friction $= \mu mg\cos30 = 0.1(400)(0.866) = 34.6$ N [2]; extra $= 34.6(10) = 346$ J [1]; total $2346$ J [1].

### Example 4 — Power $P = Fv$ + kWh [7 marks]

Engine pulls 1500 N at 20 m/s. Power? Energy in 30 min? Cost at ₦70/kWh?

**Solution:**

- $P = 1500(20) = 30\,000\,\mathrm{W} = 30$ kW [3].
- $E = 30(0.5) = 15$ kWh [2]; cost $15(70) = ₦1050$ [2].
- In joules: $15(3.6\times10^6) = 5.4\times10^7$ J.

### Example 5 — Pump efficiency [8 marks]

Pump lifts 200 kg water 15 m in 60 s, motor input 800 W. Find useful $P$, efficiency.

**Solution:**

- $W = 200(10)(15) = 30\,000$ J [2]; $P_{out} = 30\,000/60 = 500$ W [2].
- $\eta = 500/800\times100 = 62.5\%$ [3: formula 1, subst 1, value 1]; % stated [1].
- Loss 300 W → heat/sound.

### Example 6 — Spring energy + pendulum $v$ [9 marks]

(a) $k = 200\,\mathrm{N/m}}$, $e = 0.10$ m. Stored? (b) 2 kg bob swings from 1.25 m above
lowest. Max $v$ ($g = 10$)?

**Solution:**

- (a) $E = \tfrac{1}{2}(200)(0.01) = 1.0$ J [3].
- (b) $v = \sqrt{2gh} = \sqrt{2(10)(1.25)} = \sqrt{25} = 5\,\mathrm{m/s}$ [4: formula 1,
  subst 1, arithmetic 1, unit 1]; at lowest point [1]; KE $= 25$ J check [1].

## 7. Diagrams (3)

```diagram
{"title": "Work angle + slope mgh", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "arrow", "from": [150, 300], "to": [450, 300], "label": "d horizontal"}, {"type": "arrow", "from": [150, 300], "to": [350, 180], "label": "F at theta: Fcos works"}, {"type": "box", "x": 600, "y": 320, "w": 250, "h": 50, "label": "slope l, height h=l sin"}, {"type": "arrow", "from": [725, 320], "to": [725, 200], "label": "mgh path-free"}]}
```

*Caption: Only $F\cos\theta$ along $d$ works. Slope: longer push, smaller force,
same $mgh$. Vertical lift vs incline — energy equal, effort differs (machine).*
**Label this for marks:** θ, $F\cos\theta$ vs $F\sin\theta$, $h$ vertical bracket.

```diagram
{"title": "F-e area + pendulum swap", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "axes", "origin": [120, 350], "x_end": [450, 350], "y_end": [120, 100], "label": "e vs F: area=1/2ke2"}, {"type": "arrow", "from": [120, 350], "to": [400, 150], "label": "Hooke line slope=k"}, {"type": "circle", "x": 700, "y": 150, "r": 20, "label": "bob top PE"}, {"type": "arrow", "from": [700, 170], "to": [700, 350], "label": "fall: PE->KE, vmax bottom"}]}
```

*Caption: Triangle under Hooke = stored energy. Pendulum top $mgh$, bottom
$\tfrac{1}{2}mv^2$; $v_{max} = \sqrt{2gh}$ independent of mass/string.*
**Label this for marks:** slope $k$, shaded triangle, top/bottom energy tags.

```diagram
{"title": "Power chain + efficiency", "canvas": {"width": 1000, "height": 350}, "primitives": [{"type": "box", "x": 80, "y": 150, "w": 200, "h": 80, "label": "motor in 800W"}, {"type": "arrow", "from": [280, 190], "to": [420, 190], "label": "loss heat"}, {"type": "box", "x": 420, "y": 150, "w": 200, "h": 80, "label": "pump out 500W"}, {"type": "box", "x": 660, "y": 150, "w": 200, "h": 80, "label": "water mgh"}]}
```

*Caption: Chain multiplies: $0.7\times0.8 = 0.56$. Bills charge input, work uses
output — efficiency is the gap. $P = Fv$ for engines, $P = (m/t)gh$ for pumps.*
**Label this for marks:** in/out arrows, % formula, loss branch.

## 8. Solved Demo

**WAEC theory (10 marks).** *State conservation of mechanical energy [2].
A 5 kg ball drops 10 m ($g = 10$). Find PE lost, impact $v$, and explain why mass
cancels [8].*

Model: statement [2]. $PE = 5(10)(10) = 500$ J [3]. $v = \sqrt{2gh} = \sqrt{200}
\approx 14.1$ m/s [3: formula 1, subst 1, value+unit 1]. Mass cancels since
$mgh = \tfrac{1}{2}mv^2$ divides $m$ [2]. Note air ignored; real $v$ slightly less.

**JAMB speed MCQ.** *A machine 80% efficient needs 1000 J out. Input?
A. 800 B. 1000 C. 1250 D. 1800 J.*

Log: out < in, so input > 1000 — A, B out immediately. $0.8 = 1000/in \Rightarrow
in = 1250$. **C in 15 s.** Trap A multiplies instead of dividing.

## 9. Practice (18)

**MCQ (10):**

1. 50 N at 60° moves 4 m. Work? A. 200 B. 100 C. 173 D. 0 J
2. Carrying 100 N load 10 m level. Work? A. 1000 B. 100 C. 0 D. 10 J
3. KE of 2 kg at 10 m/s? A. 20 B. 100 C. 200 D. 10 J
4. Same $h$, double mass → $v = \sqrt{2gh}$? A. double B. same C. half D. 4×
5. $P = Fv$: 2000 N at 15 m/s? A. 133 B. 30 kW C. 300 W D. 2015 W
6. Pump 600 W out / 750 W in → η? A. 80% B. 125% C. 75% D. 45%
7. Spring $k = 100$, $e = 0.2$ → stored? A. 20 B. 2 C. 10 D. 4 J
8. 1 kWh = ? A. 3600 J B. 3.6×10⁶ J C. 1000 J D. 60 J
9. Satellite circle, gravity work per orbit? A. max B. zero C. $mgh$ D. $mv^2$
10. MA/VR < 1 means? A. ideal B. losses C. perpetual D. error

**WAEC (5):**

11. Define work [2]. 200 N at 30° moves 10 m. Find $W$ [4]. When is work zero? [2]. Total [8].
12. 4 kg drops 45 m ($g=10$). Find PE lost [3], impact $v$ [3], KE at ground [2]. Total [8].
13. Engine 40 kW pulls at 25 m/s. Find force [4]. Fuel 100 kW in — efficiency? [3]. Total [7].
14. Spring $k = 150$, stretches 0.12 m. Find force [2] and stored energy [4]. Sketch $F$-$e$ [2]. Total [8].
15. Describe spring experiment for $k$ and stored energy, table + two precautions [8].

**Fill blank (3):**

16. Work done by force perpendicular to displacement is ______.
17. $1\,\mathrm{hp} \approx $ ______ W.
18. Efficiency $= $ ______ $/$ input × 100%.

## 10. Answer Key With Steps

1. **B** — $50(4)(0.5) = 100$.
2. **C** — 90° → cos 0.
3. **B** — $\tfrac{1}{2}(2)(100)$.
4. **B** — $m$ cancels.
5. **B** — $30\,000$.
6. **A** — $600/750$.
7. **B** — $\tfrac{1}{2}(100)(0.04) = 2$.
8. **B**.
9. **B** — ⊥ every instant.
10. **B** — friction leaks.
11. $Fd\cos\theta$ + joule [2]; $200(10)(0.866) = 1732$ J [4]; no $d$ or 90° [2].
12. $1800$ J [3]; $v = \sqrt{900} = 30$ m/s [3]; $1800$ J [2].
13. $F = 40\,000/25 = 1600$ N [4]; $40\%$ [3].
14. $F = 18$ N [2]; $E = \tfrac{1}{2}(18)(0.12) = 1.08$ J [4: area/formula 2, value 2]; line + shaded triangle [2].
15. $l_0$, stepwise masses, $F$ vs $e$, slope $k$ [4]; area energy [2]; vertical/no-overstretch/normal view [2].
16. zero.
17. 746.
18. useful output (energy/power).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Sweat = work | Effort blur | No $d$ → 0; write $d = 0$ line |
| Carrying work $= mgd$ | Vertical confusion | Level carry ⊥ weight → 0; lifting counts |
| $v = \sqrt{2gh}$ with mass | KE fear | $m$ divides out; heavier = more KE, same $v$ |
| Power = force | Rate drop | $P = Fv$; parked engine force, zero power |
| η > 100% | Division flip | Out/in; out < in always |
| Moment N·m = joule work | Unit mirage | Same dims, different concept; no $d$ in moment |
| Path changes $mgh$ | Slope illusion | Only $h$; longer slope = smaller force |
| Spring beyond limit | Hooke overreach | Check return; area valid elastic only |
| kWh as power | Bill misread | kWh energy; kW power; ×3.6M to J |
| $F_c$ does work | Circle confusion | ⊥ $v$ → 0 work, speed constant |

## 12. Formula Sheet

- $W = Fd\cos\theta$; $KE = \tfrac{1}{2}mv^2$; $PE = mgh$; $E_e = \tfrac{1}{2}ke^2$.
- $W_{net} = \Delta KE$; $v = \sqrt{2gh}$ (drop); $F = ke$.
- $P = W/t = Fv$; pump $P = (m/t)gh$; $1\,kWh = 3.6\times10^6$ J; $1\,hp = 746$ W.
- $\eta = out/in\times100\% = MA/VR\times100\%$.

## 13. Checklist + Next

- ☐ $W$ with θ + zero cases stated
- ☐ $KE$/$PE$/$E_e$ derived + interconvert
- ☐ $v = \sqrt{2gh}$ + stopping $v^2$ law
- ☐ $P = Fv$ + pump + kWh billing
- ☐ Efficiency chain + spring area

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. 60 N at 90° moves 5 m. Work? → $0$ (cos 90 = 0).
2. 3 kg at 4 m/s. KE? → $\tfrac{1}{2}(3)(16) = 24$ J.
3. Lift 10 kg 2 m ($g=10$). PE? → $200$ J.
4. $k = 400$, $e = 0.05$. Stored? → $\tfrac{1}{2}(400)(0.0025) = 0.5$ J.
5. $P$ for 500 J in 25 s? → $20$ W.
6. Engine 800 N at 25 m/s. $P$? → $20$ kW.
7. 1.5 kW 4 h in kWh? → $6$ kWh $= 2.16\times10^7$ J.
8. Pump 300 W out / 500 W in. η? → $60\%$.
9. Double $v$: KE ×? → $4\times$ (also 4× braking distance).
10. Satellite circle: gravity work per orbit? → $0$ (⊥ motion).

## Appendix B — WAEC Wording Bank (Copy These Sentences)

- "Work is the product of force and displacement in the direction of the force,
  $W = Fd\cos\theta$; no displacement or perpendicular force gives zero work."
- "Mechanical energy is conserved in the absence of non-conservative work;
  $mgh$ at the top converts fully to $\tfrac{1}{2}mv^2$ at the bottom, so
  $v = \sqrt{2gh}$ independent of mass or path."
- "Power is the rate of doing work, $P = W/t = Fv$; efficiency is useful output
  over total input times 100%, always below 100% because of friction, heat and sound."
- Practical closer: "I ensured the spring was not overstretched beyond its elastic limit,
  read the pointer normally to avoid parallax, and repeated readings to obtain the mean
  extension before computing the area $\tfrac{1}{2}Fe$ as stored energy."

**Next:** → phy-07-pressure-fluids (force spread over area; floating vs sinking).
