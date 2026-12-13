---
topic_id: phy-10-waves-sound
title: Waves, Sound and Resonance
formulas:
  - "v = f\\lambda"
  - "T = 1/f"
  - "v_{sound} \\approx 330-340 m/s \\; in \\; air"
  - "f_n = nv/2L \\; (open), f_n = (2n-1)v/4L \\; (closed)"
objectives:
  - Classify transverse/longitudinal, mechanical/electromagnetic
  - Apply v=fλ to numerical and echo problems
  - Explain resonance in pipes and sonometer laws
  - State Doppler, beats and noise control basics
---

## Detailed Notes (600 words)

**Wave terms.** Transport energy without matter. Transverse (⊥ vibration: light, water, string) polarisable; longitudinal (∥: sound, spring) needs medium with compressions/rarefactions. Mechanical needs medium; electromagnetic travels vacuum $c=3.0\times10^{8}\,m/s$. Terms: amplitude $a$, wavelength $\lambda$, frequency $f$ (Hz), period $T=1/f$, speed $v=f\lambda$.

**Graphs.** $y$-$x$ gives $\lambda$; $y$-$t$ gives $T$. Phase: in-phase $0/\lambda$, antiphase $\lambda/2$. Coherent same $f$/phase for interference.

**Sound.** Longitudinal $20\,Hz$–$20\,kHz$ audible; $<20$ infrasonic, $>20k$ ultrasonic (bats, sonar, flaw detection). Speed air $\approx340\,m/s$ (JAMB uses 330 or 340 — follow question), water $\approx1500$, steel $\approx5000$. Faster hot/denser elastic medium. Echo $2d=vt$ (divide by 2 — top trap). Loudness ∝ amplitude$^{2}$, pitch ∝ $f$, quality ∝ overtones.

**Resonance.** Driven at natural $f$ large amplitude: sonometer $f\propto1/L$, $\propto\sqrt T$, $\propto1/\sqrt m$ (laws), closed pipe (one end) odd harmonics $f_n=(2n-1)v/4L$, open both ends $f_n=nv/2L$. Resonance tube first/second positions $L_2\approx3L_1$ (end correction $e$). WAEC practical: tuning fork over air column, $v=2f(L_2-L_1)$ or $v=4f(L_1+e)$.

**Stationary waves.** Nodes (zero) + antinodes; string $L=n\lambda/2$. Beats $|f_1-f_2|$ per second for tuning (musical). Doppler apparent $f$ rises approaching, falls receding (siren, radar, redshift).

**Interference and diffraction.** When two coherent waves overlap, constructive ($0,\lambda,2\lambda$ path difference) gives loud/bright, destructive ($\lambda/2,3\lambda/2$) gives silence/dark. Sound diffraction around corners is strong because $\lambda\sim1\,m$ comparable to doors; light diffraction needs narrow slits. WAEC asks why sound heard round building but light not — wavelength vs obstacle size. Polarisation proves transverse nature; only transverse can be polarised (sunglasses, TV aerial orientation).

**Sonometer detail.** Stretched string $f=\frac{1}{2L}\sqrt{T/\mu}$ where $\mu$ mass per unit length. So $f\propto1/L$ (length law: halve length, double frequency), $f\propto\sqrt{T}$ (tension law: quadruple tension, double $f$), $f\propto1/\sqrt{\mu}$ (mass law: thicker string lower). JAMB numerical: $L=50\,cm$ gives $200\,Hz$, what at $25\,cm$ same tension? $400\,Hz$. Keep tension in newtons, $L$ in metres for formula but ratios cancel units.

**Doppler and beats uses.** Apparent $f'=f(v\pm v_o)/(v\mp v_s)$ — plus observer approaching, minus source receding in denominator. For JAMB conceptual only: approaching raises pitch. Beats: two forks $512\,Hz$ and $514\,Hz$ give $2\,beats/s$; tune until zero beats = unison. Noise control: heavy curtains absorb, double glazing reflects, ear defenders; WAEC environmental question loves listing reduction methods.

**SI and exam emphasis.** Frequency hertz ($s^{-1}$), $\lambda$ metres, $v$ $m/s$. Always convert $cm\to m$. Resonance tube end correction $e= (L_2-3L_1)/2$; using difference $L_2-L_1=\lambda/2$ eliminates $e$ — state this as precaution in practical answers for full marks.

**Echo two-cliff method.** Fire between cliffs x1+x2=D: t1=2x1/v t2=2x2/v so v=2D/(t1+t2). Sonar fathometer same with water v1500. Ultrasound scan pulse-echo timing gives tissue depth. Keep t total round-trip; halving forgotten is commonest zero.

### Worked Example

Echo returns $4\,s$ after blast, $v=340$. Distance cliff?
- $2d=vt$ [1]
- $d=340\times4/2=680\,m$ [3]
- Unit m [1]. If two cliffs, solve simultaneous.

Tube $L=0.5\,m$ open, $v=340$: fundamental $f=v/2L=340\,Hz$.

### JAMB Speed Tricks + Unit Traps
- $v=f\lambda$: $\lambda$ in m ($cm$ ÷100).
- Echo ÷2; resonance tube end-correction trick $v=2f\Delta L$ kills $e$.
- Closed pipe only odd harmonics — if even option, discard.
- Sonometer: halve $L$ → double $f$ (octave).
- Decibel scale log: $10\times$ intensity $=+10\,dB$.

```diagram
{"title": "Longitudinal vs transverse + echo", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [80, 300], "x_end": [500, 300], "y_end": [80, 100], "label": "transverse y-x lambda"}, {"type": "circle", "cx": 700, "cy": 250, "r": 60, "label": "source"}, {"type": "arrow", "from": [760, 250], "to": [920, 250], "label": "echo 2d=vt"}]}
```

## Quiz
**JAMB MCQ**
1. Sound cannot travel in: A. air B. water C. steel D. vacuum — Answer: D.
2. $f=50\,Hz$, $\lambda=2\,m$, $v$: A. $25\,m/s$ B. $100\,m/s$ C. $52\,m/s$ D. $48\,m/s$ — Answer: B.
3. Echo $2\,s$, $v=340$, $d$: A. $340\,m$ B. $680\,m$ C. $170\,m$ D. $1360\,m$ — Answer: A ($340*2/2$).
4. Closed pipe fundamental $L=0.25\,m$, $v=340$: A. $340\,Hz$ B. $680\,Hz$ C. $170\,Hz$ D. $85\,Hz$ — Answer: A ($340/1$? $v/4L=340$).
5. Pitch depends on: A. amplitude B. frequency C. speed D. timbre — Answer: B.
6. Ultrasonic: A. $<20\,Hz$ B. $>20\,kHz$ C. $20\,Hz$-$20\,kHz$ D. $0\,Hz$ — Answer: B.
**WAEC Step Check**
1. Fork $512\,Hz$, resonance at $16.5\,cm$, $50.0\,cm$. Find $v$. Marking: $v=2f(L_2-L_1)$ [2], $=2*512*0.335=343\,m/s$ [2].
2. State 3 differences transverse/longitudinal. Marking: direction [1], medium need [1], polarisation [1], example each [1].
**Fill Blank**
- Number of oscillations per second is ______. Answer: frequency (f, hertz).
