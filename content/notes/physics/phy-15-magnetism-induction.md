---
topic_id: phy-15-magnetism-induction
title: Magnetism and Electromagnetic Induction
formulas:
  - "F = Bqv\\sin\\theta, F = BIL\\sin\\theta"
  - "\\varepsilon = -N\\Delta\\Phi/\\Delta t, \\Phi = BA\\cos\\theta"
  - "V_p/V_s = N_p/N_s = I_s/I_p"
  - "P_{loss} = I^2R, step-up reduces I for same P"
objectives:
  - Sketch bar, solenoid and Earth fields with direction
  - Apply Fleming left/right hand rules with equations
  - Use Faraday/Lenz laws to compute induced EMF
  - Explain transformer, power transmission and AC basics
---

## Detailed Notes (600 words)

**Magnets.** North seeks north; like repels. Field lines N→S outside, closed loops, dense = strong, never cross. Soft iron temporary (electromagnet core), steel permanent. Demagnetise: heat beyond Curie, hammer, AC decay. Magnetic keepers close loop. Earth's field: compass N points north (magnetic south near geographic north); dip/declination; neutral points cancel.

**Current fields.** Straight wire concentric circles (right-hand grip: thumb I, fingers B); $B\propto I/r$. Solenoid like bar magnet (end rule: clockwise = S). Electromagnet strength ∝ $nI$ + soft-iron core; uses bell, relay, crane, tape.

**Force.** On charge $F=Bqv\sin\theta$ (zero ∥, max ⊥); direction Fleming left (Motion $F$, Field $B$, Current $I$). On wire $F=BIL\sin\theta$. Uses: motor ($F$ both sides opposite → torque), moving-coil galvanometer $I\propto\theta$, mass spectrometer $r=mv/Bq$.

**Induction.** Relative motion changes flux $\Phi=BA\cos\theta$. Faraday $\varepsilon=-N\Delta\Phi/\Delta t$ (magnitude $N\times$ rate). Lenz minus: induced opposes change (energy conserved — push magnet in, repulsion resists). Fleming right for direction (dynamo). AC generator sine: slip rings, $\varepsilon=\varepsilon_0\sin\omega t$; DC dynamo split-ring commutator. Mutual (transformer coils) vs self (back EMF in coil, inductor).

**Transformer.** Laminated soft-iron core, $V_p/V_s=N_p/N_s=I_s/I_p$ (ideal $P$ same). Step-up $N_s>N_p$ for grid ($330\,kV$) to cut $I^{2}R$ loss ($P=VI$, low $I$ at high $V$), step-down to $240/220\,V$ home. Losses: heat ($I^{2}R$), eddy (laminate), hysteresis, flux leak — efficiency $<100\%$. Works AC only (changing flux).

**Motor vs generator contrast.** Motor: current in → force out (left-hand), split-ring reverses every half-turn to keep torque same sense, back EMF opposes supply and grows with speed. Generator: motion in → EMF out (right-hand), slip rings give AC sine, split-ring gives pulsing DC. Back EMF explains why motor starts high current then drops. State energy conversions: motor electrical→mechanical, generator mechanical→electrical.

**Earth and AC numbers.** Earth $B\approx3\times10^{-5}\,T$ horizontal component for tangent galvanometer. Mains $240\,V_{rms}$, peak $340\,V$, $50\,Hz$ ($T=20\,ms$). $V_{rms}=V_0/\sqrt2$ heating equivalent. Step-down phone charger $240\to5\,V$ ratio 48:1 turns. Transmission $10\,MW$ at $132\,kV$: $I\approx76\,A$, loss $I^{2}R$ small; at $11\,kV$ $I\approx909\,A$ loss ~144× larger — show ratio $(132/11)^{2}$ for WAEC 4 marks.

**Direction drills.** Straight wire above compass: field circles; use grip. Solenoid end viewed clockwise = South, anticlockwise = North. Falling magnet through copper ring slowed by Lenz (eddy repulsion/attraction) — drop time longer; slit ring no effect (circuit open). Eddy damping in balances, dead-beat galvanometer.

**Right-hand ordering.** Thumb motion v, forefinger field B, middle current I induced from + to - inside wire. Rotate coil flux BA cos wt EMF N Semi BA w sin wt peak at zero flux plane. RMS Irms=I0/sqrt2 heating same as DC. Rectifier diode + capacitor smooths to DC.

### Worked Example

Coil $N=100$, $A=0.02\,m^{2}$, $B$ $0\to0.5\,T$ in $0.1\,s$ ⊥. EMF?
- $\Delta\Phi=A\Delta B=0.02\times0.5=0.01\,Wb$ [1]
- $\varepsilon=N\Delta\Phi/\Delta t=100\times0.01/0.1=10\,V$ [3]
- Lenz: polarity opposes rise [1]. Transformer $N_p=200$, $N_s=1000$, $V_p=20\,V$: $V_s=100\,V$.

### JAMB Speed Tricks + Unit Traps
- $F$ max at $90^{\circ}$; zero parallel — check angle first.
- Lenz = oppose: approaching N induces N facing (repel).
- Step-up voltage → step-down current same ratio invert.
- $T=1/f$: $50\,Hz\to20\,ms$ period for AC questions.
- Units: $B$ tesla T, $\Phi$ weber Wb ($T\,m^{2}$).

```diagram
{"title": "Solenoid field + induction", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "box", "x": 200, "y": 250, "w": 400, "h": 100, "label": "solenoid N to S"}, {"type": "arrow", "from": [200, 300], "to": [100, 300], "label": "B lines loop"}, {"type": "arrow", "from": [650, 300], "to": [800, 300], "label": "magnet motion induces emf"}]}
```

## Quiz
**JAMB MCQ**
1. Field lines: A. S→N outside B. N→S outside C. cross D. open — Answer: B.
2. $F$ on charge moving ∥ $B$: A. max B. zero C. $Bqv$ D. $BIL$ — Answer: B.
3. Lenz law conserves: A. charge B. energy C. mass D. momentum — Answer: B.
4. $N_p=100$, $N_s=500$, $V_p=20V$, $V_s$: A. $4V$ B. $100V$ C. $500V$ D. $20V$ — Answer: B.
5. Transformer works on: A. DC only B. AC only C. both D. static — Answer: B.
6. Step-up for transmission to: A. raise I B. reduce $I^{2}R$ loss C. waste power D. increase R — Answer: B.
**WAEC Step Check**
1. Wire $0.5\,m$, $I=4\,A$ ⊥ $B=0.2\,T$. Find $F$ + direction rule. Marking: $F=0.4\,N$ [2], Fleming left stated [1], perpendicular [1].
2. Explain why core laminated. Marking: eddy currents [1], insulation breaks loops [1], reduces heat [1], raises efficiency [1].
**Fill Blank**
- Induced EMF equals rate of change of ______. Answer: magnetic flux linkage ($N\Phi$).
