---
topic_id: phy-02-scalars-vectors
title: Scalars and Vectors
formulas:
  - "R = \\sqrt{A^2+B^2+2AB\\cos\\theta}"
  - "R = \\sqrt{A^2+B^2}\\ (\\perp)"
  - "A_x = A\\cos\\theta,\\ A_y = A\\sin\\theta"
  - "\\tan\\phi = B\\sin\\theta/(A+B\\cos\\theta)"
prerequisites:
  - phy-01-measurements-units (units, resolution of quantities)
  - Pythagoras and SOHCAHTOA
outcomes:
  - Classify any quantity as scalar or vector in 5 seconds
  - Add vectors by parallelogram/triangle and resolve into components
  - Solve equilibrium (Lami) and relative-velocity crossing problems
---

# phy-02 — Scalars and Vectors

## 1. Hook — Why Direction Decides Everything

Two okada riders both ride at 40 km/h. One heads to Ibadan, the other to Badagry.
Same speed, totally different journeys. Speed without direction is gossip — velocity
without direction is meaningless. That is the whole of this chapter: some quantities
need only size (scalar), others need size PLUS direction (vector), and mixing them up
fails JAMB and WAEC questions before you compute.

This topic is a multiplier:

- Projectile motion (phy-04) is just horizontal + vertical vectors handled separately.
- Forces (phy-05): equilibrium means vector sum = 0, not scalar sum.
- Moments, fields, waves: all vector geometry. Get this wrong and 30% of mechanics collapses.
- JAMB loves 2–3 questions yearly: resultant of two forces, resolution, relative velocity,
  Lami equilibrium. WAEC Paper 2 asks triangle/parallelogram scale drawing + Lami proof.
- WAEC Paper 3: force-board practical — three strings in equilibrium, measure angles,
  verify $F_1/\sin\alpha = F_2/\sin\beta = F_3/\sin\gamma$.

**After this lesson you will:**

- Classify 30+ quantities instantly (distance vs displacement, speed vs velocity, mass vs weight).
- Add any two vectors by parallelogram or triangle, resolve any vector into $A\cos\theta$,
  $A\sin\theta$, and find direction by $\tan\phi$.
- Solve Lami, inclined-plane components, and river-boat crossing without sign errors.

## 2. Nigerian Real World

- **Okada vs danfo directions.** Trek from Yaba to Ojuelegba and back: distance = 2× one way,
  displacement = 0. Your legs feel distance; your map position feels displacement.
  WAEC asks exactly this distinction with a diagram.
- **NEPA cable pull.** Two linesmen pull a cable with 60 N and 80 N at right angles.
  Resultant is not 140 N but $\sqrt{60^2+80^2} = 100$ N (3-4-5 triangle).
  Scalar addition overestimates — vector addition uses Pythagoras.
- **Borehole rope + wind.** Bucket weight acts down (mg), wind pushes sideways.
  Rope tilts along the vector sum. Resolving weight on a slope uses the same tilt logic.
- **Harmattan flight.** A plane flies north at 200 m/s, harmattan wind blows east at 30 m/s.
  Ground velocity is the diagonal — relative-velocity vector addition. Pilots correct heading
  upwind, same as boat crossing a river.
- **Danfo push.** Three boys push a stuck danfo: if vector sum ≠ 0 it moves; if symmetric
  and balanced it stays. Equilibrium = closed triangle, net force zero.
- **Market bearing.** "20 km on bearing 060°" means 60° from north clockwise.
  Surveyors, ships, and WAEC bearing questions all use north as 0° reference.
- **Rain umbrella tilt.** Rain falls vertically, you run forward — rain appears slanted.
  Relative velocity $v_{rain-you} = v_{rain} - v_{you}$. Tilt umbrella along it.

## 3. Terminology Encyclopaedia

| Quantity | SI unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Distance | m | d | How much road your legs ate | Scalar; total path length, always ≥ 0 |
| Displacement | m | s | Straight-line shift from start | Vector; change of position with direction |
| Speed | m/s | v | How fast speedometer reads | Scalar; distance/time |
| Velocity | m/s | v | Speed + compass direction | Vector; displacement/time |
| Acceleration | m/s² | a | How fast velocity changes | Vector; $a = \Delta v/t$ |
| Force | N | F | Push/pull with direction | Vector; $F = ma$ |
| Weight | N | W | Earth's pull on you, always down | Vector; $W = mg$ |
| Mass | kg | m | How much matter | Scalar; resists acceleration |
| Time, temperature, energy | s, K, J | t, T, E | No direction needed | Scalars |
| Work, power, charge | J, W, C | W, P, Q | Number only | Scalars |
| Momentum, impulse | kg·m/s, N·s | p, J | Moving mass with direction | Vectors |
| Electric/magnetic field | N/C, T | E, B | Arrow at every point | Vectors |
| Resultant | varies | R | Net effect of combined vectors | Vector sum |
| Equilibrant | varies | E | Single vector that cancels others | Equal-opposite of resultant |
| Component | unit of parent | $A_x, A_y$ | Shadow of arrow on axes | Projection: $A\cos\theta$, $A\sin\theta$ |
| Bearing | degrees | θ | Clockwise angle from north | Direction spec; 000°–360° |
| Unit vector | — | $\hat i,\hat j$ | Step of length 1 along axis | Direction carrier, magnitude 1 |
| Scalar product | unit² | $A\cdot B$ | How much one helps the other | $AB\cos\theta$, scalar |
| Vector product | unit² | $A\times B$ | Twist out of plane | $AB\sin\theta$, vector (moments) |

Exam rule: distance ≠ displacement, speed ≠ velocity, mass ≠ weight.
WAEC deducts for swapping each pair. Weight is a force (N), mass is matter (kg).

## 4. Deep Dive — Every Formula Derived (KaTeX + Unit Checks)

### 4.1 Scalar vs vector test

- Scalar: fully described by magnitude + unit. Examples: distance, speed, mass, time,
  temperature, energy, work, power, charge, density, volume.
- Vector: needs magnitude + unit + direction. Examples: displacement, velocity,
  acceleration, force, weight, momentum, field strength, torque.
- Test: "Can I cancel it by pushing opposite?" If yes → vector (forces, velocities).
  "Does negative mean opposite direction?" If yes → vector.

### 4.2 Resolution — splitting one arrow into two

A vector $A$ at angle $\theta$ above x-axis forms a right triangle with hypotenuse $A$:

$$ A_x = A\cos\theta,\qquad A_y = A\sin\theta $$

Derivation: $\cos\theta =$ adjacent/hypotenuse $= A_x/A$; $\sin\theta =$ opposite/hyp
$= A_y/A$. Units follow parent (N → N, m/s → m/s). Check:
$A = \sqrt{A_x^2+A_y^2}$ returns original. ✓

On an incline angle $\theta$: weight $mg$ vertical splits into $mg\sin\theta$ down-slope
and $mg\cos\theta$ into-slope. Parallel uses sine, perpendicular uses cosine —
because parallel side is opposite the tilt angle. WAEC asks this yearly.

Bearing conversion: bearing $\phi$ from north: north-component $= A\cos\phi$,
east-component $= A\sin\phi$. From east (standard position): $A_x = A\cos\theta$,
$A_y = A\sin\theta$. State reference or lose the direction mark.

### 4.3 Parallelogram law — adding two arrows

Place tails together, complete parallelogram, diagonal from common tail is resultant $R$.
By cosine rule on the triangle with sides $A$, $B$ and included angle $(180°-\theta)$:

$$ R = \sqrt{A^2 + B^2 + 2AB\cos\theta} $$

where $\theta$ is the angle between the vectors tail-to-tail.

Special cases:

- Same direction $\theta = 0°$: $R = A + B$. ✓ (cos0 = 1, perfect square).
- Opposite $\theta = 180°$: $R = |A - B|$. ✓ (cos180 = −1).
- Perpendicular $\theta = 90°$:

$$ R = \sqrt{A^2 + B^2} $$

Pythagoras. 3-4-5 (6-8-10, 5-12-13) triples dominate JAMB — spot them for 10-second answers.

Direction of $R$ from $A$:

$$ \tan\phi = \frac{B\sin\theta}{A + B\cos\theta} $$

Derivation: resolve $B$ into $B\cos\theta$ along $A$ and $B\sin\theta$ across;
opposite/adjacent of the combined right triangle. For $\theta = 90°$,
$\tan\phi = B/A$. ✓

Unit check: $A$, $B$, $R$ share units (all N, all m/s). Angle dimensionless (degrees/radians).
Never add N to m/s — homogeneity applies to vectors too.

### 4.4 Triangle law + polygon (head-to-tail)

Put head of first to tail of second; closing side from first tail to last head is resultant.
Three vectors in equilibrium form a closed triangle (net zero). Four form a closed quadrilateral.
This is the force-board practical: three tensions balance → triangle closes.

Scale drawing method (WAEC accepts): choose scale (e.g., 1 cm = 10 N), draw to protractor
accuracy, measure resultant length, convert back. Parallax-free ruler + sharp pencil = mark.

### 4.5 Lami's theorem (three-force equilibrium)

If three concurrent forces $F_1, F_2, F_3$ balance, each is proportional to the sine of
the angle between the other two:

$$ \frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma} $$

where $\alpha$ is opposite $F_1$ (between $F_2$ and $F_3$), etc.
Derivation: closed triangle + sine rule. Condition: concurrent (meet at a point),
coplanar, net zero. Hanging mass with two strings is the standard: $T_1, T_2, W$.

Example: mass 10 kg hangs ($W = 100$ N), strings at 30° and 60° to horizontal.
Angles between forces: opposite 100 N is 90°, etc. Solve $T_1/\sin150° = ...$.
Full worked in examples.

### 4.6 Relative velocity

$$ v_{AB} = v_A - v_B = v_A + (-v_B) $$

Reverse $B$'s arrow, add. River crossing: boat velocity relative to water + water
relative to ground = boat relative to ground. Shortest-time crossing: aim straight
across; drift $= v_{river}\times t$. Shortest-path (no drift): aim upstream at
$\sin\theta = v_{river}/v_{boat}$.

Rain-man, plane-wind, two cars at a junction: all $v_{rel}$ subtraction.
JAMB sets numbers like 3 m/s east + 4 m/s north → 5 m/s diagonal. Spot triples.

### 4.7 Dot and cross (awareness for field/moment chapters)

- $A\cdot B = AB\cos\theta$ (scalar): work $W = F\cdot d$. Max when parallel.
- $|A\times B| = AB\sin\theta$ (vector): moment $\tau = r\times F$. Max when perpendicular.
- WAEC rarely computes these in SSCE, but recognition questions appear.

## 5. Graph/Geometry Reading + Practical Setup

**Geometry reading rules:**

- Longer arrow = bigger magnitude (to stated scale).
- Arrowhead = direction; double-check tail-to-tail vs head-to-tail before applying formula.
- Closed polygon = equilibrium ($R = 0$). Gap = resultant.
- Steeper $y$-component dominance: compare $A\sin\theta$ vs $A\cos\theta$ at a glance.
- Bearing: always from north clockwise; standard position from east anticlockwise.
  Convert explicitly: "bearing 060° = 30° above east axis."

**WAEC force-board practical (full-marks protocol):**

Apparatus: force board, three pulleys, hangers + slotted masses, white paper, protractor,
ruler, set squares.

1. Fix paper, mark centre O, run three strings over pulleys with known masses
   (weights $W = mg$).
2. Let settle (no touching table/frame), mark string directions with two dots each.
3. Remove, draw lines through O, measure the three inter-angles with protractor ($\alpha,\beta,\gamma$);
   check sum $= 360°$.
4. Table: force (N) | opposite angle | $F/\sin(\text{angle})$. Three rows + mean check.
5. Verify Lami: three ratios equal within experimental error (5–10%).
   Or draw closed triangle to scale and confirm closure.
6. Precautions: pulleys frictionless (oil/light touch, ensure free spin); strings light/inextensible;
   centre knot at O only; avoid parallax on protractor; masses don't touch table; draught-free.

**Method marks:** diagram [1], angle sum check [1], table with units [2],
Lami substitution [2], conclusion "ratios equal → equilibrium verified" [1],
precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy classification + magnitude [4 marks]

Classify: distance, displacement, speed, velocity, mass, weight, work, force.

**Solution:**

Scalars: distance, speed, mass, work [2 — 0.5 each].
Vectors: displacement, velocity, weight, force [2].
One-line reason: vectors need direction; weight $= mg$ down [included].
Trick: "a car at 60 km/h" (speed, scalar) vs "60 km/h north" (velocity, vector).

### Example 2 — Perpendicular resultant, JAMB triple [5 marks]

Forces 6 N east and 8 N north act on a body. Find resultant magnitude and direction.

**Solution:**

$R = \sqrt{6^2+8^2} = \sqrt{100} = 10\,\mathrm{N}$ [2: formula 1, value 1].
$\tan\phi = 8/6 = 1.333 \Rightarrow \phi = 53.1°$ north of east [2].
Unit + direction stated [1]. Spot 6-8-10 → answer in 15 s.

### Example 3 — General angle parallelogram [7 marks]

Forces 5 N and 8 N at 60° between them. Find $R$.

**Solution:**

$$ R = \sqrt{5^2+8^2+2(5)(8)\cos60°} = \sqrt{25+64+80(0.5)} = \sqrt{129} \approx 11.4\,\mathrm{N} $$

Formula [1], $\cos60° = 0.5$ [1], substitution [2], arithmetic [2], unit [1].
Direction: $\tan\phi = 8\sin60/(5+8\cos60) = 6.93/9 = 0.77 \Rightarrow \phi \approx 37.6°$
from 5 N [bonus]. JAMB options cluster near 11 and 12 — compute $2AB\cos\theta$ carefully.

### Example 4 — Resolution on incline (WAEC favourite) [8 marks]

Block weight 200 N on 30° smooth incline. Find down-slope and normal components.
What holds it in equilibrium?

**Solution:**

- Down-slope $= W\sin\theta = 200\sin30° = 100\,\mathrm{N}$ [3].
- Normal $= W\cos\theta = 200\cos30° = 173.2\,\mathrm{N}$ [3].
- Holding force $= 100\,\mathrm{N}$ up-slope (equilibrant) [1]; normal balances 173.2 N [1].
- Diagram with $mg$ vertical, components along/across slope required for full marks.
- Frictionless assumed; with friction $F = \mu R$ caps the hold.

### Example 5 — Lami equilibrium [9 marks]

A 100 N load hangs from two strings making 60° and 30° with the horizontal
(on left and right). Find tensions $T_1, T_2$.

**Solution:**

Angles at knot: between $T_1$ and $W$: $90°+30° = 120°$? Standard setup:
left string 60° above horizontal, right 30° above horizontal, weight down.
Inter-angles: opposite $T_1$ (right side): $90°+60° = 150°$; opposite $T_2$: $90°+30° = 120°$;
opposite $W$: $180°-60°-30°+180°$? Cleaner: triangle angles 30-60-90.
Use resolution instead (safer under time):

$$ T_1\cos60° = T_2\cos30°,\qquad T_1\sin60° + T_2\sin30° = 100 $$

From first: $T_1(0.5) = T_2(0.866) \Rightarrow T_1 = 1.732T_2$ [3].
Sub: $1.732T_2(0.866) + 0.5T_2 = 100 \Rightarrow 1.5T_2 + 0.5T_2 = 100 \Rightarrow T_2 = 50\,\mathrm{N}$ [3].
$T_1 = 86.6\,\mathrm{N}$ [2]. Units + check ($T_1^2+T_2^2 = 100^2$ since 90° between strings) [1].
Lami form accepted equivalently.

### Example 6 — Relative velocity / river crossing [9 marks]

Boat speed in still water 4 m/s aims straight across a 200 m river flowing at 3 m/s.
Find (a) resultant ground speed, (b) crossing time, (c) drift downstream, (d) landing bearing.

**Solution:**

- (a) Perpendicular: $v = \sqrt{4^2+3^2} = 5\,\mathrm{m/s}$ [2].
- (b) Cross-component only: $t = 200/4 = 50\,\mathrm{s}$ [2].
- (c) Drift $= 3 \times 50 = 150\,\mathrm{m}$ [2].
- (d) $\tan\theta = 3/4 \Rightarrow \theta = 36.9°$ downstream from straight-across;
  bearing computed from north per diagram [2]; units [1].
- To land straight opposite, aim upstream $\sin\theta = 3/4 \Rightarrow 48.6°$ [extension].

## 7. Diagrams (3)

```diagram
{"title": "Parallelogram vs triangle addition", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "arrow", "from": [150, 350], "to": [400, 350], "label": "A=6N east"}, {"type": "arrow", "from": [150, 350], "to": [280, 180], "label": "B=8N north-ish"}, {"type": "arrow", "from": [150, 350], "to": [530, 180], "label": "R diagonal"}, {"type": "arrow", "from": [600, 350], "to": [800, 350], "label": "A head-to-tail"}, {"type": "arrow", "from": [800, 350], "to": [800, 150], "label": "B"}, {"type": "arrow", "from": [600, 350], "to": [800, 150], "label": "R closes"}]}
```

*Caption: Left — tails together, diagonal is R (parallelogram). Right — head-to-tail,
closing side is R (triangle). Both give $R^2 = A^2+B^2+2AB\cos\theta$; 90° → Pythagoras.*
**Label this for marks:** tails, heads, angle θ between tails, R arrowhead, scale.

```diagram
{"title": "Resolution + incline components", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "arrow", "from": [300, 400], "to": [600, 250], "label": "A at theta: Ax=Acos, Ay=Asin"}, {"type": "arrow", "from": [300, 400], "to": [600, 400], "label": "Ax adjacent"}, {"type": "arrow", "from": [600, 400], "to": [600, 250], "label": "Ay opposite"}, {"type": "box", "x": 700, "y": 350, "w": 200, "h": 60, "label": "slope theta"}, {"type": "arrow", "from": [800, 300], "to": [800, 420], "label": "mg down"}, {"type": "arrow", "from": [800, 300], "to": [700, 360], "label": "mg sin down-slope"}]}
```

*Caption: Horizontal shadow = cosine, vertical = sine. On a slope the same tilt
splits weight into $mg\sin\theta$ (slides) and $mg\cos\theta$ (presses).*
**Label this for marks:** θ at tail, adjacent/hypotenuse labels, slope angle, mg vertical.

```diagram
{"title": "Lami force board + river crossing", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "circle", "x": 300, "y": 250, "r": 15, "label": "knot O"}, {"type": "arrow", "from": [300, 250], "to": [150, 150], "label": "T1"}, {"type": "arrow", "from": [300, 250], "to": [450, 150], "label": "T2"}, {"type": "arrow", "from": [300, 250], "to": [300, 400], "label": "W down"}, {"type": "arrow", "from": [700, 400], "to": [700, 150], "label": "boat 4 m/s across"}, {"type": "arrow", "from": [700, 400], "to": [900, 400], "label": "river 3 m/s"}, {"type": "arrow", "from": [700, 400], "to": [900, 150], "label": "resultant 5 m/s"}]}
```

*Caption: Board — three tensions meet at O; opposite-angle sines proportional (Lami).
River — cross + drift add head-to-tail; diagonal is ground track, drift = flow × time.*
**Label this for marks:** O, three angles summing 360°, river width vs drift sides.

## 8. Solved Demo

**WAEC theory (10 marks, ~12 min).** *State triangle law [3], and use it to show
three forces in equilibrium form a closed triangle. A 60 N and 80 N force act at 90°.
Find resultant [4]. State two vector examples besides force [3].*

Model:

- Triangle law statement: head-to-tail, closing side [3].
- Equilibrium → net zero → last head meets first tail → closed [3: logic 2, sketch 1].
- $R = \sqrt{60^2+80^2} = 100\,\mathrm{N}$ at $\tan^{-1}(80/60) = 53.1°$ [4: formula 1,
  subst 1, value 1, direction+unit 1].
- Vectors: velocity, displacement, acceleration, momentum — any two [3? scaled to 2+1].
  Total 10. Draw triangle even if asked only in words — diagram mark is free.

**JAMB speed MCQ (30 s).** *A vector of 10 N at 30° to horizontal has vertical component?
A. 5 N B. 8.66 N C. 10 N D. 5.77 N.*

Log: vertical = sine (opposite). $\sin30° = 0.5$ → 5 N? Wait: 10·sin30 = 5.
But 30° to horizontal → vertical small → 5 N plausible; 8.66 is horizontal ($10\cos30$)
trap. **Answer A.** If angle were to vertical, swap. Read reference line first.

Second: *Two velocities 3 m/s and 4 m/s at right angles. Resultant? A. 7 B. 5 C. 1 D. 25.*
Triple → 5. **B in 10 s.** Never pick 7 (scalar sum) or 25 (forgot root).

## 9. Practice (18)

**MCQ (10):**

1. Which is a vector? A. work B. energy C. velocity D. power
2. Two forces 3 N, 4 N perpendicular. Resultant? A. 7 N B. 5 N C. 1 N D. 12 N
3. Horizontal component of 20 N at 60° above horizontal? A. 10 N B. 17.3 N C. 20 N D. 34.6 N
4. Three forces in equilibrium satisfy? A. Pythagoras B. Lami C. Hooke D. Ohm
5. Distance vs displacement: which is true? A. both vectors B. both scalars C. distance scalar, displacement vector D. reverse
6. Boat 5 m/s across, river 12 m/s. Ground speed? A. 17 B. 13 C. 7 D. 60
7. Equilibrant is? A. equal to resultant B. opposite resultant C. half resultant D. zero
8. $F = 10$ N at bearing 090° points? A. north B. south C. east D. west
9. Weight vs mass: A. both kg B. both N C. mass kg scalar, weight N vector D. reverse
10. $A\cdot B$ max when angle? A. 0° B. 90° C. 180° D. 45°

**WAEC structured (5):**

11. (a) Define scalar and vector with two examples each [4].
    (b) Forces 6 N and 8 N at 60°. Compute resultant [5]. Total [9].
12. A 500 N block on 30° incline. Find parallel and normal components [4].
    What force holds it? [2]. Sketch [2]. Total [8].
13. State Lami's theorem [3]. A 40 N load hangs from symmetric strings at 60° to
    horizontal each. Find tension [5]. Total [8].
14. Boat 6 m/s straight across 180 m river, current 4.5 m/s. Find time, drift,
    ground speed [6]. How to land straight opposite? [2]. Total [8].
15. Describe force-board experiment to verify Lami, including table and two precautions [8].

**Fill blank (3):**

16. Vertical component of $A$ at angle θ above horizontal is ______.
17. Three balanced concurrent forces form a ______ triangle.
18. SI unit of momentum is ______.

## 10. Answer Key With Steps

1. **C** — others are scalars.
2. **B** — 3-4-5.
3. **A** — $20\cos60° = 10$; B is vertical trap ($20\sin60$).
4. **B** — Lami; Pythagoras only for 90°.
5. **C**.
6. **B** — $\sqrt{25+144} = 13$ (5-12-13 triple).
7. **B** — equal magnitude, opposite direction.
8. **C** — 090° = east (000 north, 090 east, 180 south, 270 west).
9. **C**.
10. **A** — $\cos0 = 1$; 90° gives zero.
11. (a) Scalar: magnitude only (mass, time) [1+1]; vector: +direction (force, velocity) [1+1].
    (b) $R = \sqrt{36+64+2(6)(8)(0.5)} = \sqrt{148} \approx 12.2\,\mathrm{N}$ [5:
    formula 1, cos60 1, subst 1, value 1, unit 1].
12. Parallel $500\sin30 = 250$ N [2]; normal $500\cos30 = 433$ N [2];
    hold 250 N up-slope [2]; labelled tilt diagram [2].
13. Statement + condition (concurrent, equilibrium) [3]; symmetric → vertical comps share load:
    $2T\sin60° = 40 \Rightarrow T = 40/(2\times0.866) = 23.1\,\mathrm{N}$ [5].
14. $t = 180/6 = 30$ s [2]; drift $4.5\times30 = 135$ m [2]; $v = \sqrt{36+20.25} = 7.5$ m/s [2];
    aim upstream $\sin\theta = 4.5/6 \Rightarrow 48.6°$ [2].
15. Setup + angles + table + Lami check [6]; precautions: frictionless pulleys, light strings,
    no table contact, parallax-free [any two, 2].
16. $A\sin\theta$.
17. closed.
18. $\mathrm{kg\,m/s}$ (or $\mathrm{N\,s}$).

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Adding 6+8 = 14 for perpendicular | Scalar habit | Pythagoras for 90°; cosine rule generally |
| Using cos for vertical | Reference blindness | Horizontal = cos (from horizontal); vertical = sin; draw triangle |
| Bearing from east | Compass confusion | Bearing 000 = north clockwise; convert explicitly |
| Mass in newtons | Weight blur | Mass kg scalar; weight $mg$ N vector down |
| Lami on 4 forces | Over-generalise | Lami is 3 concurrent forces only; use resolution for more |
| Triangle gap ignored | Sketch sloppiness | Gap = resultant; closed = zero |
| $\theta$ head-to-head vs tail-to-tail | Angle misread | Parallelogram $\theta$ is tail-to-tail; convert if needed |
| Relative velocity adds instead of subtracts | Sign error | $v_{AB} = v_A - v_B$; reverse B then add |
| Equilibrant = resultant | Direction drop | Same size, opposite arrow |
| Scale drawing freehand | Mark loss | Stated scale + protractor + measured conversion |

## 12. Formula Sheet

- $A_x = A\cos\theta$, $A_y = A\sin\theta$ (θ from x-axis/horizontal).
- $R = \sqrt{A^2+B^2+2AB\cos\theta}$; $\perp \Rightarrow \sqrt{A^2+B^2}$;
  $\tan\phi = B\sin\theta/(A+B\cos\theta)$.
- Lami: $F_1/\sin\alpha = F_2/\sin\beta = F_3/\sin\gamma$ (3 concurrent, equilibrium).
- Incline: parallel $mg\sin\theta$, normal $mg\cos\theta$.
- Relative: $v_{AB} = v_A - v_B$; crossing $t = width/v_{cross}$, drift $= v_{flow}\cdot t$.
- Triples: 3-4-5, 6-8-10, 5-12-13. Bearings: 000 N, 090 E, 180 S, 270 W.

## 13. Checklist + Next

- ☐ 15 scalars + 15 vectors from memory
- ☐ Resolution both axes + incline pair without hesitation
- ☐ Parallelogram + direction formula + 3 triples
- ☐ Lami statement + 3-force solution in <4 min
- ☐ River/relative setup + drift reasoning
- ☐ Force-board practical recited + precautions

**Next:** → phy-03-linear-motion (vectors in one dimension with time: SUVAT).
