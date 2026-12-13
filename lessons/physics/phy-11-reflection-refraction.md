---
topic_id: phy-11-reflection-refraction
title: Reflection, Refraction and Dispersion
formulas:
  - "i = r"
  - "n = \\sin i/\\sin r = v_1/v_2"
  - "n = 1/\\sin C"
  - "n_g = \\sin((A+D_m)/2)/\\sin(A/2)"
  - "M = v/u\\ (lateral)"
prerequisites:
  - phy-10-waves-sound (wavefronts, v = f-lambda)
  - phy-07-pressure-fluids (density/optical density analogy)
outcomes:
  - Apply i = r with normal-line discipline and no-parallax pin method
  - Compute n by Snell, real/apparent depth and critical angle
  - Trace prism minimum deviation and rainbow/dispersion for theory
---

# phy-11 — Reflection, Refraction and Dispersion

## 1. Hook — Danfo Mirror, Borehole Water Looks Shallow, Harmattan Rainbow

Danfo side mirror: "objects closer than they appear" — reflection lies usefully.
Borehole water looks knee-deep until you step in chest-deep — refraction lifts images.
Harmattan sun through a window prism throws a tiny rainbow — white splits into colours.
Mirrors ($i = r$), bending ($n = \sin i/\sin r$), trapping ($n = 1/\sin C$) run the chapter.

WAEC: plane-mirror $x = y$ + parallax method, glass-block $n$ via $\sin i$-$\sin r$ slope,
real/apparent depth $n = h/h'$, critical angle + TIR + fibre. JAMB: $i = r$ angles from
normal (not surface!), $n$ flip ($1/n$ emergent), $C$ numbers.

**After this lesson:** normal-first angles, Snell both directions, depth shift,
$C$ + TIR conditions quoted, prism/deviation sketched.

## 2. Nigerian Real World

- **Danfo mirror.** Plane: image same size, upright, laterally reversed, as far behind
  as object in front. Convex side mirror: wider view, smaller (warning text).
- **Borehole shallow illusion.** Stick looks bent/kinked at surface; pool floor lifted
  $h' = h/n$ (water $n = 4/3$ → 3 m looks 2.25 m). Spear fish below the image.
- **Harmattan rainbow.** Sun + droplets: refraction in, TIR inside, refraction out —
  red outside ($42^\circ$), violet inside. Noon overhead sun rarely makes one (angle).
- **NEPA fibre internet.** Glass fibre TIR pipes light kilometres with tiny loss;
  endoscope doctors see inside you the same way.
- **Market diamond sparkle.** Diamond $n \approx 2.4$, $C \approx 24^\circ$ — tiny critical
  → many TIRs → fire. Fake glass $n \approx 1.5$ leaks light.
- **Swimming-pool glare.** Beyond $C \approx 48.6^\circ$ (water→air) surface silvers —
  TIR mirror from below. Divers see sky only through Snell's window cone.
- **Car windscreen ghost.** Double image (front/back surface) at night — thick glass
  refraction + partial reflection.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Incident/reflected ray | — | — | In/out arrows | Meet at point on surface |
| Normal | — | — | 90° reference line | Measure $i$, $r$ from it, NOT surface |
| Angle incidence/reflection | ° | i/r | Tilt from normal | $i = r$ (reflection, any surface) |
| Plane image | — | — | Mirror twin | Virtual, upright, same size, $v = u$, lateral flip |
| Refraction | — | — | Bend at boundary | Speed change $\rightarrow$ direction change (oblique only) |
| Refractive index | — | n | Bending power | $\sin i/\sin r$ (air→medium); $c/v$; $>1$ (denser slower) |
| Snell's law | — | — | Bend rule | $n_1\sin\theta_1 = n_2\sin\theta_2$ |
| Real/apparent depth | m | h/h′ | True vs lifted | $n = h/h'$ (viewed normal); shift $= h-h'$ |
| Lateral displacement | m | e | Sideways slide | Glass slab shifts ray parallel, offset $e$ |
| Critical angle | ° | C | Last exit angle | $r = 90^\circ$ limit; $\sin C = 1/n$ |
| Total internal reflection | — | TIR | Trapped light | Denser→rarer, $i > C$, polished boundary |
| Dispersion | — | — | White → rainbow | $n$ varies with colour (violet bends most) |
| Prism deviation | ° | D/$D_m$ | Prism turn angle | Min at symmetric pass; $n$ formula |
| Optical fibre | — | — | Light pipe | Core + cladding, TIR hops; endoscope/comms |
| Mirage | — | — | Desert water lie | Hot-air gradient TIR (inferior); cold inversion superior |

Angles from normal — surface-measured "glancing" angle $= 90° - i$. JAMB gives glancing to trap.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Reflection $i = r$ (+ plane-mirror rules)

Fermat/Huygens: equal angles minimize path / match wavefronts. $i = r$ from normal,
incident/reflected/normal coplanar. Plane image: rays diverge as if from behind;
geometry gives $v = u$ (behind), magnification $M = 1$, virtual (no screen catch),
laterally inverted. Two mirrors at 90° → 3 images; parallel → infinite (barber shop).
Rotate mirror $\phi$ → ray turns $2\phi$.

### 4.2 Snell $n = \sin i/\sin r = v_1/v_2 = \lambda_1/\lambda_2$

Slowdown bends toward normal (air→glass), speedup away (glass→air):

$$ n_{12} = \frac{\sin i}{\sin r} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2} $$

$f$ unchanged (source); $\lambda$ shrinks in denser. Dimensionless ✓.
Reversibility: $_{g}n_{a} = 1/_{a}n_{g}$. Air→water $n = 4/3$, air→glass $3/2$,
glass→water $= (3/2)/(4/3) = 9/8$. State direction or invert!

### 4.3 Real/apparent depth $n = h/h'$

Object $h$ below surface, rays refract away → eyes trace back shallower $h'$:

$$ n = \frac{\text{real}}{\text{apparent}} = \frac{h}{h'},\qquad \text{shift} = h-h' $$

Normal view (small angles, $\sin\approx\tan$). 3 m pool → $3/(4/3) = 2.25$ m apparent,
shift 0.75 m. Displacement method: pin/no-parallax (see practical). Thick slab lateral
$e = t\sin(i-r)/\cos r$ (awareness; parallel emergent for slab).

### 4.4 Critical $C$ + TIR $\sin C = 1/n$

Set $r = 90°$ in Snell (denser→air):

$$ n\sin C = 1\cdot\sin90° = 1 \;\Rightarrow\; \sin C = \frac{1}{n} $$

Dimensionless ✓. Water $C = \sin^{-1}(3/4) = 48.6°$; glass $41.8°$; diamond $24.4°$.
TIR needs: (1) denser→rarer, (2) $i > C$, (3) smooth boundary.
Uses: right-angle prism (90° deviator/erector), "cat's eye" road studs, fibre, sparkling,
mirage. WAEC diagram: ray >C reflects inside, $<C$ splits.

### 4.5 Prism $D_m$ formula (symmetric pass)

Apex $A$, min deviation $D_m$ when ray symmetric ($r_1 = r_2 = A/2$):

$$ n = \frac{\sin\frac{A+D_m}{2}}{\sin\frac{A}{2}} $$

Deviation falls then rises with $i$; minimum at symmetry. Equilateral $A = 60°$,
$D_m = 40°$ glass → $n = \sin50°/\sin30° \approx 1.53$ ✓.

### 4.6 Dispersion (colour spread)

White = mixture; $n_{violet} > n_{red}$ (short λ interacts more) → violet deviates most.
Prism spectrum R-O-Y-G-B-I-V (red top for upright prism). Rainbow: drop refracts in,
TIR once (primary $42°$) / twice (secondary $51°$ reversed), refracts out.
Filters pass one colour; lenses fringe (chromatic aberration — achromat fixes).

## 5. Graph Reading + Practical Setup

**Glass-block practical (the classic Paper-3-ready plot):**

Apparatus: rectangular block, white paper, board, 4 optical pins, protractor, ruler.

1. Trace block, normal at B, incident ray with pins A,B at chosen $i$ (e.g., 20–70°).
2. View through, fix pins C,D aligned with A,B images; join emergent, measure $r$.
3. Table $i/°$, $r/°$, $\sin i$, $\sin r$; plot $\sin i$ vs $\sin r$ → straight origin, slope $= n$.
4. Or $n = \sin i/\sin r$ per row, mean. Also lateral $e$ measured for slab question.
5. Precautions: sharp pencil, thin pins vertical, block fixed (no shift), protractor normal view,
   wide $i$ spread, repeat + mean, smooth block faces.

No-parallax mirror method: pin image vs mirror image — move eye; no relative shift = coincidence.
Real-depth variant: pin above water aligns with submerged coin image.

Marks: normals drawn [1], table with $\sin$ [2], plot + slope [3], $n$ + no units [1], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Reflection angle trap [4 marks]

Ray hits mirror at 30° to surface. Find $i$, $r$, deviation.

**Solution:** $i = 90-30 = 60°$ from normal [2]; $r = 60°$ [1]; deviation $180-2(60) = 60°$? Ray turns $180-2i$? Careful: deviation $= 180°-2i$? For $i = 60$: $60°$ from reversal [1].
Trap: $i = 30$ scores zero — normal first.

### Example 2 — Snell both ways [6 marks]

Air→glass $n = 1.5$. (a) $i = 60°$, find $r$. (b) Glass→air same path reverse, find emergent.

**Solution:**

- (a) $\sin r = \sin60/1.5 = 0.866/1.5 = 0.577 \Rightarrow r = 35.3°$ [3].
- (b) Inside $35.3°$ → air: $\sin e = 1.5\sin35.3° = 0.866 \Rightarrow e = 60°$ [3: $1/n$ flip 1, value 2].
  Reversibility check.

### Example 3 — Real/apparent depth [6 marks]

Fish 3 m down ($n = 4/3$). Apparent? Spear aim correction?

**Solution:** $h' = 3/(4/3) = 2.25$ m [3]; shift 0.75 m [1]; aim 0.75 m below image [2].

### Example 4 — Critical + TIR test [7 marks]

Glass $n = 1.5$. $C$? Ray inside at 50° to normal hits air — TIR? Diamond $n = 2.4$ at same 50°?

**Solution:** $C = \sin^{-1}(1/1.5) = 41.8°$ [3]. $50 > 41.8$ → TIR, no exit [2].
Diamond $C = 24.4°$ → also TIR (even stronger) [2].

### Example 5 — Prism $D_m$ [7 marks]

Equilateral prism $A = 60°$, $D_m = 39°$. Find $n$.

**Solution:** $n = \sin((60+39)/2)/\sin30° = \sin49.5°/0.5 = 0.760/0.5 = 1.52$ [7:
formula 2, halves 1, sines 2, division 1, no-unit 1].

### Example 6 — Lateral shift + slab (WAEC style) [8 marks]

Glass slab $t = 6$ cm, $n = 1.5$, $i = 60°$. Find $r$ and $e = t\sin(i-r)/\cos r$.

**Solution:** $r = 35.3°$ (Ex 2) [2]; $i-r = 24.7°$, $\sin = 0.418$, $\cos r = 0.816$ [3];
$e = 6(0.418)/0.816 = 3.07$ cm [3: formula 1, value 1, unit 1]. Emergent parallel to incident.

## 7. Diagrams (3)

```diagram
{"title": "Mirror i=r + Snell bend", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "arrow", "from": [150, 300], "to": [300, 150], "label": "incident i from normal"}, {"type": "arrow", "from": [300, 150], "to": [450, 300], "label": "reflected r=i"}, {"type": "box", "x": 600, "y": 200, "w": 300, "h": 100, "label": "air/glass: to normal in, away out"}]}
```

*Caption: Normal is the ruler — measure from it. Into denser → toward normal;
out → away. Slab emergent stays parallel, shifted by $e$.*
**Label this for marks:** normal dashed, $i$/$r$ arcs, $n$ direction arrow.

```diagram
{"title": "Depth lift + critical cone", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 150, "y": 200, "w": 300, "h": 150, "label": "water h real"}, {"type": "arrow", "from": [300, 350], "to": [300, 150], "label": "rays bend away -> h'=h/n"}, {"type": "circle", "x": 700, "y": 250, "r": 80, "label": "Snell window 2C cone"}]}
```

*Caption: Eyes trace bent rays straight — floor lifts. Diver sees sky only inside
$2C$ cone; outside silvers (TIR). Spear below the image.*
**Label this for marks:** $h$ vs $h'$ brackets, $C$ cone angle, fish vs image dots.

```diagram
{"title": "Prism Dm + fibre hops", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "box", "x": 150, "y": 200, "w": 150, "h": 120, "label": "prism A, Dm symmetric"}, {"type": "arrow", "from": [100, 260], "to": [350, 260], "label": "white in, spectrum out"}, {"type": "box", "x": 600, "y": 200, "w": 300, "h": 80, "label": "fibre core: TIR hops"}]}
```

*Caption: Symmetric ray = minimum turn. Violet bends most (top inverted per setup).
Fibre core high-$n$, cladding low-$n$ — hops stay inside if $i > C$.*
**Label this for marks:** $A$, $D_m$, V/R ends, core/cladding tags.

## 8. Solved Demo

**WAEC theory (10 marks).** *Define $n$ [2]. Describe glass-block $n$ test with table/graph
[6]. State two TIR conditions + one use [2].*

Model: $\sin i/\sin r$ (air→medium) [2]. Pins A,B incident, C,D emergent, normals,
vary $i$, $\sin i$ vs $\sin r$ slope $= n$ [6: setup 2, readings 2, plot 2].
TIR: denser→rarer + $i>C$ (+ smooth) [1]; fibre/prism/mirage any one [1].

**JAMB speed MCQ.** *Water $n = 4/3$. Critical angle?
A. 41.8° B. 48.6° C. 33.7° D. 90°.*

Log: $\sin C = 3/4 = 0.75$ → $C \approx 48.6°$. A is glass trap. **B in 15 s.**

## 9. Practice (18)

**MCQ (10):**

1. Reflection: A. $i>r$ B. $i=r$ C. $i+r=90$ D. $i=2r$
2. $i$ measured from? A. surface B. normal C. ray D. mirror edge
3. Air→glass, ray bends? A. away B. toward normal C. straight D. back
4. $n = 1.5$, $\sin C$? A. 1.5 B. 0.667 C. 0.5 D. 1.0
5. Pool 4 m ($n=4/3$) looks? A. 4 B. 3 C. 5.33 D. 1 m
6. TIR needs? A. rarer→denser B. denser→rarer + $i>C$ C. any D. normal only
7. Slab emergent vs incident? A. parallel B. perpendicular C. reversed D. dispersed
8. Which bends most in prism? A. red B. violet C. green D. equal
9. Fibre works by? A. refraction B. TIR C. reflection $i\neq r$ D. diffraction
10. Mirage from? A. dispersion B. TIR in hot gradient C. eclipse D. lens

**WAEC (5):**

11. State reflection laws [2]. Ray 40° to surface. Find $i$, $r$ [3]. Image traits? [3]. Total [8].
12. $i = 50°$, $r = 30°$ air→medium. Find $n$ [4]. Reverse index? [2]. Total [6].
13. Tank 2.4 m water ($n=4/3$). Apparent? [3]. Shift? [2]. Aim advice? [2]. Total [7].
14. Glass $n = 1.52$. Find $C$ [3]. Two TIR uses with one-line how? [4]. Total [7].
15. Describe no-parallax plane-mirror $v = u$ test + two precautions [8].

**Fill blank (3):**

16. Snell's law: $n_1\sin\theta_1 = $ ______.
17. $\sin C = $ ______.
18. Prism spectrum order (top, upright screen): ______ bends least.

## 10. Answer Key With Steps

1. **B**.
2. **B**.
3. **B** — slower → toward.
4. **B** — $1/1.5$.
5. **B** — $4/(4/3)$.
6. **B**.
7. **A** — shifted by $e$.
8. **B**.
9. **B**.
10. **B**.
11. $i=r$ + coplanar [2]; $i = 50°$, $r = 50°$ [3: convert 2, equal 1]; virtual/upright/same-size/$v=u$/lateral [any three, 3].
12. $\sin50/\sin30 = 0.766/0.5 = 1.53$ [4]; $1/1.53 = 0.65$ [2].
13. $1.8$ m [3: formula 1, value 1, unit 1]; $0.6$ m [2]; aim below image [2].
14. $\sin^{-1}(1/1.52) = 41.1°$ [3]; fibre hops / prism reflector / diamond sparkle / mirage — any two with mechanism [4].
15. Object pin + image pin, no-parallax coincidence, $u$ vs $v$ equal [5]; fixed mirror, vertical pins, normal view [any two, 2]; table units [1].
16. $n_2\sin\theta_2$.
17. $1/n$.
18. red.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| $i$ from surface | Protractor grab | Normal first; $i = 90°-$glancing |
| $n$ direction flip | Ratio memory | Air→med $n>1$; reverse $1/n$; label arrow |
| $h'$ deeper | Lift inversion | $h' = h/n$ shallower; spear below image |
| TIR rarer→denser | Condition blur | Denser→rarer + $i>C$ only |
| $C$ in calculator °/rad | Mode error | Degrees; $\sin^{-1}(1/n)$ |
| Slab bends emergent | Shift vs turn | Parallel + offset $e$, not angled |
| White single $n$ | Dispersion miss | $n$ colour-dependent; violet max |
| Fibre = reflection $i=r$ | Mechanism blur | TIR (needs $C$), not metal mirror |
| Mirage = real water | Image trust | Gradient TIR; angle + heat cues |
| $v$ changes colour | Wave confusion | $f$ fixed; $\lambda$/$v$ shift |

## 12. Formula Sheet

- $i = r$; plane $v = u$, $M = 1$, virtual/upright/lateral.
- $n = \sin i/\sin r = v_1/v_2 = \lambda_1/\lambda_2 = h/h'$; reverse $1/n$.
- $\sin C = 1/n$; TIR denser→rarer, $i>C$. Water 48.6°, glass ~41.8°, diamond 24.4°.
- Prism $n = \sin((A+D_m)/2)/\sin(A/2)$; slab $e = t\sin(i-r)/\cos r$.

## 13. Checklist + Next

- ☐ Normal-first + $i=r$ + plane traits
- ☐ Snell both ways + $n$ trio (air-glass-water)
- ☐ Depth $h/n$ + shift + spear rule
- ☐ $C$ + TIR trio + fibre/prism/mirage lines
- ☐ Block practical + $\sin$-plot slope

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. Ray 20° to surface. $i$? → $70°$ (from normal).
2. Air→glass $n = 1.5$, $i = 30°$. $\sin r$? → $0.5/1.5 = 0.333$ → $r \approx 19.5°$.
3. Glass→air index? → $1/1.5 = 0.667$.
4. Pool 3.6 m ($n = 4/3$). Apparent? → $2.7$ m.
5. Water $C$? → $\sin^{-1}(3/4) \approx 48.6°$.
6. TIR needs? → Denser→rarer + $i > C$ (+ smooth boundary).
7. Slab emergent vs incident? → Parallel, shifted $e$.
8. Bends most in prism? → Violet (highest $n$).
9. Fibre works by? → TIR hops (core high-$n$, cladding low-$n$).
10. Mirage from? → TIR in hot-air gradient (inferior image).

## Appendix B — WAEC Wording Bank

- "The laws of reflection state that the angle of incidence equals the angle of reflection
  from the normal, with incident, reflected rays and normal coplanar; a plane mirror forms
  a virtual, upright, same-size, laterally inverted image as far behind as the object is in front."
- "Snell's law $n = \sin i/\sin r$ (air to medium) also equals $v_1/v_2$; apparent depth
  $h' = h/n$ lifts the image, so the spear must aim below what is seen."
- "Critical angle $\sin C = 1/n$ is the denser-side incidence giving $r = 90°$; beyond it
  total internal reflection traps the ray, applied in prisms, optical fibres, diamonds and mirages."
- Practical closer: "I fixed the block, used sharp vertical pins with wide angular spread,
  drew normals at each incidence, viewed the protractor normally, and plotted $\sin i$
  against $\sin r$ to obtain $n$ as the slope through the origin."

## Appendix C — 5-Minute Recall (Say Aloud, No Notes)

1. Normal-first: $i$ and $r$ from the ______.
2. Slab emergent is ______ to incident, shifted by $e$.
3. $h' = h/n$ means the image is ______ (shallower/deeper).
4. $\sin C = 1/n$ needs denser→______ and $i$ ______ $C$.
5. Prism $n$ uses $A$ and ______; violet bends ______ (most/least).

*Answers: normal; parallel; shallower; rarer, >; $D_m$, most.*

**Next:** → phy-12-lenses-mirrors ($1/f = 1/u+1/v$ imaging machines).
