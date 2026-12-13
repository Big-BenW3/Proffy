---
topic_id: mth-differentiation-maxima
title: Differentiation and Maxima/Minima
jamb_objectives:
  - Differentiate polynomials and simple functions from first principles and by rule
  - Find stationary points, determine max/min and apply to rates and motion
waec_objectives:
  - Differentiate algebraic functions and find gradients and turning points
  - Solve optimisation (max/min) problems
exam_weight: high
---

# Differentiation and Maxima/Minima

## 1. Canonical definition
The **derivative** $f'(x) = \frac{dy}{dx}$ is the gradient of the tangent to $y = f(x)$ — the instantaneous rate of change. From first principles: $f'(x) = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}$. A **stationary point** has $\frac{dy}{dx} = 0$ (max, min, or point of inflexion). The **second derivative** $\frac{d^2y}{dx^2}$ tests nature: $< 0$ maximum, $> 0$ minimum.

## 2. Key rules and formulas
- **Power rule:** if $y = ax^n$, $\frac{dy}{dx} = anx^{n-1}$. Constant differentiates to 0. E.g. $y = 3x^3-5x+2 \Rightarrow dy/dx = 9x^2-5$.
- **Sum/difference:** differentiate term by term.
- **Product:** $(uv)' = u'v+uv'$. **Quotient:** $(u/v)' = (u'v-uv')/v^2$. **Chain:** if $y = (2x+1)^3$, $dy/dx = 3(2x+1)^2 \times 2$.
- **Stationary:** solve $f'(x) = 0$; classify with $f''(x)$ or sign test (gradient changes $+ \to -$ max, $- \to +$ min).
- **Normals/tangents:** tangent gradient $m = f'(x_0)$; normal $m_\perp = -1/m$. Equation $y-y_0 = m(x-x_0)$.
- **Rates/motion:** $v = ds/dt$, $a = dv/dt = d^2s/dt^2$; max height when $v = 0$.

## 3. Worked example (WAEC method)
**Q:** Given $y = x^3 - 3x^2 - 9x + 5$, find stationary points and their nature.

**Solution:** $dy/dx = 3x^2-6x-9$ [M1]. Set $= 0$: $3(x^2-2x-3) = 3(x-3)(x+1) = 0 \Rightarrow x = 3, -1$ [M1]. $y$-values: $x=3 \Rightarrow 27-27-27+5 = -22$; $x=-1 \Rightarrow -1-3+9+5 = 10$ [M1]. $d^2y/dx^2 = 6x-6$: at $x=3$, $12 > 0$ min $(3,-22)$ [A1]; at $x=-1$, $-12 < 0$ max $(-1,10)$ [A1]. WAEC: method marks for differentiation, solving, substitution, classification.

## 4. Three common JAMB distractor traps
1. **Constant term:** derivative of $y = x^2+5$ — distractor $2x+5$. Constant vanishes.
2. **Max/min swap:** option labels $(3,-22)$ as max. Always second-derivative or sign test; positive parabola $x^3$ shape has max left, min right.
3. **Forgetting chain factor:** $d/dx(2x+1)^3$ — distractor $3(2x+1)^2$ misses $\times 2$. Multiply by derivative of inner.

## 5. Quick revision checklist
- [ ] Reduce power by 1, multiply by old power.
- [ ] Stationary: solve $f'=0$, test $f''$.
- [ ] Tangent vs normal gradients reciprocal-negative.

## Quiz bank
### JAMB MCQ
1. Q: $d/dx(4x^3 - 2x + 7)$? A) $12x^2-2$ B) $12x^2-2x$ C) $12x^2+7$ D) $4x^2-2$ | correct_index: 0 | Distractor: keeps constant, wrong power.
2. Q: Gradient of $y=x^2$ at $x=3$? A) 6 B) 9 C) 3 D) 12 | correct_index: 0 | Distractor: evaluates $y$ not $y'$.
3. Q: Stationary point of $y=x^2-4x+3$? A) (2,-1) min B) (2,-1) max C) (-2,-1) min D) (2,1) min | correct_index: 0 | Distractor: sign/test errors.
4. Q: $d/dx(1/x)$? A) $-1/x^2$ B) $1/x^2$ C) $\ln x$ D) 0 | correct_index: 0 | Distractor: misses negative from $x^{-1}$.
5. Q: If $s = t^3-6t^2$, velocity at $t=2$? A) -12 B) 12 C) 0 D) -8 | correct_index: 0 | Distractor: evaluates $s$ not $v=ds/dt$.
6. Q: Second derivative of $x^3$? A) $6x$ B) $3x^2$ C) $6$ D) $3x$ | correct_index: 0 | Distractor: first derivative given.
### WAEC step checks
1. Q: Find tangent to $y = x^2+3x$ at $x=1$. marking_steps: [Differentiate to 2x+3, Evaluate m=5 and y=4, Form y-4=5(x-1)] marks: 4
2. Q: A box with square base, volume 500 cm³. Show height $h = 500/x^2$ and minimise surface area. marking_steps: [Form S = 2x²+2000/x, Differentiate and set =0, Solve x=10, verify min] marks: 6
### Fill blank
- Q: At a stationary point, $dy/dx =$ ____. Answer: $0$

```diagram
[
  {"type": "axes", "x": 400, "y": 300, "label": "cubic max(-1,10) min(3,-22)"},
  {"type": "arrow", "x": 750, "y": 400, "label": "tangent slope f'(x)"}
]
```
