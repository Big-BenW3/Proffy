---
topic_id: phy-17-practical-reasoning
title: Practical Physics and Data Reasoning
formulas:
  - "slope = \\Delta y/\\Delta x, intercept = y_0"
  - "T = 2\\pi\\sqrt{l/g} \\Rightarrow g = 4\\pi^2/slope \\; of \\; T^2-l"
  - "mean = \\Sigma x/n, error = max-min deviation"
  - "R = V/I \\; from \\; V-I \\; slope"
objectives:
  - Plan experiments with controls and precautions
  - Plot correct graphs, find slope/intercept for g, R, n
  - Compute errors and significant figures in readings
  - Answer WAEC Paper 3 / JAMB practical-inference MCQs
---

## Detailed Notes (560 words)

**Method.** Aim → variables (independent, dependent, controlled) → diagram → table → graph → slope → result. Common WAEC experiments: simple pendulum ($g$), Hooke ($k$), metre bridge ($R$), resonance tube ($v$), lens ($f$), glass block ($n$), cooling curve, Boyle tube.

**Precautions (earn marks).** Zero error noted/avoid parallax (eye ⊥ scale); repeat + mean; large $l$/distance for % error; clean contacts, tight terminals; small amplitude $<10^{\circ}$ pendulum; lens same height axis; dark room for optics. Always state 2–3.

**Graphs.** Dependent $y$ vs independent $x$; labelled axes with units; sensible scale ($>50\%$ paper); best-fit straight line (equal points both sides, no force through origin unless theory). Slope $\Delta y/\Delta x$ using large triangle (avoid data points). Intercept read. Linearise: $T^{2}$ vs $l$ for $g$ ($slope=4\pi^{2}/g$), $V$ vs $I$ slope $=R$, $1/v$ vs $1/u$ intercept $=1/f$, $\sin i$ vs $\sin r$ slope $=n$.

$$T=2\pi\sqrt{l/g}\;\Rightarrow\;T^{2}=\frac{4\pi^{2}}{g}l$$

So $g=4\pi^{2}/slope$. If slope $4.0\,s^{2}/m$, $g=9.87\,m/s^{2}$. Resonance $v=2f(L_2-L_1)$ kills end correction.

**Tables/errors.** Record to instrument precision (rule $0.1\,cm$, stopwatch $0.01\,s$ but human $0.2\,s$). Mean $=\Sigma/n$. Absolute error half smallest division or $(\max-\min)/2$. % error for $g$ adds $2\%T + \%l$. Significant figures match input (3 s.f. typical).

**JAMB practical MCQs.** Least count, parallax, zero error sign, which graph linear, unit of slope ($T^{2}$-$l$ slope $s^{2}/m$). Slope unit $=$ $y$-unit/$x$-unit — dimensional check fast.

**Linearisation catalogue.** $y=mx+c$ target: pendulum $T^{2}=(4\pi^{2}/g)l$ ($c=0$); spring $e=(1/k)F$; Ohm $V=RI$; $1/v=-(1/u)+1/f$? Actually $1/v=-1/u$? Correct $1/v=1/f-1/u$ so $1/v$ vs $1/u$ slope $-1$, intercept $1/f$; $\sin i=n\sin r$ (origin); gas $P$ vs $1/V$ (origin); $T^{2}$ vs $m$ for spring-mass. If $c\neq0$ theory, non-zero intercept reveals systematic (end correction, zero error, internal $r$) — explain, do not force through origin.

**Error propagation drill.** Addition/subtraction absolute adds: $(10.0\pm0.1)+(5.0\pm0.1)=15.0\pm0.2$. Multiplication/division % adds: $l=100\pm1\%$, $T=2\pm2\%$ → $g$ error $=1\%+2\times2\%=5\%$ (square doubles). Power $n$ multiplies % by $|n|$. Quote $g=9.8\pm0.5\,m/s^{2}$ style. Improve: longer $l$, more oscillations, vernier over rule, digital over analogue, repeat mean.

**Paper 3 answer language.** State formula, substitution with units, answer 3 s.f. + unit, precaution with reason (e.g. ensure $s<10^{\circ}$ so SHM $T$ independent of amplitude). Table: raw to instrument precision, derived 3 s.f. Graph: title, axes $Quantity/unit$, scale noted, large triangle $\Delta$ shown, slope with units. JAMB infers: slope unit = $y/x$, intercept unit = $y$.

**Vernier reading example.** Main 2.3 cm plus vernier 4th line times 0.01 =2.34 cm. Micrometer sleeve 5.5 mm plus thimble 28 times 0.01 =5.78 mm. Zero +0.02 subtract. Record 2.340 cm? No extra digit beyond LC. Mean three swings, range/2 error, percent for conclusion.

### Worked Example (WAEC marks)

Pendulum $l=100.0\,cm$, $t_{20}=40.0\,s$. Find $T$, $g$ if $T^{2}=4.0\,l$ ($l$ in m)?
- $T=40/20=2.00\,s$ [1]
- $T^{2}=4.00\,s^{2}$, $l=1.00\,m$ [1]
- $g=4\pi^{2}/slope=39.48/4.0=9.87\,m/s^{2}$ [2]
- Precaution: small amplitude, timing 20 oscillations reduces reaction error [1]. Marks for unit + 3 s.f.

### JAMB Speed Tricks + Unit Traps
- Time 20 oscillations ÷20 — never use total as $T$.
- $cm\to m$ before $g$ slope; slope scales 100× if missed.
- Best-fit line, not dot-to-dot.
- Zero correction: positive add? Positive zero means reads high → subtract. Mnemonic: correct $=$ observed $-$ zero.
- Graph intercept often $e$ (end correction) or internal $r$.

```diagram
{"title": "T2 vs l graph for g", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [120, 500], "x_end": [900, 500], "y_end": [120, 80], "label": "l (m) vs T2 (s2)"}, {"type": "arrow", "from": [120, 480], "to": [850, 120], "label": "slope=4pi2/g best fit"}, {"type": "box", "x": 600, "y": 100, "w": 250, "h": 60, "label": "triangle DeltaT2/Deltal"}]}
```

## Quiz
**JAMB MCQ**
1. $t_{20}=40\,s$, $T$: A. $40\,s$ B. $2\,s$ C. $20\,s$ D. $800\,s$ — Answer: B.
2. $T^{2}$-$l$ slope unit: A. $s/m$ B. $s^{2}/m$ C. $m/s^{2}$ D. $s$ — Answer: B.
3. Reduce reaction error: A. one oscillation B. 20 oscillations + mean C. guess D. short length — Answer: B.
4. Parallax avoided by: A. eye ⊥ scale B. tilted eye C. zero error D. large mass — Answer: A.
5. Positive zero $+0.02\,mm$, observed $2.34$: A. $2.36$ B. $2.32$ C. $2.34$ D. $0.02$ — Answer: B.
6. $V$-$I$ slope gives: A. $I$ B. $R$ C. $P$ D. $Q$ — Answer: B.
**WAEC Step Check**
1. Table $l$, $T^{2}$ plotted, slope $=3.95\,s^{2}/m$. Find $g$. Marking: $g=4\pi^{2}/3.95$ [2], $=10.0\,m/s^{2}$ [2].
2. List 4 pendulum precautions. Marking: small angle [1], long thread [1], timing 20 [1], clamp firm/no wind [1].
**Fill Blank**
- Independent variable is plotted on ______ axis. Answer: x-axis (horizontal).
