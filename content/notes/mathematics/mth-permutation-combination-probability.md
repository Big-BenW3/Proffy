---
topic_id: mth-permutation-combination-probability
title: Permutations, Combinations and Probability
jamb_objectives:
  - Evaluate nPr/nCr and solve arrangement/selection problems
  - Compute probabilities including independent, mutually exclusive and conditional cases
waec_objectives:
  - Solve permutation and combination problems with restrictions
  - Apply addition/multiplication laws of probability
exam_weight: high
---

# Permutations, Combinations and Probability

## 1. Canonical definition
**Permutation** ${}^nP_r = \frac{n!}{n-r)!}$ counts ordered arrangements. **Combination** ${}^nC_r = \frac{n!}{r!(n-r)!}$ counts unordered selections. **Probability** of event E: $P(E) = \frac{\text{favourable outcomes}}{\text{total possible outcomes}}$, with $0 \le P \le 1$. $P(\text{not E}) = 1 - P(E)$.

## 2. Key rules and formulas
- **Factorial:** $n! = n(n-1)\cdots1$; $0! = 1$.
- **Choose keywords:** "arrange/order/seat" $\to$ permutation; "choose/select/committee" $\to$ combination.
- **Restricted:** fix restricted items first, arrange rest; identical items divide by repeats: $\frac{n!}{p!q!}$.
- **Addition law:** $P(A \cup B) = P(A)+P(B)-P(A\cap B)$; mutually exclusive ($P(A\cap B)=0$): add directly.
- **Multiplication:** independent: $P(A\cap B) = P(A)P(B)$; dependent (no replacement): $P = \frac{a}{n}\times\frac{b}{n-1}$.
- **At least one:** $1 - P(\text{none})$. Conditional: $P(A|B) = P(A\cap B)/P(B)$.

## 3. Worked example (WAEC method)
**Q:** (a) In how many ways can 4 students be seated in a row of 6 chairs? (b) A bag has 5 red, 3 blue balls. Two drawn without replacement. P(both red)?

**Solution:** (a) Order matters $\to$ ${}^6P_4 = \frac{6!}{2!} = 6\times5\times4\times3 = 360$ [M1, A1]. (b) $P = \frac{5}{8}\times\frac{4}{7}$ [M1] $= \frac{20}{56} = \frac{5}{14}$ [A1]. WAEC: M1 for correct model (P vs C, with/without replacement denominators), A1 for evaluation.

## 4. Three common JAMB distractor traps
1. **P vs C swap:** committee of 3 from 7 — distractor ${}^7P_3 = 210$; correct ${}^7C_3 = 35$. Committee order irrelevant.
2. **With vs without replacement:** second denominator stays $n$ (with) vs $n-1$ (without). Options include both.
3. **"At least" direct sum:** $P(\text{at least one head in 2 tosses})$ — distractor adds $1/2+1/2 = 1$. Correct $1 - 1/4 = 3/4$.

## 5. Quick revision checklist
- [ ] Order matters? P : C.
- [ ] Replacement? Denominator same or $-1$.
- [ ] Probabilities sum to 1; $0 \le P \le 1$.

## Quiz bank
### JAMB MCQ
1. Q: ${}^5P_2$? A) 20 B) 10 C) 60 D) 120 | correct_index: 0 | Distractor: 10 is ${}^5C_2$.
2. Q: ${}^6C_2$? A) 15 B) 30 C) 12 D) 720 | correct_index: 0 | Distractor: 30 is ${}^6P_2$.
3. Q: P(rolling 6 on fair die)? A) 1/6 B) 1/2 C) 6/6 D) 1/3 | correct_index: 0 | Distractor: even-number probability.
4. Q: Two coins tossed, P(both heads)? A) 1/4 B) 1/2 C) 3/4 D) 1/3 | correct_index: 0 | Distractor: $1/2\times1 = 1/2$ single-toss error.
5. Q: Bag 4W 6B, one drawn, P(white)? A) 2/5 B) 3/5 C) 1/2 D) 4/6 | correct_index: 0 | Distractor: inverted or unreduced.
6. Q: P(at least one 6 in 2 rolls)? A) 11/36 B) 1/36 C) 1/6 D) 2/6 | correct_index: 0 | Distractor: adds $1/6+1/6$ double-counting both-sixes.
### WAEC step checks
1. Q: Committee of 3 boys, 2 girls from 5 boys, 4 girls. Number of ways? marking_steps: [Compute ⁵C₃ = 10, Compute ⁴C₂ = 6, Multiply = 60] marks: 4
2. Q: Box 6 good, 4 defective bulbs. Two picked without replacement. P(both good)? marking_steps: [First prob 6/10, Second 5/9, Product 1/3] marks: 4
### Fill blank
- Q: ${}^nC_r = n! / (r!(n-r)!)$. ${}^5C_0 =$ ____. Answer: $1$

```diagram
[
  {"type": "box", "x": 250, "y": 250, "label": "P: order matters"},
  {"type": "arrow", "x": 550, "y": 300, "label": "vs"},
  {"type": "box", "x": 800, "y": 350, "label": "C: select only"}
]
```
