---
topic_id: phy-10-waves-sound
title: Waves, Sound and Resonance
formulas:
  - "v = f\\lambda"
  - "T = 1/f"
  - "f_n = nv/2l\\ (open),\\ (2n-1)v/4l\\ (closed)"
  - "v_{sound} \\approx 340\\,m/s"
  - "f_{beat} = |f_1 - f_2|"
prerequisites:
  - phy-03-linear-motion (v, graphs)
  - phy-09-gas-laws-vapours (air as medium)
outcomes:
  - Classify waves and compute v = f-lambda in all media
  - Solve string/pipe resonance and harmonics
  - Apply echo, beats and Doppler qualitatively for WAEC
---

# phy-10 — Waves, Sound and Resonance

## 1. Hook — Talking Drum, Borehole Echo, Danfo Horn

A talking drum's pitch bends with string tension — tighter, higher ($f \propto \sqrt{T}$).
Shout into a borehole: echo returns — distance $= vt/2$ (go-and-return halves).
A danfo horn screams past: pitch drops as it passes — Doppler. All from $v = f\lambda$,
standing waves $l = n\lambda/2$, and pipes that only sing certain notes.

WAEC: transverse vs longitudinal, $v = f\lambda$ numbers, string/pipe harmonics,
echo depth, resonance definition + sonometer practical. JAMB: harmonics ratios,
$1^{st}$ overtone numbering, beats, wind effect on $v$.

**After this lesson:** wave table cold, $v = f\lambda$ in 20 s, harmonics by $n$,
echo ÷2 reflex, resonance/bandwidth paragraph.

## 2. Nigerian Real World

- **Talking drum (gangan).** Squeeze cords → tension $T$ up → $f = (1/2l)\sqrt{T/\mu}$ up.
  Thumb piano, guitar, shekere: length/mass/tension pitch levers.
- **Borehole echo.** Clap over 17 m well ($v \approx 340$): return $34/340 = 0.1$ s —
  distinct echo threshold. Sonar/fish-finder same ÷2 with $v_{water} \approx 1500$.
- **Danfo horn pass.** Approaching: wavefronts bunch (higher $f$); receding: stretch.
  Speed gun + ambulance siren are Doppler meters.
- **NEPA transformer hum.** 50 Hz mains vibrates laminations — forced hum at line frequency.
  Tight bolts shift resonance away.
- **Harmattan harmattan wind + prayer call.** Downwind minaret carries farther
  ($v + w$); harmattan dust scatters highs. Loudspeakers spaced to avoid beats.
- **Market whistle + bottle.** Blow across Fanta bottle (closed pipe): $f = v/4l$ —
  shorter air column (drink some) → higher note. Panpipes graded by length.
- **Church resonance.** Hall mode booms one note; acoustic panels damp it.
  Bridge marchers break step — forced resonance collapse (Tacoma lesson).

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Transverse | — | — | Shake sideways to travel | Vibration ⊥ propagation (light, rope, water) |
| Longitudinal | — | — | Push along travel | Vibration ∥ propagation (sound: compressions/rarefactions) |
| Mechanical | — | — | Needs medium | Sound/water/rope; $v$ medium-dependent |
| EM | m/s $3\times10^8$ | — | No medium needed | Light/radio; transverse; vacuum $c$ |
| Wavelength | m | λ | One wave length | Peak-to-peak / compression-to-compression |
| Frequency | Hz | f | Waves per second | $1/T$; pitch of sound |
| Period | s | T | Time per wave | $1/f$ |
| Amplitude | m | a/A | Size of shake | Loudness/brightness; energy $\propto A^2$ |
| Phase | °/rad | — | Step in cycle | In-step = constructive |
| Wavefront | — | — | Join-the-peaks line | ⊥ rays |
| Stationary | — | — | Shake in place | Incident + reflected → nodes/antinodes |
| Node/antinode | — | — | Still vs wild points | Node zero, antinode max; spacing $\lambda/2$ ($\lambda/4$ adjacent) |
| Fundamental | Hz | $f_1$ | Lowest note | $v/2l$ string/open, $v/4l$ closed |
| Overtone/harmonic | Hz | — | Higher sing-modes | String $nf_1$; closed odd only $(2n-1)f_1$ |
| Resonance | Hz | — | Push at natural rate | Large response when driver $= f_0$ |
| Echo | s/m | — | Return shout | $s = vt/2$; 0.1 s / 17 m distinct |
| Beats | Hz | — | Wah-wah interference | $\|f_1-f_2\|$; tune to zero |
| Doppler | Hz shift | — | Moving pitch bend | Approach up, recede down (relative motion) |
| Sonometer | — | — | Wire-note lab | $f \propto 1/l$, $\sqrt{T}$, $1/\sqrt{\mu}$, $1/d$ |

1st overtone = 2nd harmonic (strings/open); closed 1st overtone = 3rd harmonic. Numbering trap.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 $v = f\lambda$ (the master)

In one period $T$, wave advances one $\lambda$:

$$ v = \frac{\lambda}{T} = f\lambda $$

Units $\mathrm{(1/s)\cdot m} = \mathrm{m/s}$ ✓. Same $f$ (source-fixed) across media;
$\lambda$ stretches with $v$ (water→air refraction). Light $c = 3\times10^8$;
sound air $\approx 340$ (faster hot/humid, wind adds vectorially: $v\pm w$).

### 4.2 String $f = (1/2l)\sqrt{T/\mu}$

Tighter/restoring $T$ speeds pulse $v = \sqrt{T/\mu}$ ($\mu = m/l$ kg/m);
fundamental fits half-wave $l = \lambda/2$:

$$ f_1 = \frac{v}{2l} = \frac{1}{2l}\sqrt{\frac{T}{\mu}} $$

Units $\mathrm{(1/m)\sqrt{N/(kg/m)}} = \mathrm{(1/m)(m/s)} = \mathrm{Hz}$ ✓.
Laws: $f \propto 1/l$ (fret halves length → octave), $\propto \sqrt{T}$ (×4 tension → ×2 $f$),
$\propto 1/\sqrt{\mu} \propto 1/d$ (thin strings sing high). Harmonics $f_n = nf_1$
($l = n\lambda/2$).

### 4.3 Pipes: open $f_n = nv/2l$, closed $f_n = (2n-1)v/4l$

Open-open: antinodes both ends → $l = n\lambda/2$ → $f_n = nv/2l$ (all harmonics).
Closed-open (bottle, resonance tube): node closed, antinode open → $l = (2n-1)\lambda/4$:

$$ f_1 = \frac{v}{4l},\ f_3 = \frac{3v}{4l},\ f_5 = \frac{5v}{4l}\ \text{(odd only)} $$

End correction $e \approx 0.6r$ ($l_{eff} = l+e$ closed, $+2e$ open) — WAEC resonance-tube
asks $e$ from two positions: $l_2-l_1 = \lambda/2$ (same $f$), $e$ from intercept.
Tuning fork over tube: first loud $l_1$ ($\lambda/4$), second $l_2$ ($3\lambda/4$).

### 4.4 Echo/sonar $s = vt/2$

Go-and-return time $t$ covers $2s$:

$$ s = \frac{vt}{2} $$

Units ✓. Distinct echo needs $t \ge 0.1$ s (persistence of hearing) → $s \ge 17$ m air.
Reverberation = overlapping (<17 m hall). Sonar: $v_{water} \approx 1500$ m/s.
Human range 20 Hz–20 kHz; ultrasound $>20$ kHz (scan, flaw test, bats).

### 4.5 Beats + Doppler (qualitative + numbers)

Beats: two close $f_1, f_2$ alternate in/out of step:

$$ f_{beat} = |f_1 - f_2|\ \text{waxes per second} $$

Tune guitar: beats → 0 = unison. Doppler: approach compresses $\lambda_{eff}$ (up $f$),
recede stretches (down). Formula (awareness): $f' = f(v\pm v_o)/(v\mp v_s)$.
WAEC asks direction + application (speed trap, redshift), rarely full calc.

### 4.6 Energy/intensity + resonance shape

Intensity $\propto A^2$ (double amplitude → 4× loud, 4× energy). Resonance curve:
peak at $f_0$, sharp (low damping, long ring) vs flat (heavy damping, quick die).
Forced vs free vs damped vs maintained (clock escapement feeds loss).

## 5. Graph Reading + Practical Setup

**Displacement-distance vs displacement-time:** snapshot shape ($y$ vs $x$: $\lambda$)
vs history at one point ($y$ vs $t$: $T$). Slope = transverse velocity, NOT wave $v$.
Two snapshots $\Delta t$ apart → shift $= v\Delta t$ → direction.

**Resonance-tube / sonometer practical:**

Sonometer: constant $f$ fork, vary $l$ to resonate ($l \propto 1/f$ check);
or constant $l$, vary $T$ weights: $f^2 \propto T$. Table $T/\mathrm{N}$, $l/\mathrm{m}$,
$l^2$; plot $l^2$ vs $T$ straight.
Resonance tube: fork $f$, find $l_1$, $l_2$ loud; $\lambda = 2(l_2-l_1)$; $v = f\lambda$;
$e = l_2-3l_1/2$-style intercept check.

Precautions: quiet room (hear max), fork struck softly on rubber (pure $f$),
tube vertical, water still, inner $r$ uniform, eye normal on scale, repeat + mean,
end-correction noted, draught/echo avoided.

Marks: $v = f\lambda$ [1], ÷2 echo [1], harmonic $n$ [1], units [1], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy $v = f\lambda$ [4 marks]

Ocean wave 5 m, 0.5 Hz. Speed? Time to travel 100 m?

**Solution:** $v = 0.5(5) = 2.5\,\mathrm{m/s}$ [3]. $t = 100/2.5 = 40$ s [1].

### Example 2 — String law [6 marks]

Sonometer wire 0.5 m, $T = 64$ N, $\mu = 0.01$ kg/m. $f_1$? Double $T$ → ?

**Solution:** $v = \sqrt{64/0.01} = 80$ m/s [2]; $f_1 = 80/(2·0.5) = 80$ Hz [2].
Double $T$ → ×$\sqrt{2} \approx 113$ Hz [2: root law 1, value 1].

### Example 3 — Closed pipe + correction [7 marks]

Bottle air 0.20 m, $v = 340$. $f_1$? If $e = 0.01$ m?

**Solution:** $f_1 = 340/(4·0.20) = 425$ Hz [3]. $l_{eff} = 0.21$ → $340/0.84 = 404.8$ Hz [4].

### Example 4 — Echo depth (÷2 reflex) [6 marks]

Sonar return 0.2 s, $v = 1500$. Depth? Hall echo 0.05 s air — distinct?

**Solution:** $s = 1500(0.2)/2 = 150$ m [3]. Hall $s = 340(0.05)/2 = 8.5$ m < 17 m → not distinct,
reverberation [3].

### Example 5 — Harmonics numbering trap [7 marks]

Open pipe $f_1 = 200$ Hz. 1st overtone? Closed pipe $f_1 = 200$. 1st overtone?

**Solution:** Open 1st overtone = 2nd harmonic $= 400$ Hz [3]. Closed odd only:
1st overtone = 3rd harmonic $= 600$ Hz [4: odd 2, value 2].

### Example 6 — Beats + Doppler words [8 marks]

(a) Forks 512, 508 Hz sounded together. Beat? Use? (b) Ambulance approaches then passes.
Pitch? Why? One application.

**Solution:** (a) $4$ beats/s [2]; tune to zero for unison [2]. (b) High → low [2];
wavefronts bunch then stretch (relative motion) [1]; speed gun/redshift/bat sonar any one [1].

## 7. Diagrams (3)

```diagram
{"title": "Transverse vs longitudinal", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "arrow", "from": [100, 200], "to": [450, 200], "label": "rope: shake up, travel right"}, {"type": "box", "x": 550, "y": 150, "w": 350, "h": 100, "label": "spring: C R C R push along travel"}]}
```

*Caption: Rope peaks ⊥ motion; sound compressions ∥ motion. Sound needs air —
bell in vacuum silent; light crosses vacuum.*
**Label this for marks:** vibration vs propagation arrows, C/R bands, λ brackets.

```diagram
{"title": "String + pipe modes", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 100, "y": 150, "w": 350, "h": 60, "label": "string l: N-A-N half wave"}, {"type": "box", "x": 100, "y": 280, "w": 350, "h": 60, "label": "open-open: A-A full halves"}, {"type": "box", "x": 600, "y": 200, "w": 250, "h": 100, "label": "closed: N-C, A-open quarter"}]}
```

*Caption: String/open fit $n\lambda/2$ (all $n$); closed fits odd quarters.
Nodes still, antinodes wild. Count halves to get $n$.*
**Label this for marks:** N/A letters, $l = n\lambda/2$ vs $(2n-1)\lambda/4$.

```diagram
{"title": "Echo go-return + Doppler", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "arrow", "from": [150, 250], "to": [500, 250], "label": "shout out"}, {"type": "arrow", "from": [500, 250], "to": [150, 250], "label": "echo back: s=vt/2"}, {"type": "circle", "x": 750, "y": 200, "r": 15, "label": "source moving"}, {"type": "arrow", "from": [750, 200], "to": [900, 200], "label": "crowded ahead, spaced behind"}]}
```

*Caption: Time covers double distance — halve it. Moving source crowds fronts ahead
(high $f$), thins behind (low $f$).*
**Label this for marks:** $2s$ bracket, 0.1 s / 17 m note, bunch vs stretch.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define resonance [2]. Describe resonance-tube $v$ measurement
[6]. Why two positions $l_1, l_2$? [2].*

Model: driver $= f_0$ large response [2]. Fork over tube, vary water level to loudest,
record $l_1$; lower to next loud $l_2$ [3]; $\lambda = 2(l_2-l_1)$, $v = f\lambda$ [2];
table + repeat [1]. Two positions cancel end correction ($e$ same both) [2].

**JAMB speed MCQ.** *Open pipe 3rd harmonic 600 Hz. Fundamental?
A. 100 B. 200 C. 300 D. 1800 Hz.*

Log: open $f_n = nf_1$ → $f_1 = 600/3 = 200$. **B in 10 s.** Closed trap would be 600/5.

## 9. Practice (18)

**MCQ (10):**

1. Sound is? A. transverse B. longitudinal mechanical C. EM D. vacuum-travelling
2. $v = f\lambda$: 100 Hz, 2 m → ? A. 50 B. 200 C. 102 D. 98 m/s
3. String halve $l$ → $f$? A. half B. double C. same D. 4×
4. Tension ×4 → $f$? A. 2× B. 4× C. 1/2 D. same
5. Closed pipe overtones? A. all B. odd only C. even only D. none
6. Open $f_1 = 150$, 2nd harmonic? A. 150 B. 300 C. 450 D. 75 Hz
7. Echo 68 m air ($v=340$), return $t$? A. 0.2 B. 0.4 C. 0.1 D. 0.05 s
8. Beats 256 + 260 Hz? A. 516 B. 4 C. 2 D. 0
9. Approaching siren pitch? A. lower B. higher C. same D. silent
10. Distinct echo needs? A. ≥0.1 s B. ≤0.01 s C. 1 s D. any

**WAEC (5):**

11. Distinguish transverse vs longitudinal with two examples each [4]. Why sound not in vacuum? [2]. Total [6].
12. String 0.6 m, $T = 36$ N, $\mu = 0.01$. Find $f_1$ [4]. 2nd harmonic? [2]. Total [6].
13. Closed tube $l_1 = 12$ cm, $l_2 = 38$ cm, fork 512 Hz. Find $\lambda$, $v$ [6]. End correction? [2]. Total [8].
14. Ship sonar 0.3 s ($v=1500$). Depth? [4]. Why ÷2? [2]. Total [6].
15. Describe sonometer $f\propto1/l$ test, table + two precautions [8].

**Fill blank (3):**

16. Wave speed $v = $ ______.
17. Beats $= |f_1$ ______ $f_2|$.
18. Node–antinode spacing $= $ ______.

## 10. Answer Key With Steps

1. **B**.
2. **B**.
3. **B** — $f \propto 1/l$.
4. **A** — $\sqrt{4}$.
5. **B**.
6. **B** — $2f_1$.
7. **B** — $2(68)/340$.
8. **B**.
9. **B** — bunched fronts.
10. **A** (≥17 m).
11. Vibration ⊥ vs ∥ + examples [4]; needs medium hits [2].
12. $v = \sqrt{3600} = 60$ [2]; $f_1 = 60/1.2 = 50$ Hz [2]; 2nd $= 100$ [2].
13. $\lambda = 2(0.26) = 0.52$ m [3]; $v = 512(0.52) = 266.2$ m/s (low — correct $e$/T) [3];
    $e \approx (l_2-3l_1)/2 = 1$ cm [2].
14. $225$ m [4: formula 1, subst 1, value 1, unit 1]; go-return double [2].
15. Constant $T$/$f$, vary $l$ resonate, $fl$ const [5]; quiet/soft-strike/vertical/mean any two [2]; units [1].
16. $f\lambda$.
17. $-$ (difference).
18. $\lambda/4$ (nodes $\lambda/2$ apart).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Overtone = harmonic | Numbering blur | 1st overtone = 2nd harmonic (odd-only closed = 3rd) |
| Echo forget ÷2 | One-way think | Time double; $s = vt/2$ always |
| Sound in vacuum | Light analogy | Needs medium; bell silent |
| $f$ changes medium | Source confusion | $f$ source-fixed; $\lambda$ adapts |
| Closed all harmonics | Pipe blur | Closed odd only; open all |
| $v$-graph slope = wave $v$ | Slope overload | $y$-$t$ slope = particle $v$; wave $v = f\lambda$ |
| Beats sum | Formula flip | Difference $\|f_1-f_2\|$ |
| Doppler only source moves | Relative blindness | Either/both relative motion shifts |
| Loudness ∝ $A$ | Linear myth | $\propto A^2$; double $A$ → 4× |
| End correction ignored | Ideal tube | Add $e$; use $l_2-l_1$ to cancel |

## 12. Formula Sheet

- $v = f\lambda$; $T = 1/f$; echo $s = vt/2$ (17 m / 0.1 s distinct).
- String $f_n = n(1/2l)\sqrt{T/\mu}$; open $nv/2l$; closed $(2n-1)v/4l$.
- Beats $\|f_1-f_2\|$; Doppler approach up / recede down.
- Intensity $\propto A^2$; nodes $\lambda/2$, N–A $\lambda/4$.

## 13. Checklist + Next

- ☐ Wave table + $v = f\lambda$ fluency
- ☐ String/pipe $n$ + overtone traps
- ☐ Echo ÷2 + sonar numbers
- ☐ Beats/Doppler one-liners
- ☐ Sonometer/tube practical recited

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. 200 Hz, 1.5 m. $v$? → $300$ m/s.
2. String halve $l$ → $f$? → Double ($f \propto 1/l$).
3. Tension ×9 → $f$? → ×3 ($\sqrt{9}$).
4. Open pipe $f_1 = 100$ Hz. 3rd harmonic? → $300$ Hz.
5. Closed pipe $f_1 = 100$ Hz. 1st overtone? → $300$ Hz (3rd harmonic, odd only).
6. Echo 0.4 s air ($v = 340$). Distance? → $68$ m ($vt/2$).
7. Forks 440 + 443 Hz. Beats? → $3$/s; tune to zero.
8. Approaching siren: pitch? → Higher (bunched fronts).
9. Distinct echo needs? → $\ge 0.1$ s ($\ge 17$ m air).
10. Node–antinode spacing? → $\lambda/4$ (nodes $\lambda/2$ apart).

## Appendix B — WAEC Wording Bank

- "Wave speed $v = f\lambda$; sound is a longitudinal mechanical wave requiring a medium
  ($\approx 340$ m/s in air), while light is a transverse electromagnetic wave that
  travels through vacuum at $3\times10^8$ m/s."
- "A stationary wave forms when incident and reflected waves superpose; nodes are points
  of zero displacement ($\lambda/2$ apart) and antinodes maximum; a string or open pipe
  fits $l = n\lambda/2$ while a closed pipe fits odd quarters $l = (2n-1)\lambda/4$."
- "Resonance occurs when a system is driven at its natural frequency, producing a large
  amplitude response; beats at $|f_1-f_2|$ per second and Doppler pitch rise on approach
  both follow from wave superposition and relative motion."
- Practical closer: "I struck the fork softly on rubber for a pure note, varied the air
  column to the loudest response twice, measured $l_1$ and $l_2$ normally, and used
  $\lambda = 2(l_2-l_1)$ so the end correction cancels before computing $v = f\lambda$."

**Next:** → phy-11-reflection-refraction (light bends and bounces: $n = \sin i/\sin r$).
