---
topic_id: phy-12-lenses-mirrors
title: Lenses, Mirrors and Optical Instruments
formulas:
  - "P = 1/f\\ (dioptre)"
  - "1/f = 1/u + 1/v"
  - "M = v/u = h_i/h_o"
  - "R = 2f"
  - "1/f = 1/u + 1/v\\ (mirror,\\ real\\ positive)"
prerequisites:
  - phy-11-reflection-refraction (Snell, n, TIR)
  - phy-01-measurements-units (1/u, 1/v tables)
outcomes:
  - Apply 1/f = 1/u+1/v with Cartesian vs real-positive signs
  - Predict image (position/size/type) for any u vs f case
  - Solve power, combination and instrument (eye, camera, projector) questions
---

# phy-12 — Lenses, Mirrors and Optical Instruments

## 1. Hook — Mama's Reading Glasses, Danfo Side Mirror, Phone Camera

Mama holds the newspaper farther each year, then buys convex (+) glasses — converging
lenses add power her eyes lost. Danfo's side mirror shrinks traffic — convex mirror,
wide view, always virtual. Your phone camera hunts focus — lens-to-sensor $v$ adjusts
until $1/f = 1/u+1/v$ clicks sharp. One equation plus power $P = 1/f$ runs spectacles,
cameras, projectors, microscopes and telescopes.

WAEC: lens/mirror $u$-$v$ table + $1/u$-$1/v$ plot ($f$ from intercept/slope),
ray diagrams for 6 object positions, defect corrections, instrument comparisons.
JAMB: $f$ arithmetic, $M = v/u$, power dioptres, combination $1/F = 1/f_1+1/f_2$.

**After this lesson:** sign convention locked, 6-case image table recited,
$f$ by formula/graph/$uv/(u+v)$, power combos, eye defects fixed.

## 2. Nigerian Real World

- **Reading glasses (+2.50 D).** $f = 1/2.5 = 0.40$ m convex. Presbyopia/myopia/hyperopia
  corrections are dioptre additions. Optician trial lenses sum powers.
- **Danfo convex mirror.** $f$ negative; image virtual/diminished/erect; field wide.
  "Objects closer" warning = $M < 1$ minifies.
- **Phone camera.** Tiny $f$ (~4 mm), huge power (~250 D). Focus = move lens (voice coil)
  to satisfy $1/f$. Portrait blur = wide aperture, shallow depth.
- **Church projector.** Slide ($u$ just outside $f$) → giant real inverted $v$ on screen.
  $M = v/u \approx 20$×. Slide inserted upside-down (inversion).
- **Borehole inspection mirror.** Dentist/concave search mirror magnifies ($u < f$,
  virtual erect behind). Shaving/car headlamp same $u<f$ vs $u=f$ beam tricks.
- **Harmattan sun + magnifier fire.** Convex focuses sun to burning $F$ — scouts light
  tissue at focal point. Never eye-test the sun.
- **NEPA security mirror.** Convex dome high corner: one mirror watches whole shop;
  image small but complete.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Focal length | m | f | Lens/mirror power reach | Parallel beam meets; convex/concave +$f$, concave lens/convex mirror −$f$ (real-positive) |
| Power | dioptre | P | Bending strength | $1/f$ ($f$ in metres); + convex, − concave/diverging |
| Object distance | m/cm | u | Thing to lens | Always + (real object) in school convention |
| Image distance | m/cm | v | Screen to lens | + real (opposite side lens / same side mirror), − virtual |
| Magnification | — | M | Size ratio | $v/u = h_i/h_o$; $>1$ enlarged; $-$ inverted (Cartesian) |
| Real image | — | — | Catchable on screen | Rays meet; inverted (single lens/mirror) |
| Virtual image | — | — | Behind mirror/lens illusion | Rays diverge; trace-back; erect; no screen |
| Centre curvature | m | R/C | Sphere centre | $R = 2f$; concave mirror $C$ in front |
| Principal axis/focus | — | F | Centre line / meeting point | $F$ at $f$; $2F$ at $2f$ ($R$) |
| Combination | D/m | F | Stacked lenses | Contact: $P = P_1+P_2$; $1/F = 1/f_1+1/f_2$ |
| Accommodation | D | — | Eye autofocus | Ciliary flexes lens; near point ~25 cm young |
| Myopia/hyperopia | D lens | — | Short/long sight | Concave (−) for myopia; convex (+) for hyperpia; astigmatism cylindrical |
| Camera/projector | — | — | Box + lens + screen | Camera $u\gg f$, $v\approx f$, diminished; projector $u\approx f$, huge $v$ |
| Microscope/telescope | — | — | Two-lens zoom | Compound: objective + eyepiece; astronomical: $M = f_o/f_e$ |

Sign choice (use ONE, state it): WAEC accepts real-positive ($u$+, real $v$+, virtual −)
or Cartesian (light +x, distances from pole, heights up +). Below uses real-positive
with $M = v/u$ (state "real is positive").

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Power $P = 1/f$ (dioptre)

$$ P = \frac{1}{f\ (\mathrm{metres})},\qquad 1\,\mathrm{D} = 1\,\mathrm{m^{-1}} $$

Shorter $f$ → stronger. Glasses +2.00 D + +1.00 D stacked $\approx$ +3.00 D ($f \approx 33$ cm).
Cameras $f = 4$ mm → $P = 250$ D. Human eye $\approx 60$ D relaxed. Sign: converging +,
diverging −.

### 4.2 Lens/mirror $1/f = 1/u+1/v$ (real-positive)

Similar triangles (chief + parallel rays) give:

$$ \frac{1}{f} = \frac{1}{u} + \frac{1}{v} $$

Units $\mathrm{m^{-1}}$ each ✓. Rearranged workhorses:

$$ f = \frac{uv}{u+v},\qquad v = \frac{uf}{u-f},\qquad M = \frac{v}{u} = \frac{h_i}{h_o} $$

Check $u = v = 2f$: $1/f = 2/2f$ ✓ (same-size inverted at $2F$).
$u \to \infty$: $v \to f$ (sun at focus). $u = f$: $v \to \infty$ (searchlight beam).
$u < f$ convex: $v$ negative → virtual magnified behind ($M > 1$ erect).

Mirror same form (real-positive: distances in front +). Convex mirror $f$ negative →
$v$ always negative (virtual). $R = 2f$.

### 4.3 Six-case image table (convex lens / concave mirror)

| $u$ | $v$ | $M$ | Type |
|---|---|---|---|
| $\infty$ | $f$ | ~0 | real point |
| $>2f$ | $f<v<2f$ | $<1$ | real inverted diminished (camera/eye) |
| $=2f$ | $=2f$ | $=1$ | real inverted same (photocopier 1:1) |
| $f<u<2f$ | $>2f$ | $>1$ | real inverted magnified (projector) |
| $=f$ | $\infty$ | $\infty$ | beam to infinity (headlamp) |
| $<f$ | negative ($\|v\|>u$) | $>1$ | virtual erect magnified (loupe/shaving) |

Concave lens / convex mirror: always virtual erect diminished ($|v|<f$, $M<1$) —
memorise as one line.

### 4.4 Linearisation: $1/v$ vs $1/u$ plot

$$ \frac{1}{v} = -\frac{1}{u} + \frac{1}{f} $$

Slope −1 (check!), intercepts $1/f$ on both axes. Or $uv/(u+v) = f$ constant per row —
WAEC accepts mean $f$. $1/v$-$1/u$ line must be straight; curved points → misread $u$/$v$
(zero of metre rule / lens centre vs holder edge).

### 4.5 Instruments + eye

Camera: $u$ large → $v \approx f$ on film/sensor; aperture controls brightness/depth.
Projector: $u$ just $>f$ → $v$ huge; slide inverted (real inversion).
Human eye: cornea+lens focus on retina; ciliary accommodation; near 25 cm, far ∞.
Myopia (long ball / strong lens): far blur → concave (−) diverges to shift focus back.
Hyperopia (short / weak): near blur → convex (+) converges.
Presbyopia: old stiff lens → bifocal. Astigmatism: cylindrical (uneven curvature).
Compound microscope: objective tiny $f$ real magnified ($M_o = v/f_o$), eyepiece loupe
($M_e = D/f_e$); total product. Astronomical telescope normal adjustment: $M = f_o/f_e$,
length $f_o+f_e$, final inverted (terrestrial adds erector).

## 5. Graph Reading + Practical Setup

**Ray-diagram rules (label for marks):** parallel → $F$; through $F$ → parallel;
through centre $C$/$O$ → straight. Intersection = image; dashed = virtual trace-back.
Arrow object + image heights give $M$ visually.

**Lens practical (Paper 3 staple):**

Apparatus: illuminated object (wire gauze + lamp), convex lens + holder, screen,
metre rule/optical bench.

1. Fix $u$ (object→lens, e.g., 25–60 cm), move screen to sharpest image; record $v$.
2. Table $u/\mathrm{cm}$, $v/\mathrm{cm}$, $1/u$, $1/v$, $f = uv/(u+v)$.
3. Plot $1/v$ vs $1/u$; intercepts $= 1/f$; or mean $f$.
4. Precautions: same height line (axis), lens vertical, brightest sharp focus hunt
   (forward-back), dark room, no parallax on rule, lens clean, repeat + mean.

Marks: table + $1/u$/$1/v$ [3], plot + intercepts [3], $f$ + cm [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy $f$ [4 marks]

$u = 30$ cm, $v = 60$ cm convex. Find $f$, $M$.

**Solution:** $f = 30(60)/90 = 20$ cm [3]; $M = 60/30 = 2$× enlarged inverted real [1].

### Example 2 — JAMB virtual check [5 marks]

Convex $f = 10$ cm, object $u = 5$ cm. Find $v$, state image.

**Solution:** $1/v = 1/10-1/5 = -1/10 \Rightarrow v = -10$ cm [3];
virtual (minus), erect, $M = 2$ magnified behind lens [2].

### Example 3 — Power + combo [6 marks]

(a) Lens $f = 25$ cm. $P$? (b) Stack with $f = -50$ cm (concave). Combined $F$?

**Solution:** (a) $f = 0.25$ m → $P = 4.00$ D [2]. (b) $P_2 = 1/(-0.50) = -2.00$ D [2];
$P = +2.00$ D → $F = 0.50$ m convex [2].

### Example 4 — Camera vs projector [6 marks]

$f = 5$ cm. (a) Distant building image distance? $M$? (b) Project $M = 10$×. Find $u$, $v$.

**Solution:** (a) $v \approx f = 5$ cm [2]; $M \approx 0$ diminished [1].
(b) $v = 10u$; $1/5 = 1/u+1/10u = 11/10u \Rightarrow u = 5.5$ cm, $v = 55$ cm [3].

### Example 5 — Mirror headlamp + shaving [6 marks]

Concave $f = 20$ cm. (a) Bulb at $F$? (b) Face at 10 cm?

**Solution:** (a) $v = \infty$ beam (parallel out) [3: formula + infinity + use].
(b) $1/v = 1/20-1/10 = -1/20 \Rightarrow -20$ cm virtual erect $2$× behind mirror [3].

### Example 6 — Graph intercept (practical style) [8 marks]

$1/v$-$1/u$ intercepts $0.05\,\mathrm{cm^{-1}}$ both axes. Find $f$.
Second set intercept $0.067\,\mathrm{cm^{-1}}$. $f$? Mean?

**Solution:** $f = 1/0.05 = 20$ cm [3]; second $1/0.067 = 14.9 \approx 15$ cm [3];
mean $17.5$ cm — investigate (different lens or misread?) [2: mean 1, comment 1].

## 7. Diagrams (3)

```diagram
{"title": "Convex 6 cases + concave always", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "arrow", "from": [100, 300], "to": [900, 300], "label": "axis: 2F F O F 2F"}, {"type": "box", "x": [380, 220, 400, 240], "w": 20, "h": 160, "label": "lens O"}, {"type": "arrow", "from": [200, 300], "to": [200, 200], "label": "object u"}, {"type": "arrow", "from": [650, 300], "to": [650, 380], "label": "image v inverted"}]}
```

*Caption: Parallel→F, through F→parallel, through O straight. Beyond $2F$ shrinks;
inside $F$ flips virtual behind. Concave lens always small virtual same side.*
**Label this for marks:** $F$/$2F$ both sides, three rays, $u$/$v$ brackets, $M$ note.

```diagram
{"title": "Mirror rays + sign rule", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "box", "x": 200, "y": 120, "w": 30, "h": 200, "label": "concave mirror"}, {"type": "arrow", "from": [500, 200], "to": [200, 200], "label": "parallel -> F"}, {"type": "arrow", "from": [500, 100], "to": [200, 250], "label": "through F -> parallel"}]}
```

*Caption: Front = real (+). Convex $f$ negative → $v$ always negative (virtual).
Shaving inside $F$ magnifies; headlamp at $F$ throws beam.*
**Label this for marks:** $F$/$C$, normal at vertex, real vs virtual side.

```diagram
{"title": "1/v vs 1/u line + bench", "canvas": {"width": 1000, "height": 400}, "primitives": [{"type": "axes", "origin": [120, 320], "x_end": [450, 320], "y_end": [120, 80], "label": "1/u vs 1/v: slope -1, cut 1/f"}, {"type": "box", "x": 600, "y": 250, "w": 60, "h": 80, "label": "object"}, {"type": "box", "x": 700, "y": 240, "w": 30, "h": 100, "label": "lens"}, {"type": "box", "x": 800, "y": 250, "w": 60, "h": 80, "label": "screen v"}]}
```

*Caption: Intercepts read $1/f$ directly; slope −1 checks arithmetic.
Bench axis must align heights; hunt sharpest focus both directions.*
**Label this for marks:** intercept values, slope −1, $u$/$v$ brackets.

## 8. Solved Demo

**WAEC theory (10 marks).** *Draw convex-lens images for $u > 2f$ and $u < f$ [6].
State uses of each [2]. Define power [2].*

Model: two ray diagrams with $F$/$2F$, three rays, image arrows [6: 3 each].
Uses: camera/eye (diminished) vs loupe (magnified) [2]. $P = 1/f$ dioptres ($f$ metres) [2].

**JAMB speed MCQ.** *Convex $f = 20$ cm, $u = 30$ cm. $v$?
A. 12 B. 60 C. 20 D. 10 cm.*

Log: $f = uv/(u+v) \Rightarrow 20 = 30v/(30+v) \Rightarrow 600+20v = 30v \Rightarrow v = 60$.
**B in 20 s.** Trap A swaps formula.

## 9. Practice (18)

**MCQ (10):**

1. $P$ for $f = 50$ cm? A. 0.5 B. 2 C. 50 D. 0.02 D
2. $u = v = 40$ cm convex. $f$? A. 80 B. 40 C. 20 D. 10 cm
3. $u < f$ convex gives? A. real small B. virtual magnified C. point D. beam
4. Convex mirror always? A. real enlarged B. virtual diminished C. real same D. no image
5. $M = v/u = 0.2$ means? A. 5× enlarged B. diminished C. inverted only D. virtual only
6. Myopia corrected by? A. convex B. concave C. cylindrical only D. plane
7. Telescope normal $M$? A. $f_e/f_o$ B. $f_o/f_e$ C. $f_o+f_e$ D. $1/f$
8. Contact $+3$ D + $-1$ D? A. +2 D B. +4 D C. −4 D D. +3 D
9. Projector slide placed? A. $<f$ B. just $>f$ C. at $2f$ D. at ∞
10. $R = 30$ cm mirror. $f$? A. 60 B. 30 C. 15 D. 7.5 cm

**WAEC (5):**

11. Define $f$, $v$, $M$ [3]. $u = 25$, $v = 75$ cm. Find $f$, $M$, image type [5]. Total [8].
12. Convex $f = 15$ cm. Find $v$ for $u = 45$, $30$, $10$ cm + types [6]. Which is camera? [2]. Total [8].
13. Glasses −2.00 D. $f$? [2]. Defect? [2]. Why concave? [2]. Total [6].
14. Microscope vs telescope (two differences + one $M$ formula each) [6]. Why projector slide inverted? [2]. Total [8].
15. Describe lens $f$ practical with $1/v$-$1/u$ plot + two precautions [8].

**Fill blank (3):**

16. Power unit is ______.
17. $1/f = 1/u + $ ______.
18. $R = $ ______.

## 10. Answer Key With Steps

1. **B** — $1/0.5$.
2. **C** — $40(40)/80$.
3. **B**.
4. **B**.
5. **B** — $M<1$.
6. **B** — diverge.
7. **B**.
8. **A** — add.
9. **B** — huge $v$.
10. **C** — $R/2$.
11. Defs [3]; $f = 25(75)/100 = 18.75$ cm [2]; $M = 3$ [1]; real inverted magnified [2].
12. $v = 22.5$ (real small) [2]; $30$ (same) [2]; $-30$ (virtual big) [2]; $u>f$ far = camera [2].
13. $f = -0.50$ m [2]; myopia [2]; diverge to push focus back [2].
14. Near vs far, $M$ product vs ratio, inverted both (normal) [4]; formulas [2]; real inversion flips [2].
15. Bench + table + plot + intercepts [5]; axis/sharp/dark/repeat any two [2]; cm [1].
16. dioptre (m⁻¹).
17. $1/v$.
18. $2f$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| $f$ cm into $P$ | Metre forget | $f$ metres; 25 cm → 0.25 → 4 D |
| Sign chaos | Convention swap | Fix real-positive, state it, carry − for virtual |
| Virtual on screen hunt | Type blur | Virtual = no screen; trace-back only |
| $M$ sign panic | Convention mix | Size $= |v|/u$; sign = orientation per stated rule |
| Concave magnifies | Wishful | Diverging always minifies (single) |
| Projector slide upright | Inversion miss | Insert upside-down; real inverts |
| $u$ lens-to-holder edge | Zero error | Centre-to-centre; check bench zero |
| $R = f$ | Factor 2 drop | $R = 2f$; $2F$ = centre |
| Combination adds $f$ | Reciprocal skip | Add $P$, $1/f$ — not $f$ |
| Eye far point confusion | Defect flip | Myopia far blur (concave); hyper near blur (convex) |

## 12. Formula Sheet

- $P = 1/f$ (m); contacts add: $P = \Sigma P_i$, $1/F = \Sigma 1/f_i$.
- $1/f = 1/u+1/v$; $f = uv/(u+v)$; $M = v/u = h_i/h_o$; $R = 2f$.
- Six cases (convex): ∞→$f$; $>2f$ small; $2f$ same; $f$–$2f$ big; $f$→∞; $<f$ virtual big.
- $1/v = -1/u+1/f$ (slope −1, cuts $1/f$); telescope $M = f_o/f_e$.

## 13. Checklist + Next

- ☐ Sign rule stated + applied
- ☐ Six cases + diverging one-liner
- ☐ $f$ three ways (formula/graph/$uv$ mean)
- ☐ $P$ metres + combos
- ☐ Instruments + defects matched

## Appendix A — Speed Drill Booster (10 Rapid-Fire, Answers Inline)

1. $f = 40$ cm convex. $P$? → $2.50$ D.
2. $u = v = 30$ cm. $f$? → $15$ cm ($uv/(u+v)$).
3. $u < f$ convex gives? → Virtual erect magnified (loupe).
4. Convex mirror always? → Virtual diminished erect ($M < 1$).
5. $M = 0.25$ means? → Quarter-size image.
6. Myopia fixed by? → Concave (−) diverging lens.
7. Contact $+4$ D + $-1$ D? → $+3$ D ($f \approx 33$ cm).
8. Projector slide at? → Just beyond $f$ (huge real $v$).
9. $R = 40$ cm mirror. $f$? → $20$ cm ($R/2$).
10. Telescope normal $M$? → $f_o/f_e$; length $f_o+f_e$.

## Appendix B — WAEC Wording Bank

- "Lens power $P = 1/f$ in dioptres ($f$ in metres); converging lenses take positive $f$
  and diverging negative; in contact powers add, $P = P_1+P_2$."
- "The mirror/lens equation $1/f = 1/u+1/v$ with magnification $M = v/u = h_i/h_o$
  predicts position and size: beyond $2F$ diminished, at $2F$ same-size, $F$–$2F$ magnified,
  inside $F$ virtual magnified (convex lens); diverging optics always give virtual diminished."
- "A camera forms a diminished real image near $f$; a projector places the slide just beyond
  $f$ for a magnified real image; myopia is corrected with concave lenses and hyperopia
  with convex, with $1/v$–$1/u$ intercepts each reading $1/f$."
- Practical closer: "I aligned object, lens and screen on one axis at equal heights,
  moved the screen forward and back to the sharpest focus, read $u$ and $v$ to the lens
  centre normally, and repeated readings to obtain the mean $f = uv/(u+v)$."

## Appendix C — 5-Minute Recall (Say Aloud, No Notes)

1. $P = 1/f$ with $f$ in ______.
2. $u < f$ convex gives ______ image, $M$ ______ 1.
3. $1/v$–$1/u$ slope is ______ and cuts read ______.
4. Myopia: ______ lens; hyperopia: ______ lens.
5. $R = 2f$; at $u = 2F$ the image is ______ (size/type).

*Answers: metres; virtual erect magnified, >; −1, $1/f$; concave, convex; same-size real inverted.*

**Next:** → phy-13-electrostatics-fields (charges at rest push without touching).
