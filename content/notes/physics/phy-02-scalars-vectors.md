---
topic_id: phy-02-scalars-vectors
title: Scalars and Vectors
formulas:
  - "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}"
  - "\\tan\\phi = B\\sin\\theta / (A + B\\cos\\theta)"
  - "R_{perp} = \\sqrt{A^2 + B^2}"
  - "A_x = A\\cos\\theta, A_y = A\\sin\\theta"
objectives:
  - Distinguish scalar and vector quantities with examples
  - Resolve vectors and add by parallelogram/triangle method
  - Compute resultant magnitude and direction
  - Apply relative velocity and equilibrium (Lami) reasoning
---

## Detailed Notes (520 words)

**Definitions.** Scalar has magnitude only: mass, length, time, temperature, speed, distance, work, energy, power, charge, potential. Vector has magnitude + direction and obeys vector addition: displacement, velocity, acceleration, force, momentum, moment, electric field. JAMB trap: current has direction but is scalar (does not obey vector addition at junction); charge, speed are scalars.

**Representation.** Vector drawn as arrow; length = magnitude, head = direction. Equal vectors same magnitude+direction. Negative vector reverses direction.

**Resolution.** Single vector $A$ at $\theta$ to x-axis: $A_x = A\cos\theta$, $A_y = A\sin\theta$. Useful for inclined planes, projectiles. Example: $100\,N$ at $60^{\circ}$: $F_x = 50\,N$, $F_y = 86.6\,N$.

**Addition.** Triangle law (head-to-tail), parallelogram law for two vectors with angle $\theta$:
$$R = \sqrt{A^{2}+B^{2}+2AB\cos\theta}$$
Direction $\tan\phi = B\sin\theta/(A+B\cos\theta)$ from $A$. Special cases JAMB loves: $\theta=0^{\circ}$: $R=A+B$; $\theta=180^{\circ}$: $R=|A-B|$; $\theta=90^{\circ}$: $R=\sqrt{A^{2}+B^{2}}$. For perpendicular $3$-$4$-$5$ and $6$-$8$-$10$ triangles spot instantly.

Subtraction $A-B = A+(-B)$. Polygon closes to zero for equilibrium: three forces in equilibrium form closed triangle.

**Equilibrium.** Resultant zero $\sum F_x =0$, $\sum F_y=0$. Lami's theorem for 3 concurrent forces: $F_1/\sin\alpha = F_2/\sin\beta = F_3/\sin\gamma$ where angles opposite forces. Common WAEC: weight $W$ hung by two strings — resolve vertically.

**Relative velocity.** $v_{AB}=v_A - v_B$ (vector). Rain appearing vertical to moving observer, boat crossing river: shortest time heads perpendicular; shortest path heads upstream.

**Relative velocity drill.** Boat 4 m/s across river flowing 3 m/s: resultant $\sqrt{4^{2}+3^{2}}=5$ m/s at $\tan^{-1}(3/4)=36.9^{\circ}$ downstream. Aircraft wind correction: heading = desired track minus wind vector. Rain appearing at angle to moving observer: $\tan\theta=v_{man}/v_{rain}$. WAEC sets numbers as 3-4-5 heavily — recognise instantly.

**Lami and triangle in exams.** Three strings holding 10 N weight: if symmetric 120° apart, each $F$ satisfies closed equilateral triangle, so each = 10 N? Actually Lami $F/\sin120$ equal, so tensions equal; vertical components $2T\cos30$=W gives $T=W$. JAMB often gives 60° between two equal tensions supporting $W$: $2T\cos30=W$ → $T=W/\sqrt3$. Draw closed triangle first — if it closes, equilibrium; gap = resultant.

**Scalar traps recap.** Current, charge, temperature, work, energy, power, speed, distance, potential — all scalars. Examiners insert current because it has direction at a junction; but Kirchhoff addition is algebraic ($I_1=I_2+I_3$ magnitudes), not vector parallelogram, so scalar. Electromotive force and voltage also scalars. Moment and angular velocity are vectors (axis direction by right-hand rule) — occasional JAMB twist.

**WAEC drawing marks.** Always label arrows with magnitude+unit, angle arc, and scale (e.g. 1 cm to 10 N). Parallelogram: draw both vectors tail-to-tail, complete parallelogram with dotted parallels, diagonal is resultant. Triangle: head-to-tail, gap-closer is resultant reversed for equilibrium. Show direction as bearing (e.g. N60E) or angle to given vector. Unlabelled sketch loses 1-2 marks even if numbers right.

### Worked Example

Two forces $6\,N$ and $8\,N$ act at $90^{\circ}$. Find resultant.
- Formula $R=\sqrt{A^2+B^2}$ [1]
- Subst $R=\sqrt{36+64}=\sqrt{100}$ [1]
- $R=10\,N$ [1]
- Direction $\tan\phi=8/6=1.333$, $\phi=53.1^{\circ}$ to $6\,N$ force [2]. JAMB speed: recognise 6-8-10, answer $10\,N$ in 5 s.

### JAMB Speed Tricks + Unit Traps
- Max resultant $A+B$, min $|A-B|$. If options outside range, eliminate.
- Equal vectors $A$ at $60^{\circ}$: $R = A\sqrt3$; at $90^{\circ}$: $R=A\sqrt2$; at $120^{\circ}$: $R=A$.
- Do not confuse distance (scalar, m) vs displacement (vector, m); speed vs velocity.
- Unit trap: all in newtons before adding; convert $g$ to $N$ ($W=mg$) first.

```diagram
{"title": "Parallelogram addition A+B=R", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "vector_diagram", "vectors": [{"from": [200, 400], "to": [500, 400], "label": "A=6N"}, {"from": [200, 400], "to": [350, 200], "label": "B=8N"}, {"from": [200, 400], "to": [650, 200], "label": "R=10N"}], "label": "parallelogram law"}]}
```

## Quiz
**JAMB MCQ**
1. Which is vector? A. work B. energy C. momentum D. speed — Answer: C.
2. Resultant of $3\,N$ and $4\,N$ at $90^{\circ}$: A. $5\,N$ B. $7\,N$ C. $1\,N$ D. $12\,N$ — Answer: A.
3. Two equal forces $F$ at $60^{\circ}$ give: A. $F$ B. $F\sqrt2$ C. $F\sqrt3$ D. $2F$ — Answer: C.
4. $10\,m$ East + $10\,m$ North displacement: A. $20\,m$ B. $14.1\,m$ NE C. $10\,m$ D. $0$ — Answer: B.
5. Which is scalar? A. force B. electric field C. current D. velocity — Answer: C.
6. Three forces in equilibrium form: A. open triangle B. closed triangle C. straight line D. circle — Answer: B.
**WAEC Step Check**
1. Resolve $50\,N$ at $30^{\circ}$ to horizontal. Marking: $F_x=F\cos\theta$ [1], $=43.3\,N$ [1], $F_y=25\,N$ [1 + unit].
2. Two forces $5\,N$, $12\,N$ perpendicular. Find resultant direction. Marking: diagram [1], $R=13\,N$ [1], $\tan\phi=12/5$, $\phi=67.4^{\circ}$ [2].
**Fill Blank**
- Component of vector $A$ along x-axis is $A$ ______. Answer: $\cos\theta$.
