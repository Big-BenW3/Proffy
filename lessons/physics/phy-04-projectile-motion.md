---
topic_id: phy-04-projectile-motion
title: Projectile and Circular Motion
formulas:
  - "T = 2u\\sin\\theta/g"
  - "H = u^2\\sin^2\\theta/2g"
  - "R = u^2\\sin 2\\theta/g"
  - "F_c = mv^2/r = m\\omega^2 r"
  - "a_c = v^2/r,\\ \\omega = v/r"
prerequisites:
  - phy-02-scalars-vectors (resolution)
  - phy-03-linear-motion (SUVAT)
outcomes:
  - Derive T, H, R from first principles
  - Apply 45-degree max-range and symmetry shortcuts
  - Solve centripetal force/acceleration problems
---

# phy-04 — Projectile and Circular Motion

## 1. Hook — Super Eagles Free Kick and Harmattan Mango

A Super Eagles striker curls a free kick: ball rises, hangs, dips into the net.
A harmattan mango falls off while the branch whips sideways in wind.
A danfo takes Ojota roundabout at speed — you slide outward.
All three are the same physics: motion with a centre-seeking price to pay.

Projectiles = horizontal uniform motion PLUS vertical free fall, independent.
Circular motion = speed constant, direction turning, so a centre force must act.
JAMB sets 2–3 per year (range at 45°, max height, centripetal $mv^2/r$).
WAEC Paper 2 derives $R$, $H$, $T$ and asks "show 45° gives max range".

**After this lesson:** resolve $u$ into $u\cos\theta$/$u\sin\theta$, run vertical SUVAT
for $T$/$H$, multiply by horizontal for $R$, and point $F_c$ to the centre every time.

## 2. Nigerian Real World

- **Free kick, Lagos stadium.** Keeper 25 m away, ball $20\,\mathrm{m/s}$ at 30°.
  Range $= u^2\sin60°/g \approx 34.6$ m — overshoots; lower angle or speed.
  Strikers solve projectiles by feel.
- **Pure-water sachet throw.** Tossed horizontally off a bridge: horizontal $v$ stays
  (ignore air), vertical grows $gt$. Lands ahead-down — independence in action.
- **Harmattan mango + wind.** Vertical drop + horizontal gust = diagonal path.
  Separate axes, separate SUVAT, same $t$.
- **Ojota roundabout.** Tyres grip inward; your body wants straight (inertia).
  Too fast ($v^2/r$ exceeds $\mu g$) → skid outward. Speed bumps force $v$ down.
- **NEPA ceiling fan.** Blades at constant $\omega$: tip $v = \omega r$ fastest,
  centre slowest; bearings supply $F_c$. Wobble = unbalanced $F_c$.
- **Borehole bucket swing.** Whirl bucket overhead: rope tension supplies $F_c$;
  release → tangent, not radial. Common trap: "centrifugal" is inertia, not a real force.
- **Durbar horse display.** Galloping circle: friction + lean supply centre force;
  lean angle satisfies $\tan\theta = v^2/rg$.

## 3. Terminology Encyclopaedia

| Quantity | Unit | Symbol | Street meaning | Exam definition |
|---|---|---|---|---|
| Projectile | — | — | Anything thrown/flying free | Body with only gravity ( + negligible air) after launch |
| Trajectory | m shape | — | Path in air (parabola) | $y = x\tan\theta - gx^2/2u^2\cos^2\theta$ |
| Time of flight | s | T | How long in air | Vertical round trip; $2u\sin\theta/g$ (level) |
| Max height | m | H | Top of arc | $v_y = 0$ point; $u^2\sin^2\theta/2g$ |
| Range | m | R | How far lands | Horizontal × T; $u^2\sin2\theta/g$ |
| Angle of projection | ° | θ | Launch tilt above horizontal | 45° max range (level, no air) |
| Horizontal component | m/s | $u_x$ | Forward keeper | $u\cos\theta$, constant (no $a_x$) |
| Vertical component | m/s | $u_y$ | Up fighter vs gravity | $u\sin\theta$, $a_y = -g$ |
| Angular velocity | rad/s | ω | How fast angle eaten | $\omega = \theta/t = v/r$; $2\pi f$ |
| Centripetal accel | m/s² | $a_c$ | Turning price, centre-seeking | $v^2/r = \omega^2 r$, always to centre |
| Centripetal force | N | $F_c$ | Rope/friction/grip pulling in | $mv^2/r$; supplied by tension, friction, gravity |
| Period (circle) | s | T | One round time | $2\pi r/v = 2\pi/\omega$ |
| Frequency | Hz | f | Rounds per second | $1/T = \omega/2\pi$ |
| Radian | rad | — | Angle by arc/radius | $2\pi$ rad = 360°; $s = r\theta$ |

Level-ground assumption unless stated (launch = landing height). Otherwise split
rise + fall or use $y$-SUVAT with $s_y = -h$.

## 4. Deep Dive — Derivations (KaTeX + Unit Checks)

### 4.1 Independence + resolution

$$ u_x = u\cos\theta,\qquad u_y = u\sin\theta $$

Horizontal: $a_x = 0$ → $x = u_x t$ (uniform). Vertical: $a_y = -g$ (up positive) →
SUVAT. Same clock $t$ links them. Units m/s each ✓.

Trajectory: $t = x/u_x$, $y = u_y t - \tfrac{1}{2}gt^2$:

$$ y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta} $$

Quadratic in $x$ → parabola. ✓ Dimensions: $x\tan\theta$ [L], second term
$[LT^{-2}][L^2]/[L^2T^{-2}] = [L]$ ✓.

### 4.2 Time of flight $T = 2u\sin\theta/g$

Level ground: net vertical displacement $s_y = 0$. $s_y = u_y T - \tfrac{1}{2}gT^2 = 0$:

$$ T(u_y - \tfrac{1}{2}gT) = 0 \;\Rightarrow\; T = \frac{2u_y}{g} = \frac{2u\sin\theta}{g} $$

Units $\mathrm{(m/s)/(m/s^2)} = \mathrm{s}$ ✓. Horizontal projection ($\theta = 0$):
$T$ from drop height instead: $h = \tfrac{1}{2}gT^2 \Rightarrow T = \sqrt{2h/g}$.

### 4.3 Max height $H = u^2\sin^2\theta/2g$

At top $v_y = 0$. Time-free vertical: $v_y^2 = u_y^2 - 2gH = 0$:

$$ H = \frac{u_y^2}{2g} = \frac{u^2\sin^2\theta}{2g} $$

Units $\mathrm{(m^2/s^2)/(m/s^2)} = \mathrm{m}$ ✓. Vertical throw ($\theta = 90°$):
$H = u^2/2g$ (matches phy-03). Horizontal throw: $H = h$ given.

### 4.4 Range $R = u^2\sin2\theta/g$

Horizontal distance during $T$:

$$ R = u_x T = (u\cos\theta)\left(\frac{2u\sin\theta}{g}\right)
= \frac{2u^2\sin\theta\cos\theta}{g} = \frac{u^2\sin2\theta}{g} $$

since $2\sin\theta\cos\theta = \sin2\theta$. Units
$\mathrm{(m^2/s^2)/(m/s^2)} = \mathrm{m}$ ✓.

Max range: $\sin2\theta \le 1$, max at $2\theta = 90° \Rightarrow \theta = 45°$:

$$ R_{max} = u^2/g $$

Complementary angles ($\theta$, $90°-\theta$) give same $R$ (sin2θ equal).
JAMB shortcut: 15°↔75°, 30°↔60° same range. At 45°, $H = R/4$ (since
$H = u^2(0.5)/2g = u^2/4g$).

### 4.5 Horizontal projection shortcut

Launched horizontal $u$ from height $h$: $T = \sqrt{2h/g}$, $R = u\sqrt{2h/g}$,
impact $v_y = gT$, impact speed $\sqrt{u^2+v_y^2}$ at $\tan\phi = v_y/u$ below horizontal.

### 4.6 Circular motion: $a_c = v^2/r$, $F_c = mv^2/r$

Uniform circle: speed $|v|$ constant, direction rotates. Velocity change $\Delta v$
points to centre (vector triangle similar to arc triangle, $\Delta v/v = \Delta s/r$
→ $\Delta v/\Delta t = v^2/r$):

$$ a_c = \frac{v^2}{r} = \omega^2 r,\qquad \omega = \frac{v}{r} = \frac{2\pi}{T} = 2\pi f $$

Units $\mathrm{(m^2/s^2)/m} = \mathrm{m/s^2}$ ✓. Newton II:

$$ F_c = ma_c = \frac{mv^2}{r} = m\omega^2 r $$

Units $\mathrm{kg\cdot m/s^2} = \mathrm{N}$ ✓. Direction ALWAYS to centre;
velocity tangent. Suppliers: string tension (whirl), friction (car), gravity (satellite),
normal+banking (velodrome), electrostatic (electron orbit — Rutherford).

No "centrifugal force" in inertial frame — outward slide is inertia (Newton I).
In rotating frame it appears as pseudo-force; WAEC expects "centripetal supplied by…"
wording, never centrifugal as agent.

Period: $T = 2\pi r/v = 2\pi/\omega$. Satellite: $GMm/r^2 = mv^2/r \Rightarrow v = \sqrt{GM/r}$
(links to phy-16 gravitation awareness).

## 5. Graph Reading + Practical Setup

**Trajectory sketch rules:** symmetric parabola (level ground); peak at $T/2$;
steeper launch → higher $H$, shorter $R$ past 45°. Mark $u$, $\theta$, $H$, $R$,
axes $x$/$y$. WAEC awards sketch marks for labelled peak + range.

**Circular graphs:** $F_c$ vs $v^2$ straight through origin, slope $m/r$;
$T^2$ vs $r$ straight (centripetal via pendulum/conical). v-t for circle is sinusoidal
per component — SHM link.

**Practical (range vs angle, or conical pendulum):**

Apparatus: projectile launcher/spring gun, carbon paper + white sheet, protractor,
metre rule, stopwatch, plumb line.

1. Fix $u$ (same compression), vary $\theta$ 15°–75° in 15° steps.
2. Fire 3× per angle, mean landing mark; measure $R$ from launch point vertical.
3. Table $\theta/°$, $\sin2\theta$, $R/\mathrm{m}$; plot $R$ vs $\sin2\theta$ → straight,
   slope $u^2/g$; or note max at 45°.
4. Precautions: same $u$ (same setting), landing paper fixed, normal protractor view,
   draught-free, repeat + mean, level base.

Marks: table + units [2], plot [2], slope/45° conclusion [2], precautions [2].

## 6. Worked Examples (6)

### Example 1 — Easy components [4 marks]

$u = 20\,\mathrm{m/s}}$, $\theta = 30°$. Find $u_x, u_y$.

**Solution:** $u_x = 20\cos30° = 17.3\,\mathrm{m/s}$ [2]; $u_y = 20\sin30° = 10\,\mathrm{m/s}$ [2].
Check $\sqrt{17.3^2+10^2} = 20$ ✓.

### Example 2 — T, H, R full [9 marks]

Ball $u = 20\,\mathrm{m/s}}$, $\theta = 30°$, $g = 10$. Find $T, H, R$.

**Solution:**

- $T = 2(20)(0.5)/10 = 2.0\,\mathrm{s}$ [3].
- $H = (20^2)(0.25)/20 = 400(0.25)/20 = 5.0\,\mathrm{m}$ [3].
- $R = (400)(\sin60°)/10 = 40(0.866) = 34.6\,\mathrm{m}$ [3].
- Units + "level ground assumed" note. At 60° same $R$, $H = 15$ m (higher).

### Example 3 — JAMB 45° shortcut [4 marks]

Projectile range 40 m at 45°. Find $u$ ($g = 10$).

**Solution:** $R_{max} = u^2/g \Rightarrow u = \sqrt{Rg} = \sqrt{400} = 20\,\mathrm{m/s}$ [4:
formula 1, rearr 1, value 1, unit 1]. 10-second question if 45° spotted.

### Example 4 — Horizontal projection [7 marks]

Plane drops relief horizontally at 60 m/s from 125 m ($g = 10$). Find $T$, $R$, impact $v$.

**Solution:**

- $T = \sqrt{2(125)/10} = \sqrt{25} = 5\,\mathrm{s}$ [2].
- $R = 60\times5 = 300\,\mathrm{m}$ [2].
- $v_y = 10\times5 = 50\,\mathrm{m/s}$; impact $= \sqrt{60^2+50^2} = \sqrt{6100} \approx 78.1\,\mathrm{m/s}$
  at $\tan^{-1}(50/60) = 39.8°$ below horizontal [3].

### Example 5 — Centripetal (car + bucket) [8 marks]

(a) 800 kg car rounds 50 m bend at 20 m/s. $F_c$? (b) 2 kg bucket whirled 1 m radius,
3 rev/s. Tension?

**Solution:**

- (a) $F_c = 800(400)/50 = 6400\,\mathrm{N}$ [3: formula 1, subst 1, value+unit 1].
  Friction supplies; if $\mu mg < 6400$ skids [1].
- (b) $\omega = 2\pi(3) = 18.85\,\mathrm{rad/s}$ [1]; $F = m\omega^2 r = 2(355.3)(1) = 710.6\,\mathrm{N}$ [3].
  Direction to centre; release → tangent.

### Example 6 — Complementary + proof [9 marks]

(a) Show 45° max range [4]. (b) Ranges at 30° and 60° with $u = 30$, $g = 10$ [3].
(c) $H$ at 45° vs $R$ relation [2].

**Solution:**

- (a) $R \propto \sin2\theta \le 1$, max $\sin2\theta = 1 \Rightarrow \theta = 45°$ [4].
- (b) $\sin60° = \sin120° = 0.866$ both → $R = 900(0.866)/10 = 77.9\,\mathrm{m}$ each [3].
- (c) $H_{45} = u^2(0.5)/2g = u^2/4g = R_{max}/4$ [2].

## 7. Diagrams (3)

```diagram
{"title": "Projectile components + trajectory", "canvas": {"width": 1000, "height": 500}, "primitives": [{"type": "arrow", "from": [150, 400], "to": [350, 280], "label": "u at theta: ux=ucos, uy=usin"}, {"type": "arrow", "from": [150, 400], "to": [850, 400], "label": "R range"}, {"type": "circle", "x": 500, "y": 220, "r": 12, "label": "H peak vy=0"}, {"type": "arrow", "from": [850, 400], "to": [850, 200], "label": "g down all flight"}]}
```

*Caption: Horizontal uniform (equal $x$ ticks per second); vertical free fall
(widening $y$ gaps). Peak $v_y = 0$ but $v_x$ remains — velocity never zero (level case).*
**Label this for marks:** $u_x$, $u_y$, $H$, $R$, $g$ arrow, 45° note.

```diagram
{"title": "Circular centre force", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "circle", "x": 350, "y": 225, "r": 120, "label": "orbit r"}, {"type": "circle", "x": 470, "y": 225, "r": 18, "label": "mass"}, {"type": "arrow", "from": [470, 225], "to": [350, 225], "label": "Fc to centre"}, {"type": "arrow", "from": [470, 225], "to": [470, 100], "label": "v tangent"}, {"type": "arrow", "from": [750, 300], "to": [950, 300], "label": "release -> tangent, not radial"}]}
```

*Caption: $F_c$ in, $v$ sideways. Cut the rope and the stone flies tangent
(inertia), never outward along the radius. Name the supplier (tension/friction/gravity).*
**Label this for marks:** centre, radius, $F_c$ inward, $v$ tangent 90°.

```diagram
{"title": "Range vs angle + conical setup", "canvas": {"width": 1000, "height": 450}, "primitives": [{"type": "axes", "origin": [100, 350], "x_end": [500, 350], "y_end": [100, 100], "label": "theta vs R: peak 45"}, {"type": "arrow", "from": [100, 350], "to": [500, 120], "label": "rises to 45, symmetric"}, {"type": "circle", "x": 750, "y": 150, "r": 20, "label": "bob"}, {"type": "arrow", "from": [750, 150], "to": [750, 60], "label": "string: T cos supports mg"}]}
```

*Caption: $R$ symmetric about 45° (30° = 60°). Conical pendulum: vertical tension
component balances weight, horizontal supplies $F_c$ — circular analogue of resolution.*
**Label this for marks:** 45° peak, complementary pair, tension components.

## 8. Solved Demo

**WAEC theory (10 marks).** *Derive $R = u^2\sin2\theta/g$ for level ground [6].
State why 45° is max [2]. Give two applications [2].*

Model: resolve [1]; $T = 2u\sin\theta/g$ via $s_y = 0$ [2]; $R = u_xT$ [1];
trig $2\sin\cos = \sin2\theta$ [1]; box [1]. Max: $\sin2\theta_{max} = 1$ → 45° [2].
Apps: sports (javelin/shot), warfare (artillery), irrigation jets, high jump — any two [2].

**JAMB speed MCQ.** *A stone whirled horizontally is released. It moves?
A. radially out B. tangent C. to centre D. straight down instantly.*

Log: string supplies $F_c$ in; cut → no force (ignoring gravity instant) → Newton I
straight-line tangent. A is centrifugal myth — out. C is before release — out.
D is after gravity bends path — later, not instant direction. **B in 15 s.**

## 9. Practice (18)

**MCQ (10):**

1. Max range angle (level, no air)? A. 30° B. 45° C. 60° D. 90°
2. At peak, vertical velocity? A. max B. zero C. = $u$ D. = $u_x$
3. Horizontal acceleration (no air)? A. g B. 0 C. −g D. $u$
4. $u = 20$ at 30°, $u_y$? A. 10 B. 17.3 C. 20 D. 34.6 m/s
5. Same speed 30° and 60° ranges? A. different B. equal C. double D. zero
6. Centripetal direction? A. tangent B. outward C. to centre D. along axis
7. $F_c$ for 2 kg, 3 m/s, 1.5 m? A. 6 N B. 12 N C. 18 N D. 4 N
8. Release whirled stone → ? A. radial B. tangent C. spiral D. stop
9. $H$ at 45° vs $R_{max}$? A. equal B. $R/4$ C. $R/2$ D. $2R$
10. ω for 2 rev/s? A. 2π B. 4π C. π D. 2 rad/s

**WAEC (5):**

11. Derive $T = 2u\sin\theta/g$ from $s_y = 0$ [4]. Find $T$ for $u = 30$, $\theta = 30°$, $g = 10$ [2]. Total [6].
12. Ball $25\,\mathrm{m/s}}$ at 37° ($\sin≈0.6$, $\cos≈0.8$), $g = 10$. Find $H$ and $R$ [6]. Why $R$ same at 53°? [2]. Total [8].
13. 1000 kg car at 15 m/s on 100 m bend. Find $F_c$ [4]. What supplies it? What if wet? [3]. Total [7].
14. Horizontally projected $40\,\mathrm{m/s}}$ from 80 m. Find $T$, $R$ ($g = 10$) [5]. Impact angle? [3]. Total [8].
15. Describe experiment to show range max at 45°, table + two precautions [8].

**Fill blank (3):**

16. Range formula is $R = $ ______.
17. Centripetal force $F_c = $ ______.
18. At 45° max range, $H = $ ______.

## 10. Answer Key With Steps

1. **B**.
2. **B** — $v_x$ remains.
3. **B**.
4. **A** — $20(0.5)$; B is $u_x$ trap.
5. **B** — complementary ($\sin60 = \sin120$).
6. **C**.
7. **B** — $2(9)/1.5 = 12$.
8. **B**.
9. **B**.
10. **B** — $2\pi f = 4\pi$.
11. $0 = u_yT-\tfrac{1}{2}gT^2 \Rightarrow T = 2u_y/g$ [4]; $= 2(15)/10 = 3$ s [2].
12. $H = (625)(0.36)/20 = 11.25$ m [3]; $R = 625(2·0.6·0.8)/10 = 60$ m [3];
    $53° = 90-37$, $\sin2\theta$ equal [2].
13. $F_c = 1000(225)/100 = 2250$ N [4]; tyre friction (banking helps) [2]; wet → μ drops → skid unless slower [1].
14. $T = \sqrt{160/10} = 4$ s [2]; $R = 160$ m [2]; $v_y = 40$, $\tan\phi = 1 \Rightarrow 45°$ below horizontal [4? scaled 3].
15. Vary θ, fixed $u$, 3× mean, table θ/R, peak 45° [6]; precautions: fixed paper, same launch, normal view [2].
16. $u^2\sin2\theta/g$.
17. $mv^2/r$ ($= m\omega^2r$).
18. $R/4$.

## 11. Misconception Clinic

| Mistake | Why | Fix |
|---|---|---|
| Velocity zero at peak | Forgets $v_x$ | Only $v_y = 0$; speed $= u\cos\theta$ |
| $a = 0$ at peak | Confuses $v$ and $a$ | $a = g$ down entire flight, even at top |
| Range max at 90° | Higher = farther myth | $R \propto \sin2\theta$; 90° → zero range |
| Horizontal $v$ decays | Air intuition | No-air SSCE: $u_x$ constant; state assumption |
| Centrifugal as real force | Feeling pushed out | Inertia; name inward supplier instead |
| Release flies radial | Rope-direction error | Tangent (Newton I); draw 90° at release |
| $T$ same for all heights | Level formula abuse | Unequal heights → solve $s_y$ quadratic |
| Degrees in $\omega$ formula | Unit mix | $\omega$ rad/s; convert rev → $2\pi$ |
| $R$ same means $H$ same | Symmetry overreach | Complementary $R$ equal, higher angle higher $H$ |
| $F_c$ work changes KE | Force-direction blur | $F_c \perp v$ → no work, speed constant |

## 12. Formula Sheet

- $u_x = u\cos\theta$, $u_y = u\sin\theta$; $x = u_xt$, $y = u_yt-\tfrac{1}{2}gt^2$.
- $T = 2u\sin\theta/g$; $H = u^2\sin^2\theta/2g$; $R = u^2\sin2\theta/g$; $R_{max} = u^2/g$ at 45°.
- Horizontal shot: $T = \sqrt{2h/g}$, $R = uT$.
- Circle: $\omega = v/r = 2\pi/T = 2\pi f$; $a_c = v^2/r = \omega^2r$; $F_c = mv^2/r$.

## 13. Checklist + Next

- ☐ Resolve $u$ both ways in <20 s
- ☐ $T$, $H$, $R$ derived + 45° proof recited
- ☐ Complementary shortcut + $H = R/4$ at 45°
- ☐ Horizontal-shot trio ($T$, $R$, impact angle)
- ☐ $F_c$ direction + supplier named every problem
- ☐ Triples + $\sin2\theta$ values memorised

**Next:** → phy-05-newton-laws-friction (forces that launch and bend motion).
