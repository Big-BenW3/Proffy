---
topic_id: phy-15-magnetism-induction
title: Magnetism and Electromagnetic Induction
formulas:
  - "F = BIl\\sin\\theta"
  - "F = BQv\\sin\\theta"
  - "\\mathcal{E} = -N\\Delta\\Phi/\\Delta t"
  - "\\Phi = BA\\cos\\theta"
  - "V_p/V_s = N_p/N_s = I_s/I_p"
prerequisites:
  - phy-13-electrostatics-fields (fields, flux ideas)
  - phy-14-current-circuits (I, V, P, transformers load grid)
outcomes:
  - Apply Fleming LHR/RHR and BIl/BQv with direction
  - Use Faraday/Lenz to find magnitude and oppose direction
  - Solve transformer Vs/Ns/Is and transmission-loss questions
---

# phy-15 — Magnetism and Electromagnetic Induction

## 1. Hook — Danfo Speaker, NEPA Transformer Hum, Harmattan Compass

Danfo's speaker thumps — coil in magnet shaking air (motor effect, $F = BIl$).
NEPA's grey transformer hums — AC in, AC out, volts stepped ($V_p/V_s = N_p/N_s$).
A harmattan compass needles north — Earth is a giant magnet. Move a magnet near a coil
and the galvanometer kicks — induction ($\mathcal{E} = -N\Delta\Phi/\Delta t$).
Fields make currents make fields: the grid lives on this loop.

WAEC: домен/magnetisation, field patterns, Fleming rules, $F = BIl$ numbers,
Faraday/Lenz direction, transformer + power loss. JAMB: LHR vs RHR pick,
$V_p/V_s$ arithmetic, Lenz oppose verdict.

**After this lesson:** hand rules without hesitation, force magnitudes + directions,
induced emf size + Lenz sense, transformer + efficiency + transmission reasoning.

## 2. Nigerian Real World

- **Speaker (Owambe).** Audio $I$ in voice coil + ring magnet → $F = BIl$ vibrates cone.
  Bigger $BIl$ → louder. Reverse (mic) vibrates coil → induction.
- **NEPA transformer.** 33 kV/220 V: $N_p/N_s = 150$; hum = magnetostriction 100 Hz.
  Oil cools ($I^2R$ + eddy); Buchholz guards gas. Step-up at station, step-down street.
- **Compass (herdsman).** Dip needle follows Earth's ~30 µT; declination corrected on maps.
  Phone compass + GPS fuses same.
- **Bicycle dynamo / generator.** Wheel spins coil in magnet (or magnet in coil) —
  $12$ V lamp flickers with speed ($\mathcal{E} \propto N\!A\,\Delta B/\Delta t$).
  Faster = brighter (until regulator).
- **Induction cooker (Lekki kitchen).** AC coil → eddy currents in pot base ($P \propto f^2B^2$) —
  pot heats, glass stays cool. Needs ferromagnetic flat base.
- **Danfo starter motor.** Battery $I$ + field → commutator flips every half-turn (DC rotation);
  solenoid pinion engages flywheel. Fuse guards stall $I$.
- **Harmattan dust + TV static.** Charged dust deflected by speaker/magnet fringe ($BQv$) —
  colour purity rings on old CRTs corrected it.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Magnetic flux density | tesla | B | Field strength | $F/Il$; $1\,\mathrm{T} = 1\,\mathrm{N/A\cdot m}$ |
| Flux | weber | Φ | Field through loop | $BA\cos\theta$; change induces |
| Motor force | N | F | Coil push | $BIl\sin\theta$ (max ⊥) |
| Charge force | N | F | Beam bend | $BQv\sin\theta$; ⊥ $v$ (circle, no work) |
| Induced emf | V | ℰ/E | Motion-made voltage | $-N\Delta\Phi/\Delta t$ (Faraday + Lenz −) |
| Lenz's law | — | — | Oppose the change | Induced sense fights motion/ΔΦ (energy conserved) |
| Fleming LHR/RHR | — | — | Hand compasses | Left: motion ($F$, $B$, $I$); Right: induction (ℰ sense) |
| Maxwell screw/grip | — | — | Field direction | Thumb $I$ → curl $B$; straight wire circles |
| Domains | — | — | Mini-magnets | Aligned (magnetised) vs random (unmagnetised); steel keeps, iron loses |
| Solenoid/electromagnet | T inside | — | Coil magnet | $B \propto NI/l$; core boosts; off switch kills |
| Commutator/slipring | — | — | Flip vs collect | Split-ring DC motor (reverse each half); sliprings AC generator |
| Transformer | V/A | — | AC volt changer | $V_p/V_s = N_p/N_s = I_s/I_p$ (ideal); step-up $N_s>N_p$ |
| Efficiency | % | η | What survives | $P_s/P_p\times100\%$; eddy/hysteresis/$I^2R$ leaks |
| Eddy/hysteresis | — | — | Core waste heat | Laminate core (cut eddy), soft iron (narrow loop) |

Earth $B \approx 3\times10^{-5}$ T; fridge magnet ~5 mT; MRI 1.5 T.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 $F = BIl\sin\theta$ (motor effect)

Charge drift $I = nAvq$ in length $l$: total $N = nAl$ carriers each $qvB\sin\theta$:

$$ F = (nAl)(qvB\sin\theta) = B(nAvq)l\sin\theta = BIl\sin\theta $$

Units $\mathrm{T\cdot A\cdot m} = \mathrm{(N/A\cdot m)(A\cdot m)} = \mathrm{N}$ ✓.
Max ⊥ ($\sin90 = 1$), zero ∥. Direction: Fleming Left — Fore $F$, middle $B$ (N→S),
second $I$ (+→− conventional). DC motor $F$ pair both sides → torque; split-ring flips
$I$ each half to keep same turn.

### 4.2 $F = BQv\sin\theta$ (beam/belt)

Single charge $Q$ speed $v$:

$$ F = BQv\sin\theta $$

Units $\mathrm{T\cdot C\cdot m/s} = \mathrm{N}$ ✓. ⊥ $v$ always → circular/helix,
speed constant (no work, like $F_c$). Radius: $BQv = mv^2/r \Rightarrow r = mv/BQ$
(mass spec, cyclotron, CRT focus, aurora spiral, Hall probe).
Electron vs +ion curves opposite (sign). Neutral passes straight.

### 4.3 Flux $\Phi = BA\cos\theta$ + Faraday $\mathcal{E} = -N\Delta\Phi/\Delta t$

Flux through area $A$ normal angle $\theta$ to $B$:

$$ \Phi = BA\cos\theta $$

Units $\mathrm{T\cdot m^2} = \mathrm{Wb}$ ✓. Change by $B$/$A$/$\theta$ motion:
Faraday magnitude:

$$ |\mathcal{E}| = N\frac{\Delta\Phi}{\Delta t} $$

$N$ turns multiply (series loops). Faster swipe / stronger $B$ / bigger $A$ / more $N$ → bigger kick.
AC generator: $\Phi = BA\cos\omega t \Rightarrow \mathcal{E} = NBA\omega\sin\omega t$
(sine, max when plane ∥ $B$). Units $\mathrm{Wb/s} = \mathrm{V}$ ✓.

### 4.4 Lenz (−): oppose the change

$$ \mathcal{E} = -N\frac{\Delta\Phi}{\Delta t} $$

Minus = sense fights the change (energy conservation: free energy would self-drive).
North-in → coil face becomes North (repel); North-out → South (attract).
Drop magnet through copper tube: eddy drag brakes fall (terminal crawl).
WAEC direction questions: state pole-approach, induced pole, current (grip rule), galvanometer kick.

### 4.5 Transformer $V_p/V_s = N_p/N_s = I_s/I_p$

Same $\Delta\Phi/\Delta t$ links both coils: $\mathcal{E} \propto N$:

$$ \frac{V_p}{V_s} = \frac{N_p}{N_s},\qquad \frac{I_s}{I_p} = \frac{N_p}{N_s}\ (\text{ideal }P_p = P_s) $$

AC only (steady DC $\Delta\Phi = 0$ → no transfer, primary burns $I^2R$).
Step-up ($N_s>N_p$) for transmission: $P = VI$ const → high $V$ low $I$ → loss $I^2R$ ÷$N^2$.
Example 100× $V$ → loss ÷10 000. Step-down street → 220 V safe-ish.
Real $\eta = P_s/P_p\times100\%$ (95–99%); leaks: copper $I^2R$, eddy (laminate),
hysteresis (soft iron), flux leakage.

### 4.6 Magnetism: domains + patterns + Earth

Ferromagnets: domains align (stroke with magnet, DC solenoid insertion, hammer in field).
Steel (hard, keeps — permanent), soft iron (easy flip — cores/relays).
Demagnetise: heat past Curie, hammer random, AC decay.
Patterns: bar (loops N→S outside, S→N inside), two-like (null mid), unlike (straight bridge),
solenoid (bar-like), straight wire (concentric circles, grip rule).
Earth: geographic vs magnetic poles offset (declination); dip vertical at poles.

## 5. Graph Reading + Practical Setup

**Induction traces:** $\Phi$-$t$ sine → ℰ-$t$ cosine (derivative, 90° shift, ×$N\omega$).
CRO: bigger $f$ → more cycles + taller ($\mathcal{E} \propto f$); soft core → taller + phase lag.
Hysteresis loop area = heat per cycle (narrow = efficient).

**Search-coil / transformer practical:**

1. Primary AC + laminated core + secondary turns $N_s$; measure $V_s$ (meter/CRO).
2. Table $N_s$, $V_s$; plot $V_s$ vs $N_s$ straight, slope $V_p/N_p$.
3. Vary load $R_s$: $I_s$, $P_s = V_sI_s$; $\eta = P_s/P_p$.
4. Precautions: AC only, core closed (no air gap), tight coupling, correct AC meter range,
   no shorted secondary (overheat), eye normal, repeat + mean.

Marks: Faraday statement [1], Lenz sense [1], $V_p/V_s$ [1], $\eta$ [1], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Motor $F = BIl$ [5 marks]

Wire 0.2 m, 5 A ⊥ 0.4 T. $F$? Direction if $I$ east, $B$ north?

**Solution:** $F = 0.4(5)(0.2) = 0.4$ N [3]. LHR: $I$ east (second), $B$ north (middle) → $F$ up (fore) [2].

### Example 2 — Beam radius $r = mv/BQ$ [7 marks]

Proton ($m = 1.67\times10^{-27}$, $q = 1.6\times10^{-19}$) 2×10⁶ m/s ⊥ 0.5 T. $F$? $r$?

**Solution:** $F = 0.5(1.6e{-19})(2e6) = 1.6\times10^{-13}$ N [3].
$r = (1.67e{-27})(2e6)/1.6e{-13} = 3.34e{-21}/1.6e{-13} = 2.09\times10^{-8}$? Recompute:
$mv = 3.34\times10^{-21}$; $BQ = 0.8\times10^{-19} = 8\times10^{-20}$;
$r = 4.18\times10^{-2}$ m $= 4.2$ cm [4: formula 1, subst 1, value 1, unit 1].

### Example 3 — Faraday magnitude [6 marks]

Coil $N = 200$, $A = 0.01$ m², $B$ 0→0.5 T in 0.1 s (⊥). ℰ?

**Solution:** $\Delta\Phi = 0.5(0.01) = 0.005$ Wb [2]; ℰ $= 200(0.005)/0.1 = 10$ V [4].

### Example 4 — Lenz direction verdict [6 marks]

North pole pushed into coil. Induced face pole? Current (viewed from magnet)? Force on magnet?

**Solution:** Face → North (repel approach) [2]; viewed from magnet anticlockwise? North face = anticlockwise
when viewed from magnet side [2]; drag opposes push (must push harder — work → electrical) [2].

### Example 5 — Transformer + loss [8 marks]

Ideal 11 kV→220 V, $N_p = 5000$. Find $N_s$. Deliver 22 kW: $I_p$, $I_s$? Why step up?

**Solution:** $N_s = 5000(220/11\,000) = 100$ [3]. $I_s = 22\,000/220 = 100$ A [2];
$I_p = 22\,000/11\,000 = 2$ A [1]; high $V$ low $I$ → $I^2R$ tiny [2].

### Example 6 — Real efficiency + eddy fix [7 marks]

$P_p = 500$ W, $P_s = 475$ W. η? Two loss cuts?

**Solution:** η $= 95\%$ [2]. Laminate core (eddy) [2]; thick copper (cu loss) [1];
soft iron (hysteresis) / tight coupling (leakage) any second [2].

## 7. Diagrams (3)

```diagram
{"title": "Fleming hands + grip rule", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 100, "y": 150, "w": 250, "h": 150, "label": "Left: Fore F, middle B, second I"}, {"type": "box", "x": 400, "y": 150, "w": 250, "h": 150, "label": "Right: same, thumb motion/field"}, {"type": "circle", "x": 800, "y": 225, "r": 60, "label": "wire dot I: B circles anticlock"}]}
```

*Caption: Left predicts push (motor/$BIl$/$BQv$); Right predicts current (generator).
Grip: thumb $I$ → fingers $B$. Dot = out, cross = in.*
**Label this for marks:** finger tags, dot/cross, N→S $B$.

```diagram
{"title": "Flux change + Lenz oppose", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "arrow", "from": [150, 225], "to": [350, 225], "label": "N in: face N repels"}, {"type": "box", "x": 350, "y": 175, "w": 150, "h": 100, "label": "coil G kicks"}, {"type": "arrow", "from": [650, 225], "to": [500, 225], "label": "N out: face S attracts"}]}
```

*Caption: In → fight with like pole; out → hold with unlike.
Faster/stronger/more turns = bigger kick ($N\Delta\Phi/\Delta t$).*
**Label this for marks:** induced pole letters, $G$ kick side, oppose arrows.

```diagram
{"title": "Transformer + transmission", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 100, "y": 180, "w": 150, "h": 100, "label": "primary Np Vp"}, {"type": "box", "x": 350, "y": 180, "w": 80, "h": 100, "label": "core"}, {"type": "box", "x": 500, "y": 180, "w": 150, "h": 100, "label": "secondary Ns Vs"}, {"type": "arrow", "from": [650, 230], "to": [900, 230], "label": "high V low I: loss I2R tiny"}]}
```

*Caption: Shared $\Delta\Phi$ → volts per turn equal. Step-up station, step-down street.
AC only; DC steady gives no secondary (primary overheats).*
**Label this for marks:** $N_p$/$N_s$, $V_p$/$V_s$, $I$ inverse arrow.

## 8. Solved Demo

**WAEC theory (10 marks).** *State Faraday + Lenz [4]. A 100-turn coil area 0.02 m²,
$B$ ⊥ 0→0.4 T in 0.2 s. Find ℰ [4]. Why AC for transformers? [2].*

Model: $|\mathcal{E}| = N\Delta\Phi/\Delta t$ [2]; oppose/sense fights change [2].
$\Delta\Phi = 0.008$ [1]; ℰ $= 100(0.008)/0.2 = 4$ V [3]. Steady DC no $\Delta\Phi$ →
no transfer [2].

**JAMB speed MCQ.** *Transformer 220 V→22 V, $N_p = 1000$. $N_s$?
A. 100 B. 10 000 C. 1000 D. 220.*

Log: ratio $22/220 = 0.1$ → $100$. **A in 10 s.**

## 9. Practice (18)

**MCQ (10):**

1. $F = BIl$ max when angle? A. 0° B. 90° C. 180° D. 45°
2. $BQv$ direction vs $v$? A. ∥ B. ⊥ C. opposite D. zero
3. Lenz minus means? A. no emf B. oppose change C. halve D. AC only
4. ℰ for $N=50$, ΔΦ 0.02 in 0.1 s? A. 10 B. 1 C. 0.01 D. 100 V
5. Step-up: A. $N_s>N_p$ B. $N_s<N_p$ C. $N_s=N_p$ D. DC
6. $V_p/V_s = 10$, $N_p = 2000$. $N_s$? A. 200 B. 20 000 C. 2000 D. 10
7. Ideal $I_s/I_p$ for above? A. 10 B. 0.1 C. 1 D. 100
8. Soft iron core for? A. permanent B. low hysteresis C. insulator D. rectifier
9. Laminate cuts? A. copper B. eddy C. flux D. voltage
10. Compass points? A. geographic N exact B. magnetic N C. south D. random

**WAEC (5):**

11. State motor vs generator hand rules [4]. Wire 0.5 m, 4 A ⊥ 0.3 T. $F$ + direction setup [4]. Total [8].
12. Electron 1×10⁷ m/s ⊥ 0.01 T. Find $F$ ($e=1.6$e-19) [4]. Path shape? Work? [3]. Total [7].
13. State Faraday/Lenz [4]. Coil 300 turns, Φ 0→0.006 Wb in 0.15 s. ℰ? [4]. Total [8].
14. 33 kV→415 V transformer, $N_p = 6600$. $N_s$? [4]. 83 kW load: $I_s$, $I_p$ (ideal)? [4]. Total [8].
15. Describe $V_s$ vs $N_s$ transformer test + two precautions [8].

**Fill blank (3):**

16. Motor force $F = $ ______.
17. Faraday: ℰ $= -N$ ______.
18. $V_p/V_s = $ ______ $= I_s/I_p$.

## 10. Answer Key With Steps

1. **B** — $\sin90$.
2. **B** — circle, no work.
3. **B**.
4. **A** — $50(0.2) = 10$.
5. **A**.
6. **A**.
7. **A** — inverse volts (ideal).
8. **B**.
9. **B**.
10. **B** (declination offset).
11. LHR $FBI$ vs RHR ℰ-sense [4]; $F = 0.6$ N [3]; LHR orientation [1].
12. $F = 1.6\times10^{-14}$ N [4: formula 1, subst 1, value 1, unit 1]; circle ⊥, no work [3].
13. Laws [4]; ℰ $= 300(0.006)/0.15 = 12$ V [4].
14. $N_s = 6600(415/33\,000) = 83$ [4]; $I_s = 200$ A [2]; $I_p = 2.5$ A [2].
15. Vary $N_s$, $V_s$ straight, slope $V_p/N_p$ [5]; AC/closed core/no short/normal view any two [2]; units [1].
16. $BIl\sin\theta$.
17. $\Delta\Phi/\Delta t$.
18. $N_p/N_s$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| LHR/RHR swap | Hand blur | Left = push (motor), Right = induce (generator) |
| $F$ ∥ $v$ | Direction drop | Both $BIl$/$BQv$ ⊥; circle, no work |
| Lenz as smaller | Minus misread | Minus = direction oppose, not size |
| DC transformer | AC blindness | Only changing Φ; DC steady = heat |
| $V$ ratio = $I$ ratio | Inverse miss | $V_p/V_s = I_s/I_p$ flipped |
| Iron = permanent | Material mix | Steel keeps, soft iron loses (cores) |
| Domains mystic | Mechanism gap | Align = magnetise; randomise = kill |
| Earth exact north | Declination miss | Magnetic vs geographic offset |
| Eddy = useful | Waste blindness | Laminate + soft iron cut heat |
| $BQv$ speeds up | Work error | ⊥ → direction only, $|v|$ const |

## 12. Formula Sheet

- $F = BIl\sin\theta$ (LHR); $F = BQv\sin\theta$ (circle $r = mv/BQ$).
- $\Phi = BA\cos\theta$; ℰ $= -N\Delta\Phi/\Delta t$; generator $NBA\omega\sin\omega t$.
- $V_p/V_s = N_p/N_s = I_s/I_p$; η $= P_s/P_p$; loss $I^2R$ → high-$V$ transmit.
- Grip: thumb $I$ → curl $B$; solenoid $B \propto NI/l$.

## 13. Checklist + Next

- ☐ Hands + $F$ magnitudes + directions
- ☐ Faraday size + Lenz sense verdicts
- ☐ Transformer trio + step logic + loss line
- ☐ Domains/patterns/Earth one-liners
- ☐ $V_s$-$N_s$ practical recited

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. $F = BIl$ max at? → $90°$ (⊥).
2. $BQv$ vs $v$: parallel or ⊥? → Perpendicular (circle, no work).
3. Lenz minus means? → Direction opposes the change, not smaller size.
4. $N = 100$, ΔΦ $0.01$ in 0.05 s. ℰ? → $20$ V.
5. Step-down: $N_s$ vs $N_p$? → $N_s < N_p$.
6. $V_p/V_s = 5$, $N_p = 1000$. $N_s$? → $200$.
7. Ideal $I_s/I_p$ for above? → $5$ (inverse volts).
8. Soft-iron core why? → Low hysteresis loss (easy magnet cycle).
9. Laminate cuts? → Eddy-current heat.
10. Compass points to? → Magnetic north (declination from geographic).

## Appendix B — WAEC Wording Bank

- "A current-carrying conductor in a magnetic field experiences $F = BIl\sin\theta$,
  maximum perpendicular, in the Fleming left-hand direction; a moving charge feels
  $F = BQv\sin\theta$ perpendicular to its velocity, so it circles without work."
- "Faraday's law $|\mathcal{E}| = N\Delta\Phi/\Delta t$ gives the size of induced emf
  from flux $\Phi = BA\cos\theta$ change, while Lenz's law ($-N\Delta\Phi/\Delta t$)
  gives the sense: the induced effect opposes the change producing it."
- "A transformer with shared flux obeys $V_p/V_s = N_p/N_s = I_s/I_p$ ideally on AC only;
  stepping up lowers $I$ so $I^2R$ transmission loss collapses, with laminations and soft
  iron cutting eddy and hysteresis waste."
- Practical closer: "I used AC only with a closed laminated core, varied secondary turns
  and measured $V_s$, plotted $V_s$ against $N_s$ for slope $V_p/N_p$, avoided shorting
  the secondary, and repeated readings to obtain the mean turns ratio."

**Next:** → phy-16-atomic-nuclear (inside the atom: $E = hf$, $E = mc^2$, half-life).
