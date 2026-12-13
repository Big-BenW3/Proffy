---
topic_id: mth-integration-area
title: Integration and Area Under Curve
jamb_objectives:
  - Integrate polynomials and evaluate definite integrals
  - Find area under curve and between curve and axis
waec_objectives:
  - Integrate algebraic functions including indefinite and definite cases
  - Calculate areas bounded by curves and lines
exam_weight: med
---

# Integration and Area Under Curve

## 1. Canonical definition
**Integration** is the reverse of differentiation (antiderivative). The **indefinite integral** $\int f(x)\,dx = F(x) + C$ where $F' = f$ ($C$ is constant of integration). The **definite integral** $\int_a^b f(x)\,dx = F(b)-F(a)$ gives signed area between curve and $x$-axis from $a$ to $b$. True geometric **area** uses absolute value: parts below axis contribute positively.

## 2. Key rules and formulas
- **Power rule:** $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \ne -1$). E.g. $\int 3x^2\,dx = x^3+C$.
- **Linearity:** $\int (af+bg) = a\int f + b\int g$. Integrate term by term; constant $\int k\,dx = kx+C$.
- **Definite:** $\int_a^b (2x+1)dx = [x^2+x]_a^b$. Substitute upper minus lower.
- **Area:** if $f \ge 0$ on $[a,b]$, area $= \int_a^b f$. If curve crosses axis, split at roots and sum $|\int|$. Area between curves $= \int_a^b (\text{top}-\text{bottom})\,dx$.
- **Check:** differentiate answer to verify: $\frac{d}{dx}(x^3/3 + C) = x^2$.
- **Kinematics:** $v = \int a\,dt$, $s = \int v\,dt$ (use initial conditions to find $C$).

## 3. Worked example (WAEC method)
**Q:** (a) Find $\int (3x^2-2x+1)dx$. (b) Find area bounded by $y = x^2$, $x$-axis, $x = 1, 2$.

**Solution:** (a) $\frac{3x^3}{3} - \frac{2x^2}{2} + x + C = x^3-x^2+x+C$ [M1, A1]. (b) Area $= \int_1^2 x^2 dx = [x^3/3]_1^2$ [M1] $= 8/3 - 1/3 = 7/3$ sq units [A1]. WAEC: M1 for raising each power, A1 for $+C$ (lose mark without $C$ in indefinite); M1 for limits substitution in definite.

## 4. Three common JAMB distractor traps
1. **Missing $+C$:** option without $+C$ is wrong for indefinite integrals. JAMB always includes it as discriminator.
2. **Power error:** $\int x^2 dx$ distractor $2x$ (differentiates instead). Integrate: power goes UP.
3. **Signed vs area:** $\int_{-1}^{1} x^3 dx = 0$ but area $= 2\int_0^1 x^3 = 1/2$. If asked for area with symmetry below axis, take absolute values per segment.

## 5. Quick revision checklist
- [ ] $+C$ for indefinite, never for definite.
- [ ] Power $n \to n+1$ over $n+1$.
- [ ] Split at $x$-intercepts for area.

## Quiz bank
### JAMB MCQ
1. Q: $\int 6x^2 dx$? A) $2x^3+C$ B) $12x+C$ C) $6x^3+C$ D) $2x^2+C$ | correct_index: 0 | Distractor: forgets to divide by 3.
2. Q: $\int_0^2 3x^2 dx$? A) 8 B) 12 C) 4 D) 8+C | correct_index: 0 | Distractor: adds +C to definite; $3\times8/3$ errors.
3. Q: $\int (2x+1)dx$? A) $x^2+x+C$ B) $x^2+C$ C) $2x^2+x+C$ D) $x^2+x$ | correct_index: 0 | Distractor: misses division, misses +C.
4. Q: Area under $y=2x$ from 0 to 3? A) 9 B) 6 C) 18 D) 3 | correct_index: 0 | Distractor: evaluates $2\times3=6$ (function value, not integral).
5. Q: $\int_1^3 4 dx$? A) 8 B) 12 C) 4 D) 3 | correct_index: 0 | Distractor: $4\times3$ forgets lower limit.
6. Q: If $dy/dx = 2x$ and $y=5$ at $x=1$, $y$? A) $x^2+4$ B) $x^2+5$ C) $2x^2+3$ D) $x^2$ | correct_index: 0 | Distractor: ignores initial condition ($C=5$ wrong; correct $C=4$).
### WAEC step checks
1. Q: Evaluate $\int_0^1 (4x^3-3x^2)dx$. marking_steps: [Integrate to x⁴-x³, Substitute limits, Evaluate 1-1=0] marks: 3
2. Q: Find area enclosed by $y = 4-x^2$ and x-axis. marking_steps: [Find roots x=±2, Set integral -2 to 2, Evaluate 32/3] marks: 5
### Fill blank
- Q: $\int x^3 dx =$ ____ $+ C$. Answer: $x^4/4$

```diagram
[
  {"type": "axes", "x": 400, "y": 300, "label": "shaded area under y=x^2 1-2"},
  {"type": "arrow", "x": 750, "y": 400, "label": "F(b)-F(a)"}
]
```
