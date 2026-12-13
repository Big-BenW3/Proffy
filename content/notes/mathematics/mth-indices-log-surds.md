---
topic_id: mth-indices-log-surds
title: Indices, Logarithms and Surds
jamb_objectives:
  - Apply laws of indices and logarithms to simplify and solve equations
  - Simplify and rationalise surds
waec_objectives:
  - Solve exponential and logarithmic equations
  - Perform operations on surds and rationalise denominators
exam_weight: high
---

# Indices, Logarithms and Surds

## 1. Canonical definition
**Indices** (exponents) express repeated multiplication: $a^n = a \times a \times \cdots \times a$ ($n$ times). A **logarithm** is the inverse: $\log_a x = y \iff a^y = x$ (for $a > 0, a \ne 1, x > 0$). A **surd** is an irrational root that cannot be simplified to a rational number, e.g. $\sqrt{2}$, $3\sqrt{5}$. $\sqrt{9} = 3$ is not a surd.

## 2. Key rules and formulas
- **Indices:** $a^m \times a^n = a^{m+n}$; $a^m \div a^n = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0 = 1$; $a^{-n} = \frac{1}{a^n}$; $a^{m/n} = \sqrt[n]{a^m}$.
- **Logs:** $\log_a (mn) = \log_a m + \log_a n$; $\log_a (m/n) = \log_a m - \log_a n$; $\log_a m^n = n\log_a m$; $\log_a a = 1$; $\log_a 1 = 0$; change of base $\log_a b = \frac{\log_c b}{\log_c a}$.
- **Surds:** $\sqrt{a}\times\sqrt{b} = \sqrt{ab}$; $\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{a/b}$; $a\sqrt{c} + b\sqrt{c} = (a+b)\sqrt{c}$ (like terms only).
- **Rationalisation:** $\frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a}$; $\frac{1}{a+\sqrt{b}} = \frac{a-\sqrt{b}}{a^2-b}$ (multiply by conjugate).
- **Solving:** if $a^x = a^y$ then $x = y$; if $\log_a f(x) = \log_a g(x)$ then $f(x) = g(x)$ (check domain $> 0$).

## 3. Worked example (WAEC method)
**Q:** (a) Simplify $\frac{8^{2/3} \times 9^{-1/2}}{27^{-1/3}}$. (b) Rationalise $\frac{5}{3-\sqrt{2}}$.

**Solution:** (a) $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$ [M1]; $9^{-1/2} = 1/3$ [M1]; $27^{-1/3} = 1/3$ [M1]. So $\frac{4 \times 1/3}{1/3} = 4$ [A1]. (b) Multiply by conjugate [M1]: $\frac{5(3+\sqrt{2})}{(3-\sqrt{2})(3+\sqrt{2})} = \frac{5(3+\sqrt{2})}{9-2} = \frac{5(3+\sqrt{2})}{7}$ [A1].

## 4. Three common JAMB distractor traps
1. **$a^0$ confusion:** options include $0$ for $5^0$. Correct is $1$ (any non-zero base to power 0 is 1).
2. **Log of sum:** $\log(m+n) \ne \log m + \log n$. JAMB gives $\log 10 + \log 5$ as distractor for $\log(10+5)$. Only products split.
3. **Adding unlike surds:** $\sqrt{2} + \sqrt{3} \ne \sqrt{5}$. Correct stays as $\sqrt{2}+\sqrt{3}$. Only like surds combine: $2\sqrt{3}+5\sqrt{3}=7\sqrt{3}$.

## 5. Quick revision checklist
- [ ] Negative/fractional powers fluently.
- [ ] Log domain: argument must be positive.
- [ ] Rationalise binomial denominators with conjugate.

## Quiz bank
### JAMB MCQ
1. Q: Simplify $16^{3/4}$. A) 8 B) 12 C) 6 D) 64 | correct_index: 0 | Distractor: 12 from $(16/4)\times3$; 64 from $16\times4$.
2. Q: If $\log_{10} 2 = 0.3010$, find $\log_{10} 8$. A) 0.9030 B) 0.6020 C) 2.4072 D) 0.9040 | correct_index: 0 | Distractor: $0.3010 \times 2$ forgets $8 = 2^3$.
3. Q: Simplify $\sqrt{75} - \sqrt{12}$. A) $3\sqrt{3}$ B) $\sqrt{63}$ C) $5\sqrt{3}$ D) $3\sqrt{5}$ | correct_index: 0 | Distractor: subtracting radicands gives $\sqrt{63}$.
4. Q: Rationalise $\frac{2}{\sqrt{3}}$. A) $\frac{2\sqrt{3}}{3}$ B) $\sqrt{3}$ C) $\frac{\sqrt{3}}{2}$ D) $\frac{2}{3}\sqrt{2}$ | correct_index: 0 | Distractor: forgetting to multiply numerator.
5. Q: Solve $3^{2x} = 27$. A) 1.5 B) 3 C) 2 D) 4.5 | correct_index: 0 | Distractor: equating $2x = 27$; correct $2x = 3$.
6. Q: Evaluate $\log_2 32$. A) 5 B) 6 C) 16 D) 4 | correct_index: 0 | Distractor: $32/2 = 16$ confuses log with division.
### WAEC step checks
1. Q: Solve $\log_2(x+1) + \log_2 3 = 4$. marking_steps: [Combine to $\log_2 3(x+1) = 4$, Convert to $3(x+1) = 16$, Solve $x = 13/3$] marks: 4
2. Q: Simplify $2\sqrt{45} - 3\sqrt{20} + \sqrt{80}$. marking_steps: [Reduce each to $k\sqrt{5}$, Combine coefficients, State final surd] marks: 4
### Fill blank
- Q: If $5^x = 125$, then $x =$ ____. Answer: $3$

```diagram
[
  {"type": "box", "x": 200, "y": 250, "label": "a^m x a^n = a^(m+n)"},
  {"type": "arrow", "x": 500, "y": 300, "label": "log inverse"},
  {"type": "box", "x": 780, "y": 350, "label": "conjugate rationalise"}
]
```
