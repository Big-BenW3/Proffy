---
topic_id: phy-04-projectile-motion
title: Projectile and Circular Motion
formulas:
  - "T = 2u\\sin\\theta/g, H = u^2\\sin^2\\theta/2g, R = u^2\\sin2\\theta/g"
  - "R_{max} = u^2/g \\; at \\; 45^\\circ"
  - "v_x = u\\cos\\theta, v_y = u\\sin\\theta - gt"
  - "a_c = v^2/r = \\omega^2 r, F_c = mv^2/r"
objectives:
  - Resolve projectile velocity into horizontal and vertical parts
  - Compute time of flight, max height and range
  - State 45-degree max range and complementary angles property
  - Apply centripetal force to road bends and whirling stone
---

## Detailed Notes (540 words)

**Projectile idea.** Motion under gravity only (ignore air): horizontal velocity constant $v_x = u\cos\theta$, vertical accelerated $v_y = u\sin\theta - gt$. Path is parabola. Independence of motions is key: time of flight set by vertical motion.

**Formulas** (projection speed $u$, angle $\theta$, $g=10$):
$$T = \frac{2u\sin\theta}{g},\quad H = \frac{u^{2}\sin^{2}\theta}{2g},\quad R = \frac{u^{2}\sin2\theta}{g}$$
Derivation sketch: set $s_y=0$ for $T$; set $v_y=0$ for $H$; $R=v_x T$. Horizontal projection ($\theta=0$ from height $h$): $T=\sqrt{2h/g}$, $R=uT$.

**Max range.** $\sin2\theta$ max $=1$ at $2\theta=90^{\circ}$, so $\theta=45^{\circ}$, $R_{max}=u^{2}/g$. Complementary angles ($15^{\circ}$ & $75^{\circ}$, $30^{\circ}$ & $60^{\circ}$) give same $R$ for same $u$. JAMB favourite: prove or identify angle for max range.

**Energy view.** $H$ converts $\tfrac12 m(u\sin\theta)^{2}\to mgH$. Speed at height $h$: $v=\sqrt{u^{2}-2gh}$ (if projected up vertically $\theta=90^{\circ}$).

**Circular motion.** Uniform circular motion needs centre-seeking force $F_c = mv^{2}/r = m\omega^{2}r$, acceleration $a_c=v^{2}/r$ to centre. No work done (force ⊥ displacement). Examples: stone on string (tension), car on bend (friction $ \mu mg \ge mv^{2}/r$), planet orbit (gravity). Centrifugal is apparent in rotating frame — WAEC dislikes it as real force.

**Circular details for JAMB.** Angular speed $\omega=v/r=2\pi/T=2\pi f$. Period $T$ seconds per revolution. Banking angle $\tan\theta=v^{2}/gr$ lets normal provide centripetal without friction. Satellite orbit: $GMm/r^{2}=mv^{2}/r$ → $v=\sqrt{GM/r}$, period grows with $r^{3/2}$ (Kepler). Geostationary $T=24\,h$ over equator. String breaks when required $mv^{2}/r$ exceeds max tension — solve for $v_{max}=\sqrt{T_{max}r/m}$.

**Energy and independence insight.** Horizontal $KE_x=\tfrac12m(u\cos\theta)^{2}$ constant; vertical swaps $KE_y\leftrightarrow PE$. At max height $v=v_x$ minimum but non-zero (except $90^{\circ}$ shot). Time to fall from $H$ is $\sqrt{2H/g}$ symmetry. Air resistance reduces $R$, $H$, $T$ and makes descent steeper — qualitative WAEC question: range shorter, path asymmetric.

**Unit and angle traps.** $u$ in $m/s$ (if $km/h$ convert), $g$ $10\,m/s^{2}$, angles degrees. $\sin2\theta=\sin(180^{\circ}-2\theta)$ explains complementary equality. At $\theta=0$ (flat throw) $T$ formula gives zero — use cliff version $T=\sqrt{2h/g}$ instead. Never apply $R$ formula to cliff throws.

**JAMB range table.** Memorise u=20 m/s g=10: 30 deg R=34.6 m H=5 m T=2 s; 45 deg R=40 m H=10 m T=2.83 s; 60 deg R=34.6 m H=15 m T=3.46 s. Notice complementary equality and H growth with angle. Vertical shot 90 deg H=20 m T=4 s. Use these to eliminate options without calculator.

**Cliff shortcut.** Horizontal u from h: range u*sqrt(2h/g). From 20 m u=15 gives 30 m. Vertical drop time independent of u horizontal. Write both motions table side-by-side.

State g=10 and metres seconds consistently for full WAEC marks always.

### Worked Example

Ball $u=20\,m/s$ at $30^{\circ}$, $g=10$. Find $R$.
- $R=u^{2}\sin2\theta/g$ [1]
- $2\theta=60^{\circ}$, $\sin60=0.866$ [1]
- $R=400\times0.866/10=34.64\,m\approx35\,m$ [2]
- Direction along ground [1]. Trick: if $\theta=45^{\circ}$, $R=40\,m$ immediately ($u^{2}/g$).

Whirling: $m=0.5\,kg$, $v=4\,m/s$, $r=1\,m$: $F=0.5\times16/1=8\,N$.

### JAMB Speed Tricks + Unit Traps
- Memorise $\sin30=0.5$, $\sin60=0.866$, $\sin45=0.707$. $T$ at $30^{\circ}$: $T=u/g$ (since $2\times0.5=1$).
- Range same for $\theta$ and $90^{\circ}-\theta$. If $R$ same, angles sum to $90^{\circ}$.
- Horizontal $v_x$ never changes (no air) — do not apply $v=u+at$ horizontally.
- Trap: $H$ uses $\sin^{2}\theta$, not $\sin2\theta$. $R$ uses $\sin2\theta$.
- Centripetal unit N; $v$ must be $m/s$, $r$ metres.

```diagram
{"title": "Projectile parabola with components", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [80, 500], "x_end": [920, 500], "y_end": [80, 100], "label": "x range R, y height H"}, {"type": "arrow", "from": [80, 500], "to": [250, 380], "label": "u at theta"}, {"type": "box", "x": 400, "y": 200, "w": 200, "h": 80, "label": "H = u^2 sin^2 /2g"}]}
```

## Quiz
**JAMB MCQ**
1. Max range angle: A. $30^{\circ}$ B. $45^{\circ}$ C. $60^{\circ}$ D. $90^{\circ}$ — Answer: B.
2. $u=20\,m/s$, $45^{\circ}$, $R$ ($g=10$): A. $20\,m$ B. $40\,m$ C. $30\,m$ D. $10\,m$ — Answer: B.
3. Same range as $20^{\circ}$: A. $40^{\circ}$ B. $70^{\circ}$ C. $60^{\circ}$ D. $45^{\circ}$ — Answer: B ($90-20$).
4. Horizontal component: A. $u\sin\theta$ B. $u\cos\theta$ C. $u\tan\theta$ D. zero — Answer: B.
5. Centripetal force direction: A. tangential B. to centre C. outward D. along velocity — Answer: B.
6. Stone $m=2\,kg$, $v=3\,m/s$, $r=3\,m$, $F$: A. $6\,N$ B. $9\,N$ C. $18\,N$ D. $6\,W$ — Answer: A ($2*9/3=6$).
**WAEC Step Check**
1. Derive $T=2u\sin\theta/g$. Marking: $s_y=u\sin\theta\,T-\tfrac12 gT^{2}=0$ [2], factor $T$, solve [2].
2. Car $1000\,kg$, bend $r=50\,m$, $v=20\,m/s$. Min $\mu$ ($g=10$). Marking: $F_c=mv^{2}/r=8000\,N$ [2], $\mu=F/mg=0.8$ [2].
**Fill Blank**
- Projection for maximum horizontal range is ______ degrees. Answer: 45.
