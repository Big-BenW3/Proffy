---
topic_id: phy-03-linear-motion
title: Linear Motion and Equations of Motion
formulas:
  - "v = u + at"
  - "s = ut + \\tfrac{1}{2}at^2"
  - "v^2 = u^2 + 2as"
  - "v = \\Delta x/\\Delta t, a = \\Delta v/\\Delta t"
  - "s = \\tfrac{(u+v)}{2}t"
objectives:
  - Distinguish distance/displacement, speed/velocity, acceleration
  - Apply SUVAT equations to free fall and braking problems
  - Interpret x-t and v-t graphs (slope, area)
  - Solve terminal velocity and g = 10 m/s^2 estimations
---

## Detailed Notes (580 words)

**Kinematics terms.** Distance total path (scalar, m); displacement change of position (vector). Speed $=$ distance/time; velocity $=$ displacement/time ($\mathrm{m\,s^{-1}}$). Acceleration $a = \Delta v/\Delta t$ ($\mathrm{m\,s^{-2}}$). Retardation = negative acceleration.

**Uniform motion.** Constant velocity: $s = vt$. Non-uniform needs SUVAT with constant $a$:
$$v = u+at,\quad s = ut+\tfrac12 at^{2},\quad v^{2}=u^{2}+2as,\quad s=\tfrac{(u+v)}2 t$$
Choose equation missing the unasked variable. $u$ initial, $v$ final, $a$ acceleration, $s$ displacement, $t$ time.

**Free fall.** $a = g \approx 10\,\mathrm{m\,s^{-2}}$ downwards (JAMB uses 10). Dropped ($u=0$): $v=gt$, $h=\tfrac12 gt^{2}$, $v^{2}=2gh$. Time to fall $h$: $t=\sqrt{2h/g}$. Thrown up: at max height $v=0$, time up $t=u/g$, max height $H=u^{2}/2g$, total time $2u/g$. Symmetry: return speed $=$ projection speed (no air).

**Graphs.** $x$-$t$: slope $=$ velocity; straight = uniform, curve = accelerated. $v$-$t$: slope $=$ acceleration, area under $=$ displacement. Horizontal $v$-$t$ = uniform velocity ($a=0$). $a$-$t$ area $=$ change in velocity. WAEC often asks description + calculation from graph: count squares or $\tfrac12 bh$ for triangle.

**Terminal velocity.** Falling in fluid: drag $\propto v$ grows until drag+upthrust $=$ weight, net $F=0$, constant $v_T$. Lighter/smaller $v_T$ lower. Also relevant for raindrops, parachute, Millikan drop.

**Derivation logic for WAEC.** From $a=(v-u)/t$ → $v=u+at$. Average velocity with uniform $a$ is $(u+v)/2$, so $s=\tfrac{(u+v)}2t$. Substitute $v$ gives $s=ut+\tfrac12at^{2}$; eliminate $t$ gives $v^{2}=u^{2}+2as$. WAEC sometimes asks derive — memorise two-line chain. Sign convention: take upward positive, then $a=-g$ for free fall; or downward positive with $a=+g$. Never mix.

**Stopping and reaction.** Thinking distance $=v\,t_{react}$ ($\propto v$), braking $=v^{2}/2\mu g$ ($\propto v^{2}$). Total stopping grows faster than speed — road-safety explanation question. Oil-drop/ ticker-tape: dots spacing grows = acceleration; equal spacing = uniform; $a$ from $s_2-s_1$ between consecutive taps $a=\Delta s/T^{2}$ where $T$ tap period.

**Units and graph traps.** $u,v$ in $m/s$, $a$ $m/s^{2}$, $s$ $m$, $t$ $s$. If $u$ given $km/h$, divide 3.6 first. $v$-$t$ intercept = $u$, slope = $a$; $s$-$t$ slope = $v$, curvature = $a$ sign. Negative $v$ area below axis counts as displacement negative but distance positive — WAEC distinguishes distance (total path) vs displacement (area with sign).

**Ticker-tape numbers.** 50 Hz tapper makes 50 dots/s so period T=0.02 s. Six spaces =0.1 s? Actually 5 intervals =0.1 s. Velocity between tapes = length/0.1 s. Acceleration from two velocities over time. Oil-drop on car: wider spacing faster. Free-fall g by trapdoor: g=2h/t^2. Always average repeated drops.

**Reaction drill.** Reaction 0.3 s at 20 m/s adds 6 m thinking. Wet mu halves doubles braking. Ticker 10 cm in 0.1 s is 1 m/s. Always state surround rounding 3 s.f. and g=10 used.

### Worked Example (WAEC marks)

Car from rest accelerates $2\,\mathrm{m\,s^{-2}}$ for $5\,s$. Find distance.
- List: $u=0$, $a=2$, $t=5$, $s=?$ [1]
- Choose $s=ut+\tfrac12 at^{2}$ [1]
- Subst $s=0+\tfrac12(2)(25)=25$ [2]
- Unit m, answer $25\,m$ [1]. Graph check: $v=10\,m/s$, area $\tfrac12\times5\times10=25\,m$.

Drop stone from $45\,m$ ($g=10$): $t=\sqrt{2\times45/10}=3\,s$, $v=30\,m/s$.

### JAMB Speed Tricks + Unit Traps
- $g=10$ shortcut: $h=5t^{2}$ for dropped object ($h$ in m, $t$ in s). $20\,m \to 2\,s$.
- $v^{2}=2gh$: $v=\sqrt{20h}\approx 4.47\sqrt h$. $h=20\,m \to v=20\,m/s$.
- Convert $km/h$ to $m/s$ ÷3.6 before SUVAT. $s$ must be metres.
- Trap: braking distance $\propto u^{2}$ (double speed → 4× distance).
- Trap: $v$-$t$ area = displacement, not distance if direction reverses — take magnitudes.

```diagram
{"title": "v-t graph uniform acceleration", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [120, 500], "x_end": [900, 500], "y_end": [120, 80], "label": "t (s) vs v (m/s)"}, {"type": "arrow", "from": [120, 400], "to": [800, 150], "label": "v=u+at slope=a"}, {"type": "box", "x": 120, "y": 150, "w": 680, "h": 350, "label": "area = displacement"}]}
```

## Quiz
**JAMB MCQ**
1. $v$-$t$ slope gives: A. displacement B. acceleration C. speed D. distance — Answer: B.
2. Stone dropped from $20\,m$ ($g=10$), time: A. $1\,s$ B. $2\,s$ C. $4\,s$ D. $20\,s$ — Answer: B ($\sqrt{40/10}=2$).
3. Car $u=5$, $a=2$, $t=4$, $s$? A. $28\,m$ B. $36\,m$ C. $20\,m$ D. $13\,m$ — Answer: B ($20+16$).
4. At max height projectile vertical $v$: A. max B. zero C. $u$ D. $g$ — Answer: B.
5. Area under $v$-$t$: A. acceleration B. displacement C. force D. power — Answer: B.
6. Doubling speed quadruples: A. time B. braking distance C. acceleration D. mass — Answer: B.
**WAEC Step Check**
1. Body $u=10\,m/s$, $a=-2\,m/s^{2}$ for $3\,s$. Find $v$, $s$. Marking: $v=u+at=4\,m/s$ [2], $s=ut+\tfrac12at^{2}=21\,m$ [2].
2. Sketch $v$-$t$ for uniform deceleration to rest and show distance. Marking: axes labelled [1], straight line down to t-axis [1], area triangle stated [1], $s=\tfrac12 v_0 t$ [1].
**Fill Blank**
- SI unit of acceleration is ______. Answer: $\mathrm{m\,s^{-2}}$ (metre per second squared).
