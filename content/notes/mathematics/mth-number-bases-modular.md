---
topic_id: mth-number-bases-modular
title: Number Bases and Modular Arithmetic
jamb_objectives:
  - Convert numbers between bases 2-10 and perform addition/subtraction in other bases
  - Solve modular arithmetic equations and simplify expressions mod m
waec_objectives:
  - Apply number base conversions and basic operations in bases other than 10
  - Solve problems involving modulo arithmetic
exam_weight: high
---

# Number Bases and Modular Arithmetic

## 1. Canonical definition
A **number base** (radix) is the number of distinct digits available in a place-value system. Base 10 uses digits 0-9; base 2 (binary) uses 0-1; base 5 uses 0-4, and so on. The value of $312_5$ means $3 \times 5^2 + 1 \times 5^1 + 2 \times 5^0 = 82_{10}$.

**Modular arithmetic** studies remainders upon division. We write $a \equiv b \pmod{m}$ if $m$ divides $(a-b)$, i.e. $a$ and $b$ leave the same remainder when divided by $m$. Example: $17 \equiv 5 \pmod{6}$ because both leave remainder 5.

## 2. Key rules and formulas
- **Expansion:** $abc_d = a \times d^2 + b \times d + c$, in general $\sum digit_i \times base^i$.
- **Decimal to base $b$:** repeatedly divide by $b$ and read remainders backwards. E.g. $13_{10}$ to binary: $13 \div 2 = 6\,r\,1$, $6 \div 2 = 3\,r\,0$, $3 \div 2 = 1\,r\,1$, $1 \div 2 = 0\,r\,1 \Rightarrow 1101_2$.
- **Addition/subtraction in base $b$:** carry/borrow occurs at $b$, not 10. In base 5, $4_5 + 3_5 = 12_5$ (since $7 = 1 \times 5 + 2$).
- **Modulo properties:** if $a \equiv b \pmod{m}$ and $c \equiv d \pmod{m}$ then $a+c \equiv b+d$, $a \times c \equiv b \times d \pmod{m}$.
- **Negative residues:** convert to positive by adding modulus. $-3 \pmod{7} \equiv 4$ since $-3+7=4$.
- **Solving $ax \equiv b \pmod{m}$:** test $x = 0,1,...,m-1$ (JAMB moduli are small, trial is fastest).

## 3. Worked example (WAEC method)
**Q:** (a) Convert $243_5$ to base 10. (b) If $5 + x \equiv 3 \pmod{7}$, find $x$.

**Solution:**
(a) Expand by place value [M1]: $243_5 = 2 \times 5^2 + 4 \times 5 + 3 = 2 \times 25 + 20 + 3$ [M1] $= 50 + 20 + 3 = 73_{10}$ [A1].
(b) $5 + x \equiv 3 \pmod{7} \Rightarrow x \equiv 3 - 5 = -2 \pmod{7}$ [M1]. Add modulus: $-2 + 7 = 5$ [A1]. So $x = 5$ (or $x \equiv 5 \pmod{7}$).

Check: $5+5=10$, $10 \div 7$ remainder 3. Correct.

## 4. Three common JAMB distractor traps
1. **Reading remainders forwards:** JAMB options often include the reversed digit string (e.g. $1011_2$ instead of $1101_2$). Always read remainders from last division backwards.
2. **Carrying at 10 in another base:** e.g. $23_4 + 13_4$ — distractors give $36_4$ (digit 6 invalid in base 4). Digits must be $< base$. Correct: $23_4 + 13_4 = 102_4$.
3. **Leaving negative modulo answers:** option $-2$ will appear for $x \equiv -2 \pmod{7}$. WAEC/JAMB expect $5$. Always add the modulus to make $0 \le r < m$.

## 5. Quick revision checklist
- [ ] Digits valid: all digits $< base$.
- [ ] Conversion both directions without calculator.
- [ ] Modulo result always in range $0$ to $m-1$.

## Quiz bank
### JAMB MCQ
1. Q: Convert $11011_2$ to base 10. A) 25 B) 27 C) 29 D) 31 | correct_index: 1 | Distractor: 25 comes from miscounting powers ($2^4=16$ not 14); 31 is $11111_2$.
2. Q: Convert $45_{10}$ to base 2. A) $101101_2$ B) $110101_2$ C) $101011_2$ D) $110011_2$ | correct_index: 0 | Distractor: reversed remainder string gives $101101$ vs $101011$ confusion; check $32+8+4+1=45$.
3. Q: Evaluate $24_5 + 32_5$. A) $111_5$ B) $106_5$ C) $56_{10}$ D) $101_5$ | correct_index: 3 | Distractor: $56_{10}$ is decimal value not base-5 form; $111_5$ from carrying at 10.
4. Q: If $7 \equiv x \pmod{5}$, find $x$. A) 1 B) 2 C) 3 D) 4 | correct_index: 1 | Distractor: dividing $7/5=1$ remainder confused with quotient 1.
5. Q: Solve $3x \equiv 4 \pmod{7}$. A) 2 B) 3 C) 5 D) 6 | correct_index: 2 | Distractor: $x=2$ gives $6\equiv6$ not 4; test each value.
6. Q: Find the smallest positive value of $n$ if $n \equiv -5 \pmod{8}$. A) 2 B) 3 C) 5 D) 13 | correct_index: 1 | Distractor: 5 ignores negative sign; 13 adds modulus twice.
### WAEC step checks
1. Q: Convert $312_4$ to base 6. marking_steps: [Expand $312_4$ to base 10, Divide repeatedly by 6, Read remainders backwards] marks: 4
2. Q: If $2x + 3 \equiv 11 \pmod{9}$, find $x$. marking_steps: [Simplify to $2x \equiv 8 \pmod{9}$, Test values or divide, State $x=4$] marks: 3
### Fill blank
- Q: $101_2 + 11_2 =$ ____ (in base 2). Answer: $1000_2$

```diagram
[
  {"type": "box", "x": 150, "y": 150, "label": "243_5 = 2x25+4x5+3"},
  {"type": "arrow", "x": 450, "y": 300, "label": "expand to base 10"},
  {"type": "box", "x": 700, "y": 450, "label": "mod 7 clock: 0-6"}
]
```
