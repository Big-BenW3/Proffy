---
topic_id: phy-03-linear-motion
title: Linear Motion and Equations of Motion
formulas:
  - "v = u + at"
  - "s = ut + \\tfrac{1}{2}at^2"
  - "v^2 = u^2 + 2as"
  - "s = \\tfrac{1}{2}(u+v)t"
  - "v_{T}:\\ F_{drag} = mg"
prerequisites:
  - phy-01-measurements-units
  - phy-02-scalars-vectors (displacement vs distance)
outcomes:
  - Select and apply correct SUVAT equation in under 60 s
  - Read slopes/areas of x-t and v-t graphs
  - Solve free-fall and terminal-velocity reasoning questions
---

# phy-03 — Linear Motion and Equations of Motion

## 1. Hook — From Okada Takeoff to Police Checkpoint

You twist an okada throttle: you feel pushed back. The driver brakes at a checkpoint:
you lurch forward. Both feelings are acceleration — rate of change of velocity.
WAEC and JAMB compress all of road motion into four SUVAT equations plus two graphs.
Learn to pick the right equation in 10 seconds and read slope vs area without swapping,
and 6–8 marks per paper become automatic.

Roadmap: displacement $s$, initial $u$, final $v$, acceleration $a$, time $t$.
Uniform $a$ assumed (engine/brake/gravity steady). Non-uniform → use graphs, not SUVAT.

**After this lesson:** choose SUVAT by missing variable, convert km/h first,
handle signs, read x-t/v-t, solve free-fall and terminal-velocity theory.

## 2. Nigerian Real World

- **Okada takeoff.** $u = 0$, engine $a \approx 3\,\mathrm{m/s^2}$. After 4 s,
  $v = 0 + 3(4) = 12\,\mathrm{m/s}$ (~43 km/h). That is $v = u+at$ in traffic.
- **Danfo braking at checkpoint.** $v^2 = u^2 + 2as$ with negative $a$ gives stopping
  distance. Double speed → quadruple distance ($v^2$). 36→72 km/h is 4× road needed.
  FRSC posters are this equation.
- **Harmattan mango drop.** From rest, $s = \tfrac{1}{2}gt^2$. After 1 s ~5 m,
  after 2 s ~20 m — falls accelerate; equal times, unequal distances.
- **PHCN cable drop.** Spanner slips off a pole: free fall, $g \approx 10\,\mathrm{m/s^2}$
  down. Up is negative if you choose up positive — fix sign once.
- **Lagos traffic v-t.** Stop-start: v-t area = distance crawled; slope = harshness of
  braking. Telematics insurance scores exactly slope + area.
- **Borehole stone splash.** Drop stone, hear splash after $t$: depth $= \tfrac{1}{2}gt^2$
  (ignore sound time at SSCE). Practical timing → mean of repeats.
- **Terminal rain.** Harmattan dust and raindrops stop accelerating at $v_T$ when drag
  equals weight — skydivers and parachutes are the same sentence with bigger numbers.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Distance | m | d | Road eaten | Scalar path length |
| Displacement | m | s | Crow-flight shift | Vector; $\bar v \times t$ under uniform $a$ |
| Speed | m/s | v | Speedometer number | Scalar; $d/t$ |
| Velocity | m/s | v, u | Speed + direction | Vector; $s/t$; slope of x-t |
| Acceleration | m/s² | a | Throttle/brake feeling | Vector; $\Delta v/t$; slope of v-t |
| Retardation | m/s² | −a | Braking | Negative acceleration |
| Free fall | m/s² | g ≈ 10 | Only gravity drives | $a = \pm g$; $u = 0$ if dropped |
| Max height | m | H | Top of throw | $v = 0$ instant; $H = u^2/2g$ |
| Time of flight | s | T | Up + down time | Symmetric: $2u/g$ (level ground) |
| Terminal velocity | m/s | $v_T$ | Top speed when drag = weight | $a = 0$, uniform fall; $mg = kv_T$ |
| Gradient x-t | m/s | — | Steepness = speed | $v = \Delta x/\Delta t$ |
| Area v-t | m | — | Ground under line = road | $s = \int v\,dt$ (count squares) |
| Ticker-timer freq | Hz | f | Dots per second | $t_{\text{gap}} = 1/f$ (often 1/50 s) |
| Reaction time | s | — | Catch-the-ruler lag | Random error; average repeats |

Sign convention (exam-safe): pick **up positive** once. Then $g = -10$,
thrown-up $u$ positive, falling $v$ goes negative. Or pick **down positive**:
dropped $u = 0$, $g = +10$. Never mix mid-solution.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

Assume uniform $a$. Definitions: $a = (v-u)/t$, average velocity $\bar v = (u+v)/2$
(valid ONLY for uniform $a$ — WAEC traps this).

### 4.1 $v = u + at$

Rearrange $a = (v-u)/t$:

$$ v - u = at \;\Rightarrow\; v = u + at $$

Units: $\mathrm{m/s} = \mathrm{m/s} + \mathrm{m/s^2\cdot s}$ ✓.
Use when $s$ missing. Example: $u = 0$, $a = 3$, $t = 4$ → $v = 12$ m/s.

### 4.2 $s = \tfrac{1}{2}(u+v)t$ (area of trapezium)

Displacement = average velocity × time:

$$ s = \bar v t = \frac{u+v}{2}\,t $$

Graph proof: v-t shape is trapezium (rectangle $ut$ + triangle $\tfrac{1}{2}(v-u)t$).
Units $\mathrm{m} = \mathrm{m/s\cdot s}$ ✓. Use when $a$ missing.

### 4.3 $s = ut + \tfrac{1}{2}at^2$

Substitute $v = u+at$ into 4.2:

$$ s = \frac{1}{2}(u + u + at)t = ut + \tfrac{1}{2}at^2 $$

$$ \mathrm{m} + \mathrm{m/s^2\cdot s^2} = \mathrm{m} $$ ✓.
Use when $v$ missing. Dropped ($u = 0$): $s = \tfrac{1}{2}gt^2$.
After 2 s at $g = 10$: $s = 20$ m. After 3 s: 45 m. Quadratic — distances 5, 15, 25 m
in successive seconds (odd-number rule).

### 4.4 $v^2 = u^2 + 2as$ (time-free)

Eliminate $t = (v-u)/a$ from 4.2:

$$ s = \frac{(u+v)(v-u)}{2a} = \frac{v^2-u^2}{2a} \;\Rightarrow\; v^2 = u^2 + 2as $$

Units: $\mathrm{m^2/s^2} = \mathrm{m^2/s^2} + \mathrm{m/s^2\cdot m}$ ✓.
Use when $t$ missing — brakes, drops from height, max height ($v = 0$).
Stopping distance $\propto u^2$: double $u$ → 4× $s$.

SUVAT picker (missing-variable rule):

- missing $s$ → $v = u+at$.
- missing $v$ → $s = ut+\tfrac{1}{2}at^2$.
- missing $a$ → $s = \tfrac{1}{2}(u+v)t$.
- missing $t$ → $v^2 = u^2+2as$.
- missing $u$ or all five → two-stage (up then down) or graph.

### 4.5 Free fall and vertical throw

Set $a = \pm g$ ($g = 10\,\mathrm{m/s^2}$ at SSCE; 9.8 accepted).
Dropped: $u = 0$. Thrown up $u$: max height when $v = 0$:

$$ 0 = u^2 - 2gH \;\Rightarrow\; H = \frac{u^2}{2g} $$

(up positive, $a = -g$). Time up $t_{up} = u/g$ (from $v = u-gt = 0$);
total level-ground flight $T = 2u/g$ by symmetry. Downward leg mirrors upward
(speeds equal at same height, reversed direction).

Example: $u = 30$ m/s up: $H = 900/20 = 45$ m; $T = 6$ s.

### 4.6 Terminal velocity

Forces on faller: $mg$ down, drag $kv$ (or $kv^2$) up. Net:

$$ ma = mg - kv \;\Rightarrow\; a = g - (k/m)v $$

As $v$ grows, $a$ shrinks. When $kv_T = mg$, $a = 0$, $v = v_T = mg/k$ constant.
Heavier/streamlined → bigger $v_T$; parachute → big $k$ → small $v_T$.
v-t curve flattens to horizontal asymptote. WAEC theory: "explain using forces why
raindrops reach constant speed" — this paragraph scores full marks.

### 4.7 Ticker-timer (Paper 3 mechanics awareness)

Tape through 50 Hz timer: gap time $= 1/50 = 0.02$ s. Velocity between dots
$= \Delta x / 0.02$. Acceleration from two velocities $/\,n$-gaps time.
Increasing dot spacing = accelerating; equal = uniform; decreasing = braking.
Friction-compensated runway → uniform spacing.

## 5. Graph Reading + Practical Setup

**x-t graph:** slope = velocity. Steeper = faster; flat = stopped; downhill = returning;
curved = accelerating (slope changing). Average velocity = total $\Delta x / \Delta t$
(chord), instantaneous = tangent slope.

**v-t graph:** slope = acceleration; area = displacement.
Horizontal = uniform velocity ($a = 0$); straight slant = uniform $a$;
curve = non-uniform $a$; below axis = negative direction.
Area by counting squares or trapezium rule; area below axis subtracts (net displacement).

**Common swap trap:** JAMB asks "which gives acceleration?" — slope of v-t,
NOT area. "Which gives distance?" — area of v-t, NOT slope. Chant: slope = rate,
area = total.

**Practical protocol (free-fall $g$ via drop + stopwatch, or trolley + timer):**

Apparatus: metre rule/tape, stopwatch (0.01 s), steel ball, trapdoor/ticker-timer,
plumb line.

1. Measure height $h$ to 0.1 cm, eye normal.
2. Drop from rest ($u = 0$ stated); time fall; repeat 3×, mean.
3. Table $h/\mathrm{m}$, $t/\mathrm{s}$, $t^2/\mathrm{s^2}$; plot $h$ vs $t^2$,
   slope $= g/2$ (since $h = \tfrac{1}{2}gt^2$).
4. Or $v^2$ vs $2h$: slope $= g$.
5. Precautions: $u = 0$ release (no push), large $h$ (cut % timing error),
   repeat + mean, avoid draught, rigid support, zero-check watch.

Marks: equation [1], substitution [1], value + unit [1], direction/sign [1].

## 6. Worked Examples (6)

### Example 1 — Easy takeoff [4 marks]

Okada $u = 0$, $a = 3\,\mathrm{m/s^2}$, $t = 4$ s. Find $v$.

**Solution:** $v = u+at$ [1]; $= 0+3(4) = 12$ [2]; $\mathrm{m/s}$ [1].
In km/h: $12\times3.6 = 43.2$ km/h.

### Example 2 — Braking (JAMB favourite) [7 marks]

Car at $20\,\mathrm{m/s}$ brakes at $-4\,\mathrm{m/s^2}$. Stopping distance?

**Solution:** $v^2 = u^2+2as$ [1]; $0 = 400+2(-4)s$ [2]; $8s = 400 \Rightarrow s = 50$ m [3];
unit [1]. Note: at 40 m/s, $s = 200$ m (4×). State proportionality for theory mark.

### Example 3 — Max height + total time [9 marks]

Stone thrown up $30\,\mathrm{m/s}}$, $g = 10$. (a) $H$ (b) total time.

**Solution:**

- (a) $H = u^2/2g$ [1]; $= 900/20 = 45$ [2]; m [1].
- (b) $t_{up} = u/g = 3$ s [2]; total $= 6$ s symmetry [2]; s [1].
- Alternative (b): $s = 0 = 30T-5T^2 \Rightarrow T(30-5T)=0 \Rightarrow T = 6$ s [full].

### Example 4 — Two-stage drop with conversion [8 marks]

Car 72 km/h stops in 5 s uniformly. Find deceleration and distance.

**Solution:**

- Convert FIRST: $72/3.6 = 20\,\mathrm{m/s}$ [2: factor 1, value 1].
- $a = (0-20)/5 = -4\,\mathrm{m/s^2}$; deceleration $4\,\mathrm{m/s^2}$ [3].
- $s = \tfrac{1}{2}(20+0)(5) = 50\,\mathrm{m}$ [2]; m [1].
- Students who use 72 directly get 14.4 or 360 — zero.

### Example 5 — Free fall from height + impact speed [8 marks]

Stone dropped from 45 m. Find (a) time to hit (b) impact $v$.

**Solution:**

- (a) $s = \tfrac{1}{2}gt^2 \Rightarrow 45 = 5t^2 \Rightarrow t = 3$ s [4].
- (b) $v = gt = 30$ m/s down [2] or $v^2 = 2(10)(45) = 900$ [2].
- Direction "downwards" required for vector mark.

### Example 6 — Graph slope + area (practical style) [10 marks]

v-t: uniform $10\,\mathrm{m/s}$ for 5 s, then uniform decel to rest in 5 s.
Find (a) decel (b) total distance (c) average speed.

**Solution:**

- (a) Slope $= (0-10)/5 = -2\,\mathrm{m/s^2}$ [3].
- (b) Area = rectangle $10\times5 = 50$ + triangle $\tfrac{1}{2}(10)(5) = 25$;
  total $75$ m [4: shapes 2, sum 1, unit 1].
- (c) $\bar v = 75/10 = 7.5\,\mathrm{m/s}$ [3].
- Sketch with axes labelled, units, two segments — diagram mark.

## 7. Diagrams (3)

```diagram
{"title": "v-t slope vs area", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [120, 480], "x_end": [900, 480], "y_end": [120, 80], "label": "t (s) vs v (m/s)"}, {"type": "arrow", "from": [120, 400], "to": [800, 150], "label": "uniform decel: slope=a, area=s"}, {"type": "box", "x": 150, "y": 490, "w": 700, "h": 50, "label": "area under line = displacement"}]}
```

*Caption: Slope reads acceleration (steeper = harder braking, danfo vs trailer);
counting squares under the line reads displacement. Negative area = return journey.*
**Label this for marks:** axes with units, slope triangle, shaded area, sign note.

```diagram
{"title": "Free fall vs terminal velocity", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "arrow", "from": [300, 100], "to": [300, 400], "label": "mg down, free fall a=g"}, {"type": "circle", "x": 300, "y": 250, "r": 25, "label": "stone"}, {"type": "arrow", "from": [700, 100], "to": [700, 400], "label": "mg down"}, {"type": "arrow", "from": [700, 400], "to": [700, 150], "label": "drag up: net 0 at vT"}, {"type": "circle", "x": 700, "y": 250, "r": 30, "label": "parachute"}]}
```

*Caption: Stone — only mg, accelerates at g. Parachute — drag grows with speed
until it equals weight; then uniform fall at $v_T$. v-t flattens.*
**Label this for marks:** mg arrow, drag arrow, $a = g$ vs $a = 0$, v-t asymptote sketch.

```diagram
{"title": "Ticker-tape + x-t slopes", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 100, "y": 150, "w": 350, "h": 60, "label": "dots widening: accelerating"}, {"type": "box", "x": 100, "y": 250, "w": 350, "h": 60, "label": "dots even: uniform v"}, {"type": "axes", "origin": [600, 380], "x_end": [950, 380], "y_end": [600, 100], "label": "x-t: slope=v, curve=a"}, {"type": "arrow", "from": [600, 380], "to": [950, 150], "label": "steeper = faster"}]}
```

*Caption: Tape gaps map velocity directly. x-t steepness maps velocity;
curvature maps acceleration. Flat x-t = stopped (okada at traffic light).*
**Label this for marks:** gap time 0.02 s, slope tangent, flat segment.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define displacement, velocity, acceleration [6]
and derive $v^2 = u^2+2as$ [4].*

Model: displacement = straight-line distance in stated direction [2];
velocity = rate of change of displacement [2]; acceleration = rate of change
of velocity [2]. Derivation: $t = (v-u)/a$ into $s = \tfrac{1}{2}(u+v)t$
→ $2as = v^2-u^2$ [4: elimination 2, algebra 1, box 1].
Add units each line for method ticks.

**JAMB speed MCQ.** *Car 72 km/h stops in 5 s. Deceleration? A. 4 m/s² B. 20 C. 14.4 D. 360.*

Log: convert FIRST — 72/3.6 = 20 m/s (C, D forgot conversion) [10 s].
$a = 20/5 = 4$ → **A** [10 s]. Trap C = 72/5 (no conversion); D = 72×5.
Circle ÷3.6 reflex.

## 9. Practice (18)

**MCQ (10):**

1. Area under v-t = ? A. accel B. displacement C. jerk D. power
2. Slope of x-t = ? A. v B. a C. s D. F
3. Dropped from rest 2 s ($g=10$): distance? A. 10 B. 20 C. 5 D. 40 m
4. 108 km/h = ? m/s A. 108 B. 30 C. 388 D. 10.8
5. Terminal velocity means? A. a=g B. a=0 C. v=0 D. drag=0
6. Doubling speed multiplies stopping distance by? A. 2 B. 4 C. 8 D. 1
7. Which SUVAT when $t$ missing? A. v=u+at B. v²=u²+2as C. s=½(u+v)t D. s=ut+½at²
8. Ticker 50 Hz gap time? A. 0.02 s B. 0.05 s C. 0.5 s D. 2 s
9. Thrown up 20 m/s ($g=10$), max height? A. 20 m B. 40 m C. 10 m D. 200 m
10. v-t horizontal line means? A. rest B. uniform v C. uniform a D. increasing a

**WAEC (5):**

11. $u=15\,\mathrm{m/s}$, $a=2\,\mathrm{m/s^2}$, $t=5$ s. Find $s$ [4]. State equation used [1]. Total [5].
12. Stone falls 45 m from rest. Find impact $v$ ($g=10$) [4]. How long? [2]. Total [6].
13. Define terminal velocity [2]. Explain with forces why raindrops reach it [4]. Sketch v-t [2]. Total [8].
14. Car 108 km/h brakes at 6 m/s². Find stopping distance [6]. Why 4× vs 54 km/h? [2]. Total [8].
15. Describe ticker-timer measurement of acceleration, including gap time and two precautions [8].

**Fill blank (3):**

16. SI unit of acceleration is ______.
17. Free-fall acceleration ≈ ______ m/s² (SSCE value).
18. Average velocity under uniform $a$ is ______.

## 10. Answer Key With Steps

1. **B** — area = total (displacement/distance).
2. **A** — slope = rate (velocity).
3. **B** — $\tfrac{1}{2}(10)(4) = 20$.
4. **B** — 108/3.6 = 30.
5. **B** — drag = weight, net 0.
6. **B** — $s \propto u^2$.
7. **B** — time-free.
8. **A** — $1/50$.
9. **A** — $400/20 = 20$.
10. **B** — slope 0, area grows.
11. $s = ut+\tfrac{1}{2}at^2$ [1]; $= 75+25 = 100$ m [3: subst 1, parts 1, unit 1].
12. $v^2 = 2(10)(45) = 900 \Rightarrow 30$ m/s [4]; $t = v/g = 3$ s [2].
13. Constant max speed when drag = weight [2]; $ma = mg-kv$, $a\to0$ [4]; v-t flattening [2].
14. $30$ m/s [1]; $s = 900/12 = 75$ m [5: formula 1, subst 2, value 1, unit 1]; $v^2$ law [2].
15. Tape + $0.02$ s gaps [2]; $v = \Delta x/0.02$, $a = \Delta v/\Delta t$ [3];
    precautions: friction compensation, tight tape, repeat [any two + clamp, 3].
16. $\mathrm{m/s^2}$.
17. 10.
18. $(u+v)/2$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| km/h into SUVAT | Unit blindness | ÷3.6 FIRST; box conversion |
| Sign flip mid-way | No convention | Fix +up/−down at start; carry −g |
| Slope↔area swap | Graph blur | Slope = rate, area = total; chant |
| $u = 0$ missed | "Dropped" skim | Dropped = 0; thrown = given; max height $v = 0$ |
| $\bar v = (u+v)/2$ for non-uniform $a$ | Over-apply | Only uniform $a$; else use area |
| Stopping distance ×2 | Linear intuition | $v^2$ law → ×4; write proportionality |
| Terminal = $v = 0$ | Word confusion | Terminal = $a = 0$, $v$ max constant |
| Rounding mid-SUVAT | Calculator habit | 3 s.f. at end only |
| Direction omitted | Scalar mindset | Velocity/displacement need direction word |
| Ticker gap = 1 s | Frequency flip | $T = 1/f = 0.02$ s at 50 Hz |

## 12. Formula Sheet

- $v = u+at$ (no $s$); $s = \tfrac{1}{2}(u+v)t$ (no $a$);
  $s = ut+\tfrac{1}{2}at^2$ (no $v$); $v^2 = u^2+2as$ (no $t$).
- Dropped: $s = \tfrac{1}{2}gt^2$, $v = gt$, $v^2 = 2gh$.
- Up-throw: $H = u^2/2g$, $T = 2u/g$; $v_T = mg/k$.
- Graphs: x-t slope $v$; v-t slope $a$, area $s$. ÷3.6 / ×3.6.

## 13. Checklist + Next

- ☐ 4 SUVAT from memory + missing-variable picker
- ☐ Graph slope/area + sign convention recited
- ☐ Free-fall $H$, $T$, $v^2 = 2gh$ in <30 s
- ☐ Terminal force paragraph + v-t sketch
- ☐ 3.6 reflex + ticker 0.02 s
- ☐ 6 examples + 18 practice closed-book

**Next:** → phy-04-projectile-motion (two SUVATs at once: horizontal + vertical).
