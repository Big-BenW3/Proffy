---
topic_id: phy-11-reflection-refraction
title: Reflection, Refraction and Dispersion
formulas:
  - "i = r \\; (reflection), n = \\sin i/\\sin r"
  - "n = c/v = real/apparent depth"
  - "\\sin c = 1/n"
  - "n = \\sin[(A+D_m)/2]/\\sin(A/2)"
objectives:
  - State laws of reflection with plane mirror characteristics
  - Apply Snell's law and refractive index to slabs
  - Compute critical angle and total internal reflection conditions
  - Explain dispersion, rainbow and prism deviation
---

## Detailed Notes (580 words)

**Reflection.** $i=r$, incident/reflected/normal coplanar. Plane mirror: same size, virtual, upright, laterally inverted, as far behind as object in front. Two mirrors angle $\theta$: images $n=360/\theta-1$ (if integer). Curved preview in next topic.

**Refraction.** Bending at boundary due to speed change $v=c/n$. Snell $n=\sin i/\sin r$ ($i$ in rarer, $r$ in denser for $n>1$; angles to normal in air/glass). $n=c/v=$ real depth/apparent depth. Glass $1.5$, water $1.33$, diamond $2.42$. Light bends toward normal entering denser, away leaving. No bending at $0^{\circ}$ (normal incidence) but speed/$\lambda$ change.

**Shift.** Slab thickness $t$: lateral shift $=t\sin(i-r)/\cos r$, vertical lift $=t(1-1/n)$. Apparent depth $=real/n$. Fish/stone looks raised; straight stick looks bent.

**Critical/TIR.** From denser to rarer, $r=90^{\circ}$ at critical $c$, $\sin c=1/n$. If $i>c$, total internal reflection (100% mirror): conditions dense→rare + $i>c$. Uses: prism binoculars, bicycle reflectors, optical fibre (repeated TIR, cladding), mirage (hot air gradient), sparkling diamond (small $c\approx24^{\circ}$). Glass $c\approx42^{\circ}$, water $\approx49^{\circ}$.

**Prism/dispersion.** White splits $VIBGYOR$ (violet deviates most, $n$ highest, shortest $\lambda$). Prism deviation $D$ minimum $D_m$ symmetric; $n=\sin[(A+D_m)/2]/\sin(A/2)$. Rainbow: dispersion+TIR in drops. Colours: filter transmits own, absorbs rest; white reflects all, black absorbs.

**Mirror numbers and prism.** Images in two mirrors $n=360/\theta-1$ (e.g. $90^{\circ}$→3, $60^{\circ}$→5). Parallel mirrors infinite. Rotating mirror $2\theta$ ray turn (galvanometer). Prism $A=60^{\circ}$ typical; $D_m\approx40^{\circ}$ glass gives $n\approx1.5$ via formula. Minimum deviation symmetric $i=e$, $r=A/2$. Red $D$ smaller than violet — spectrometer separates.

**Apparent depth tricks.** Viewing obliquely increases shift; vertical viewing formula $d_{app}=d/n$ exact only near normal. Two liquids stacked: apparent $=t_1/n_1+t_2/n_2$? Actually real depths divided separately for layers. Coin in water + oil: lift sum of each $t(1-1/n)$. Total internal periscope uses $45^{\circ}$ prisms ($i=45^{\circ}>c=42^{\circ}$) — brighter than mirrors.

**Colour exam lines.** White light minus absorbed = seen. Red filter + green object = black (no red to transmit). Yellow = red+green; cyan = blue+green; magenta = red+blue. Primary lights RGB (additive: all = white), pigments CMY (subtractive). Sky blue Rayleigh scattering ($\propto1/\lambda^{4}$), sunset red long path, clouds white Mie all scattered.

**Slab shift numbers.** Glass t=6 cm n=1.5 normal shift 2 cm. Lateral walk-off grows with i; at grazing large. Fibre acceptance sin theta_a=NA=sqrt(n_core^2-n_clad^2). Diamond sparkle critical 24 deg many TIRs. Mirage inferior hot road reflects sky; looming superior cold inversion.

**Critical recall.** Water 49 deg glass 42 diamond 24. Larger n smaller c. Red c slightly larger than violet. Prism periscope 45 deg exceeds glass c robust.

Label normal, angles to normal, and arrows for every WAEC ray mark.

### Worked Example

Real depth $6\,cm$, water $n=4/3$. Apparent?
- Apparent $=$ real$/n$ [1]
- $=6/(4/3)=4.5\,cm$ [2]
- Lift $=1.5\,cm$ [1]. Snell check: $i=60^{\circ}$, $n=1.5$: $\sin r=\sin60/1.5=0.577$, $r=35.3^{\circ}$ [full marks for formula+subst+unit deg].

Critical glass $1.5$: $\sin c=1/1.5=0.667$, $c=41.8^{\circ}$.

### JAMB Speed Tricks + Unit Traps
- Apparent $=$ real$/n$ (divide). Real $=$ apparent $\times n$.
- $c=\sin^{-1}(1/n)$: $n=2\to30^{\circ}$, $n=1.5\to\approx42^{\circ}$, water $1.33\to49^{\circ}$ memorise.
- No refraction angle change at normal, but $n$ still $c/v$.
- Angles always to normal, not surface — convert ($90^{\circ}-$).
- Dispersion order: red least deviated (edge of spectrum near base? violet base).

```diagram
{"title": "Refraction slab + TIR", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "ray_diagram", "rays": [{"from": [200, 100], "to": [500, 300], "label": "incident i"}, {"from": [500, 300], "to": [650, 450], "label": "refracted r"}], "label": "air-glass"}, {"type": "box", "x": 150, "y": 300, "w": 700, "h": 150, "label": "glass slab n=1.5"}, {"type": "arrow", "from": [500, 300], "to": [500, 150], "label": "normal"}]}
```

## Quiz
**JAMB MCQ**
1. Plane mirror image: A. real magnified B. virtual same size C. real diminished D. inverted — Answer: B.
2. $n=1.5$, $c$: A. $30^{\circ}$ B. $41.8^{\circ}$ C. $49^{\circ}$ D. $90^{\circ}$ — Answer: B.
3. Apparent depth $4\,cm$, $n=1.33$, real: A. $3\,cm$ B. $5.32\,cm$ C. $4\,cm$ D. $1.33\,cm$ — Answer: B.
4. TIR needs: A. rare→dense B. dense→rare + i>c C. normal incidence D. $n<1$ — Answer: B.
5. Most deviated colour: A. red B. yellow C. violet D. green — Answer: C.
6. Optical fibre uses: A. refraction only B. dispersion C. repeated TIR D. diffraction — Answer: C.
**WAEC Step Check**
1. Ray air→glass $i=45^{\circ}$, $r=28^{\circ}$. Find $n$. Marking: $n=\sin i/\sin r$ [1], $=0.707/0.469=1.51$ [2], no unit [1].
2. Explain mirage (4 marks). Marking: hot air less dense [1], gradient $n$ [1], $i>c$ TIR [1], inverted image/sky light [1].
**Fill Blank**
- Angle with refracted ray $90^{\circ}$ defines ______ angle. Answer: critical (c).
