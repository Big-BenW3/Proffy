---
topic_id: mth-fractions-decimals
title: Fractions, Decimals and Approximations
jamb_objectives:
  - Simplify fractions, decimals, recurring decimals and evaluate BODMAS problems
  - Round to significant figures and decimal places and estimate results
waec_objectives:
  - Perform operations on fractions and decimals including recurring decimals
  - Apply approximation and standard form correctly
exam_weight: high
---

# Fractions, Decimals and Approximations

## 1. Canonical definition
A **fraction** $\frac{a}{b}$ ($b \ne 0$) represents $a$ parts out of $b$. A **decimal** is a fractional number in base-10 positional form. A **recurring decimal** like $0.\dot{3} = 0.333\ldots$ represents a rational number with an infinitely repeating block. **Significant figures** count digits from the first non-zero digit; **decimal places** count digits after the point.

## 2. Key rules and formulas
- **BODMAS:** Brackets, Of (powers/roots), Division/Multiplication, Addition/Subtraction. Example: $2 + 3 \times 4 = 14$, not 20.
- **Recurring to fraction:** let $x = 0.\overline{ab}$, multiply by $100$, subtract. $x = 0.\dot{4}\dot{5} \Rightarrow 100x - x = 45 \Rightarrow x = \frac{45}{99} = \frac{5}{11}$.
- **Standard form:** $A \times 10^n$ with $1 \le A < 10$. E.g. $0.00046 = 4.6 \times 10^{-4}$.
- **Rounding:** to $n$ s.f., look at $(n+1)$th digit; $\ge 5$ rounds up. $0.004976 \approx 0.0050$ (2 s.f.).
- **Bounds/error:** for $x$ rounded to nearest integer, true value lies in $[x-0.5, x+0.5)$.
- **LCM method for fractions:** $\frac{2}{3} + \frac{3}{4} = \frac{8+9}{12} = \frac{17}{12} = 1\frac{5}{12}$.

## 3. Worked example (WAEC method)
**Q:** Express $0.\dot{2}\dot{7}$ as a fraction in lowest terms. Hence evaluate $\frac{3}{11} \div 0.\dot{2}\dot{7}$.

**Solution:** Let $x = 0.2727\ldots$ [M1]. Then $100x = 27.2727\ldots$ [M1]. Subtract: $99x = 27 \Rightarrow x = \frac{27}{99} = \frac{3}{11}$ [A1]. Then $\frac{3}{11} \div \frac{3}{11} = \frac{3}{11} \times \frac{11}{3} = 1$ [A1]. WAEC awards M1 for setting up $100x$, M1 for subtraction, A1 for simplified fraction, A1 for final division.

## 4. Three common JAMB distractor traps
1. **BODMAS violation:** $12 \div 3 \times 2$ — distractors give $2$ (doing $3 \times 2$ first). Left-to-right: $(12\div3)\times2 = 8$.
2. **Recurring shortcut error:** $0.\dot{9}$ options include $9/10$. Correct is $9/9 = 1$. For 1-digit repeat divide by 9, 2-digit by 99.
3. **Significant figures with zeros:** $0.004050$ to 3 s.f. is $0.00405$, not $0.004$ or $0.004050$. Leading zeros never count; trailing zeros after the point do.

## 5. Quick revision checklist
- [ ] Convert recurring decimals with 9/99/999 denominators.
- [ ] Apply BODMAS strictly left-to-right for $\div,\times$.
- [ ] Distinguish decimal places from significant figures.

## Quiz bank
### JAMB MCQ
1. Q: Simplify $\frac{5}{6} - \frac{2}{9}$. A) $\frac{11}{18}$ B) $\frac{3}{3}$ C) $\frac{1}{2}$ D) $\frac{7}{18}$ | correct_index: 0 | Distractor: subtracting numerators and denominators gives 3/3.
2. Q: Express $0.\dot{6}$ as a fraction. A) 6/10 B) 3/5 C) 2/3 D) 6/9 | correct_index: 3 | Distractor: 6/10 and 3/5 ignore recurrence; 2/3 equals 0.666 but 6/9 is direct method form (both equal, accept 2/3 too — JAMB uses 2/3).
3. Q: Round 0.04796 to 2 s.f. A) 0.04 B) 0.048 C) 0.05 D) 0.047 | correct_index: 1 | Distractor: 0.05 rounds to 1 s.f.; 0.04 truncates.
4. Q: Evaluate $3 + 12 \div 4 \times 2$. A) 9 B) 7.5 C) 12 D) 9... check: $(12/4)*2=6$, $3+6=9$. A) 9 B) 12 C) 7.5 D) 15 | correct_index: 0 | Distractor: 15 from $(3+12)\div...$ bracket error.
5. Q: Write 4605000 in standard form. A) $4.605 \times 10^6$ B) $46.05 \times 10^5$ C) $0.4605 \times 10^7$ D) $4.605 \times 10^5$ | correct_index: 0 | Distractor: options B, C violate $1 \le A < 10$.
6. Q: Evaluate $2\frac{1}{3} \div 1\frac{1}{2}$. A) $1\frac{5}{9}$ B) $3\frac{1}{2}$ C) $1\frac{1}{3}$ D) $14/9$ | correct_index: 0 | Distractor: inverting wrong fraction gives reciprocal.
### WAEC step checks
1. Q: Convert $0.\dot{1}2\dot{3}$ to a fraction. marking_steps: [Let x and multiply by 1000, Subtract to get 999x = 123, Simplify to 41/333] marks: 4
2. Q: Simplify $\frac{1\frac{1}{2} + \frac{2}{3}}{3\frac{3}{4} - 2\frac{1}{6}}$. marking_steps: [Simplify numerator with LCM, Simplify denominator with LCM, Divide by inverting] marks: 5
### Fill blank
- Q: $0.\dot{4} = $ ____ as a fraction in lowest terms. Answer: $4/9$

```diagram
[
  {"type": "box", "x": 200, "y": 200, "label": "x = 0.2727..."},
  {"type": "arrow", "x": 500, "y": 300, "label": "x100 subtract"},
  {"type": "box", "x": 750, "y": 400, "label": "99x = 27"}
]
```
