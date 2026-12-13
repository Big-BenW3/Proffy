---
topic_id: phy-05-newton-laws-friction
title: Newton's Laws, Momentum and Friction
formulas:
  - "F = ma"
  - "p = mv, J = Ft = \\Delta p"
  - "m_1v_1 + m_2v_2 = m_1u_1 + m_2u_2"
  - "F_{f} \\le \\mu N, F = mg\\sin\\theta - \\mu mg\\cos\\theta"
objectives:
  - State Newton's three laws with everyday examples
  - Apply F=ma to inclined planes, pulleys and lifts
  - Use conservation of linear momentum and impulse
  - Solve limiting friction mu = F/N problems
---

## Detailed Notes (600 words)

**Laws.** 1st: body stays at rest/uniform motion unless net force acts (inertia). 2nd: $F_{net}=ma$; rate of momentum change ∝ force. 3rd: action = equal opposite reaction (rocket exhaust, gun recoil, walking). Weight $W=mg$ is gravitational force; mass inertia (kg) never changes.

**Free-body diagrams.** Draw all forces: weight down, normal $N$ ⊥ surface, tension along string, friction opposing (impending) motion, applied push/pull. Resolve along slope: $mg\sin\theta$ down-slope, $mg\cos\theta$ into slope ($N=mg\cos\theta$ on smooth incline).

**Standard systems.** Lift: apparent weight $R=m(g+a)$ accelerating up, $R=m(g-a)$ down, $R=mg$ uniform, $R=0$ free fall (weightlessness). Pulley two masses $m_1,m_2$: $a=(m_1-m_2)g/(m_1+m_2)$, $T=2m_1m_2g/(m_1+m_2)$. Inclined with friction: $a=g(\sin\theta-\mu\cos\theta)$ sliding down.

**Momentum.** $p=mv$ ($\mathrm{kg\,m\,s^{-1}}$). Impulse $J=Ft=\Delta p$ = area under $F$-$t$. Conservation in closed system: total $p$ before $=$ after (collisions, explosions, recoil). Elastic: both $p$ and KE conserved; inelastic: $p$ conserved, KE lost (bodies stick: common velocity $V=(m_1u_1+m_2u_2)/(m_1+m_2)$). Gun recoil $MV+mv=0$ → opposite directions.

**Friction.** Opposes relative motion. Static grows to limit $F_{max}=\mu_s N$; kinetic $F_k=\mu_k N$ roughly constant $<F_{max}$. $\mu$ dimensionless. On horizontal $N=mg$, so $F_{max}=\mu mg$. Angle of friction $\tan\lambda=\mu$. Ways reduce: lubricate, ball bearings, streamline, polish. Advantages: walking, brakes, belts. Disadvantages: wear, heat — same points WAEC asks.

**Impulse graphs and collisions detail.** $F$-$t$ area = $\Delta p$ even for varying force (count squares in WAEC). Elastic collision of equal masses head-on swaps velocities; equal mass hitting stationary stops dead, target takes velocity. Ball bouncing $e$ coefficient: $v_{rebound}=e\,v_{impact}$, height ratio $h_2/h_1=e^{2}$. JAMB loves drop-bounce: $2\,m$ drop, $e=0.5$ → rebound $0.5\,m$.

**Friction angle and methods.** Angle of repose $\phi$: block slips when $\tan\phi=\mu_s$. Reduce by polishing, lubricant, ball bearings (rolling < sliding), streamlining, wax. Increase when needed: tyre treads, brake pads, shoe soles, belt dressing. State two advantages (walking, gripping, braking) and two disadvantages (wear, heat, fuel waste) — standard 4-mark WAEC.

**Weight vs mass exam lines.** Mass kg scalar constant everywhere; weight $W=mg$ N vector varies with $g$ (moon $\approx1.6\,m/s^{2}$, so $60\,kg\to96\,N$). Scale in lift reads $R/m$ as kg-equivalent. Free fall both $a=g$ regardless of mass (Galileo) — heavier does not fall faster without air.

**Pulley sign drill.** Heavier side falls: net m_total times a equals weight difference. Atwood T always between the two weights (heavier> T >lighter). Lift cable T=m(g+a) same as scale. Incline normal N=mg cos theta; if also pulled up by P at angle, N reduces by P sin component. Write F=ma along slope only.

**Impulse numbers.** 2 kg 3 to 7 m/s in 2 s needs 4 Ns average 2 N. Bounce reverses sign so delta larger: -5 to +5 is 10m. Area triangle half base height quick.

### Worked Example

$5\,kg$ block pulled by $30\,N$ on rough horizontal $\mu=0.4$, $g=10$. Find $a$.
- $N=mg=50\,N$ [1]
- Friction $F=\mu N=20\,N$ [1]
- Net $F_{net}=30-20=10\,N$ [1]
- $a=F/m=2\,\mathrm{m\,s^{-2}}$ [2]. Impulse if $3\,s$: $J=10\times3=30\,Ns=\Delta p$.

Recoil check: gun $4\,kg$ fires $0.02\,kg$ at $500\,m/s$: $V=-0.02\times500/4=-2.5\,m/s$.

### JAMB Speed Tricks + Unit Traps
- $W=mg$ first: $2\,kg\to20\,N$. Never put kg into $F$ balance.
- Limiting $F=\mu R$: if applied $<\mu N$, body stays, friction $=$ applied (not max).
- Momentum always vector: assign +/− signs before equating.
- $F$-$t$ area trick faster than $a$ then $v$ for impulse questions.
- Trap: $g=10$ in JAMB unless stated 9.8; keep consistent.

```diagram
{"title": "Block on incline free-body", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "box", "x": 400, "y": 300, "w": 180, "h": 100, "label": "m block"}, {"type": "arrow", "from": [490, 300], "to": [490, 150], "label": "N"}, {"type": "arrow", "from": [490, 400], "to": [490, 550], "label": "mg"}, {"type": "vector_diagram", "vectors": [{"from": [580, 350], "to": [750, 350], "label": "applied"}, {"from": [400, 350], "to": [250, 350], "label": "friction"}], "label": "horizontal forces"}]}
```

## Quiz
**JAMB MCQ**
1. Inertia measure: A. weight B. mass C. force D. momentum — Answer: B.
2. $10\,N$ on $2\,kg$: $a$? A. $5\,m/s^{2}$ B. $20\,m/s^{2}$ C. $12\,m/s^{2}$ D. $8\,m/s^{2}$ — Answer: A.
3. Gun recoil explained by: A. 1st law B. 2nd C. 3rd + momentum conservation D. friction — Answer: C.
4. $\mu=0.5$, $N=20\,N$, $F_{max}$: A. $10\,N$ B. $40\,N$ C. $0.025\,N$ D. $100\,N$ — Answer: A.
5. Inelastic collision conserves: A. KE only B. momentum only C. both D. neither — Answer: B.
6. Lift accelerating up apparent weight: A. $m(g-a)$ B. $mg$ C. $m(g+a)$ D. zero — Answer: C.
**WAEC Step Check**
1. $3\,kg$ and $2\,kg$ joined over pulley. Find $a$, $T$ ($g=10$). Marking: $a=(3-2)10/5=2\,m/s^{2}$ [2], $T=m(g-a)=24\,N$ [2].
2. $60\,kg$ man, lift $a=2\,m/s^{2}$ up. Scale reading. Marking: $R=m(g+a)$ [1], $=720\,N$ [1], $=72\,kg$-equivalent [1], explanation [1].
**Fill Blank**
- Impulse equals change in ______. Answer: momentum.
