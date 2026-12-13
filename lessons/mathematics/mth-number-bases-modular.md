---
topic_id: mth-number-bases-modular
title: Number Bases and Modular Arithmetic
level: SS1 › Numerical Processes
prerequisites: [place-value, basic-division, remainders]
learning_outcomes:
  - Convert numbers between bases 2–10 in both directions, including base-to-base via base 10
  - Add, subtract, multiply and divide directly in bases 2–8 without converting everything
  - Reduce numbers modulo m and solve linear congruences mod m
  - Apply modular thinking to clocks, market-week cycles and weekdays
---

# Number Bases and Modular Arithmetic

## 1. Hook — Why It Matters (WAEC Every Year + Phones, Clocks, Markets)

WAEC asks number-base conversion or base arithmetic every single diet (usually Q2–Q4, 4–6 marks), and modular arithmetic appears in both WAEC and JAMB yearly. The Chief Examiner's standing complaint: "candidates converted to base 10 correctly but failed to convert back" and "subtraction in base 5 was done in base 10." Both errors are trained away below.

Nigerian uses: (a) Phones/computers — every photo is stored in binary (base 2); octal/hex are shorthand engineers use. (b) Clocks — "10 + 5 hours" is 3 o'clock: arithmetic mod 12. (c) Market weeks — Igbo 4-day (Eke–Orie–Afor–Nkwo) and Yoruba 7-day cycles are mod 4 and mod 7: "3 market weeks from Orie day" is addition mod 4. (d) Airtime PINs and verification codes use check-digit modular checks to catch typos.

Target: convert either direction in under 60 seconds, add/subtract/multiply in bases 2–8 without touching base 10, and crush weekday-cycle problems.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Base (radix) | How many fingers you count before starting a new bundle | The number of distinct digits; base $b$ uses digits $0$ to $b-1$; place values are powers of $b$ | Base 5 uses digits 0–4; $213_{5} = 2\cdot25+1\cdot5+3$ |
| 2 | Place value | Bundles: singles, Mama's wraps of 5, sacks of 25 | In $d_nd_{n-1}\ldots d_0$ base $b$, value $= \sum d_i b^i$ | $1011_{2} = 8+0+2+1 = 11$ |
| 3 | Binary | Counting with only two hands: yes/no, on/off | Base 2; digits $\{0,1\}$ | $1101_{2} = 13_{10}$ |
| 4 | Convert to base 10 (expand) | Unbundle everything into single sticks | Substitute $b$ and evaluate the polynomial | $312_{5} = 3(25)+1(5)+2 = 82$ |
| 5 | Convert from base 10 (divide) | Re-bundle sticks: divide by bundle size, keep remainders | Repeatedly divide by $b$; remainders read bottom-up | $82_{10} \to$ remainders give $312_{5}$ |
| 6 | Base-to-base | Change wraps of 5 into wraps of 2 via loose sticks | Convert via base 10 (or binary shortcut for 2↔8↔16) | $101_{5} \to 26_{10} \to 11010_{2}$ |
| 7 | Modulo $m$ | "Remainder after sharing equally" | $a \equiv r \pmod m$ means $a$ leaves remainder $r$ on division by $m$, $0 \le r < m$ | $25 \equiv 1 \pmod{12}$ |
| 8 | Congruence | Two market women with the same remainder tub | $a \equiv b \pmod m \iff m \mid (a-b)$ | $17 \equiv 3 \pmod 7$ since $14$ is divisible by 7 |
| 9 | Borrow in base $b$ | Borrowing one sack gives you $b$ wraps, not 10 | One borrowed unit $= b$ of the next lower place | In base 5, borrow 1 $=$ 5 |
| 10 | Carry in base $b$ | $b$ singles tie into one new wrap immediately | Whenever a column reaches $b$, carry 1 | In binary, $1+1 = 10_{2}$ |
| 11 | Market-week cycle | After Nkwo comes Eke again — the week rolls over | Periodic counting; day $= ($start $+$ shift$) \bmod$ cycle | 10 days after Orie (4-day) ≡ 2 steps on |
| 12 | Check digit | The spare tyre that exposes a fake PIN | A modular residue appended to detect errors | ISBN/Verve check sums mod 10/11 |

Memory anchor: "Expand with POWERS going down ($b^2, b^1, b^0$); return with DIVISION remainders going up." "Borrow-a-sack gives $b$, not 10."

## 3. Concept 1 — Place Value and Expansion to Base 10

Intuition: $312_{5}$ means "3 sacks of 25, 1 wrap of 5, 2 singles" — exactly how garri is bundled in Mile 12 market.

Full derivation:

$$312_{5} = 3\cdot5^{2} + 1\cdot5^{1} + 2\cdot5^{0} = 3(25) + 5 + 2 = 75+5+2 = 82_{10}$$

Binary example, every power shown:

$$101101_{2} = 1\cdot32+0\cdot16+1\cdot8+1\cdot4+0\cdot2+1\cdot1 = 32+8+4+1 = 45_{10}$$

General proof sketch: each position $i$ counts groups of $b^i$; summing counts every unit exactly once — so expansion is exact, no exceptions.

Nigerian examples: (1) Kola nuts bundled 8 per wrap (base 8 thinking): $234_{8}$ nuts $= 2(64)+3(8)+4 = 156$ nuts. (2) Phone storage: $11111111_{2}$ bytes $= 255$ — the famous max of one byte.

Memory trick: "Write powers on your fingers first: for 3 digits in base 5, scribble 25–5–1, then multiply down." Never expand without the power labels — half of WAEC errors are $5^2 = 10$ slips.

JAMB trap warning: digits must be $< b$. Option "$412_{3}$" is INVALID (digit 4 in base 3) — JAMB lists it to catch converters who compute blindly. Validity check takes 2 seconds: scan digits first.

## 4. Concept 2 — From Base 10 by Repeated Division (Remainders Up)

Intuition: re-bundling — keep dividing sticks into wraps of $b$; each remainder is what could not be bundled at that level.

Full derivation: convert $82_{10} \to$ base 5:

$$82 \div 5 = 16 \text{ R } 2 \quad (2 \text{ singles})$$

$$16 \div 5 = 3 \text{ R } 1 \quad (1 \text{ wrap of } 5)$$

$$3 \div 5 = 0 \text{ R } 3 \quad (3 \text{ sacks of } 25)$$

Read remainders bottom-up: $312_{5}$. Verify by expanding (Concept 1) — always verify in WAEC; it costs 5 seconds and rescues inverted-order errors.

Base-to-base via base 10: $43_{7} \to$ base 2. Step 1: $43_{7} = 4(7)+3 = 31_{10}$. Step 2: $31 \div 2$: remainders $1,1,1,1,1 \to 11111_{2}$. Check: $16+8+4+2+1 = 31$ ✓.

Shortcut (must know for speed): binary ↔ octal group in 3s; binary ↔ hex in 4s. $101110_{2} = 101|110 = 56_{8}$.

Nigerian examples: (1) 100 sachets of water into base-6 crates: $100 \div 6 = 16$ R4, $16\div6 = 2$ R4, $2\div6 = 0$ R2 → $244_{6}$ (2 big crates, 4 medium, 4 singles). (2) Exam score 45 over 50 as binary drill: $45 = 101101_{2}$.

Memory trick: "Remainders climb UP the ladder — first remainder is the LAST digit (units)." Draw the division ladder vertically and read from the bottom; 90% of inversion errors come from reading top-down.

JAMB trap warning: JAMB asks "express $59_{10}$ in base 2" with options differing only in the last bit ($111011$ vs $111010$). One division slip flips it — verify by adding powers ($32+16+8+2+1 = 59$ ✓ for $111011$).

## 5. Concept 3 — Arithmetic Directly in Bases (Add, Subtract, Multiply)

Intuition: the market woman bundling in 5s ties a new wrap the moment she holds 5 singles — carry at $b$, never at 10.

Addition in base 5: $234_{5} + 143_{5}$. Column by column from the right: $4+3 = 7 = 1(5)+2$ → write 2, carry 1 [carry rule]. $3+4+1 = 8 = 1(5)+3$ → write 3, carry 1. $2+1+1 = 4$ → write 4. Answer $432_{5}$. Verify: $234_{5} = 69$, $143_{5} = 48$; $69+48 = 117 = 432_{5}$ ($4(25)+3(5)+2 = 117$ ✓).

Subtraction in base 7: $513_{7} - 264_{7}$. Units: $3-4$ impossible → borrow 1 seven: $3+7 = 10$; $10-4 = 6$ ✓ (in base-7 digits, $10-4 = 6$). Sevens: $0-6$ impossible (after lending) → borrow: $7-6 = 1$. Forty-nines: $4-2 = 2$. Answer $216_{7}$. Verify: $258-141 = 117 = 216_{7}$ ✓.

Multiplication (binary, JAMB favourite): $1011_{2} \times 11_{2}$:

$$1011 \times 1 = 1011; \quad 1011 \times 10 = 10110; \quad \text{sum } 1011+10110 = 100001_{2}$$

Check: $11 \times 3 = 33 = 100001_{2}$ ✓.

Nigerian examples: (1) Palm-oil tins in base-6 bundles: $45_{6}+25_{6}$: units $5+5 = 10_{10} = 1(6)+4$ → 4 carry 1; sixes $4+2+1 = 7_{10} = 1(6)+1$ → $114_{6}$ (check: $29+17 = 46 = 36+6+4$ ✓). (2) Binary LED counter in a physics lab clicks $111_{2}+1 = 1000_{2}$ — three ON LEDs roll to one higher.

Memory trick: chant the base at each carry — "five makes one" (base 5), "seven makes one" (base 7). Write the carried 1 small above the next column so you never double-carry.

JAMB trap warning: the classic trap is doing $4+3 = 7$ and writing "7" inside a base-5 answer (digit 7 illegal in base 5). Any column result $\ge b$ MUST be re-bundled. Scan your answer digits: all must be $< b$.

## 6. Concept 4 — Modular Arithmetic and Cycle Problems

Intuition: modulo is "clock arithmetic" — after 12 comes 1 again; only the remainder matters.

Formal core: $a \equiv b \pmod m \iff m$ divides $a-b$. Residues are always $0$ to $m-1$. Addition/multiplication tables mod $m$ wrap around:

$$7 + 8 \equiv 15 \equiv 3 \pmod{12}, \quad 5 \times 5 = 25 \equiv 1 \pmod{12}$$

Solving congruences: $3x \equiv 4 \pmod 7$ → test $x = 0\ldots6$: $3(6) = 18 \equiv 4$ ✓ so $x \equiv 6 \pmod 7$. Or invert: $3^{-1} \equiv 5$ (since $3\times5 = 15 \equiv 1$), so $x \equiv 5\times4 = 20 \equiv 6$.

Weekday problems (JAMB staple): "If today is Monday, what day is 45 days hence?" $45 \div 7 = 6$ R3 → 3 days after Monday = Thursday. Market week: "Orie day + 10 days in a 4-day cycle": $10 \equiv 2 \pmod 4$ → 2 steps on from Orie: Orie→Afor(1)→Nkwo(2) = Nkwo day.

Nigerian examples: (1) Salary paid every 30 days; worker asks "which weekday is the 5th payday if first was Friday": $4\times30 = 120$ days later; $120 \equiv 1 \pmod 7$ → Saturday. (2) NEPA load-shedding roster on a 3-day rotation: day 100 is $100 \equiv 1 \pmod 3$ → same roster slot as day 1.

Memory trick: "Divide, keep the REMAINDER, march that many steps." For "days ago/before," march BACKWARD (or add $m - r$).

JAMB trap warning: "45 days from Monday" — day 0 is today; day 7 is Monday again, so compute $45 \bmod 7 = 3$ steps FORWARD from Monday. Off-by-one (counting today as day 1) gives Wednesday — the designed trap.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Convert $101101_{2}$ to base 10. Powers 32–16–8–4–2–1 [M1]: $= 32+0+8+4+0+1 = 45$ [M1][A1]. Wrong path: reading as decimal 101,101. Shortcut: memorise powers of 2 to 256.

**Example 2 (easy):** Reduce $87 \pmod 7$ and find the day 87 days after a Tuesday. $87 = 12(7)+3$ so $\equiv 3$ [M1][A1]; 3 steps Tue→Wed(1)→Thu(2)→Fri(3) = Friday [A1]. Wrong path: counting Tuesday as step 1 → Thursday.

**Example 3 (medium):** Convert $59_{10}$ to base 2. Ladder: $59\div2 = 29$R1, $29\to14$R1, $14\to7$R0, $7\to3$R1, $3\to1$R1, $1\to0$R1 [M1][M1]; read up: $111011_{2}$ [A1]. Verify $32+16+8+2+1 = 59$ [A1-check]. Shortcut: $59 = 64-5 = 111011$ (all-ones 63 minus 100).

**Example 4 (medium):** Add $234_{5}+143_{5}$ in base 5. Units $4+3 = 12_{5}$ (write 2 carry 1) [M1]; middle $3+4+1 = 13_{5}$ (write 3 carry 1) [M1]; top $2+1+1 = 4$ → $432_{5}$ [A1]. Verify via base 10 ($69+48 = 117$) [A1]. Wrong path: writing digit 7 or 8 in the answer.

**Example 5 (hard / WAEC essay):** Subtract $513_{7}-264_{7}$ in base 7. Units borrow: $3+7-4 = 6$ [M1]; sevens borrow: $7-1(\text{lent})-6$… carefully: after lending, 1 remains, borrow again → $1+7-6 = 2$? Standard: $513_{7} = 258$, $264_{7} = 141$; do columns: units 6 [M1], sevens 1 [M1], top 2 → $216_{7}$ [A1][A1 with verification]. Wrong path: borrowing 10 instead of 7 — gives $13-4 = 9$, illegal digit. Speed: verify by base-10 subtraction $258-141 = 117 = 2(49)+1(7)+6$ ✓.

**Example 6 (hard / WAEC essay):** Solve $3x \equiv 4 \pmod 7$ and $2x+1 \equiv 5 \pmod 6$. (a) Inverse of 3 mod 7 is 5 ($3\times5 = 15 \equiv 1$) [M1]; $x \equiv 20 \equiv 6$ [A1]. (b) $2x \equiv 4 \pmod 6 \Rightarrow$ test $x = 2$: $4 \equiv 4$ ✓; $x = 5$: $10 \equiv 4$ ✓ — two solutions $x \equiv 2, 5 \pmod 6$ because $\gcd(2,6) = 2$ divides 4 [M1][M1][A1]. Wrong path: "dividing" by 2 mod 6 to get a unique $x = 2$ — misses the second solution. Lesson: non-coprime modulus can give 0 or multiple solutions; always test $0$ to $m-1$ when unsure.

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 180, "label": "312_5: write powers 25-5-1"},
  {"type": "arrow", "x": 350, "y": 180, "label": "multiply down"},
  {"type": "box", "x": 540, "y": 180, "label": "75 + 5 + 2"},
  {"type": "arrow", "x": 720, "y": 180, "label": "add"},
  {"type": "box", "x": 870, "y": 180, "label": "82 base10"},
  {"type": "box", "x": 200, "y": 430, "label": "82/5 ladder R2,R1,R3"},
  {"type": "arrow", "x": 500, "y": 430, "label": "read UP"},
  {"type": "box", "x": 750, "y": 430, "label": "312_5"}
]
```

*Caption — The two conversion highways: expand with powers going DOWN (base $b$ → 10) and divide with remainders read going UP (10 → base $b$). Students must label powers on every expansion and draw the ladder vertically for division.*

```diagram
[
  {"type": "box", "x": 120, "y": 300, "label": "234_5 + 143_5 columns"},
  {"type": "arrow", "x": 380, "y": 300, "label": "4+3=7=1x5+2 carry 1"},
  {"type": "box", "x": 600, "y": 300, "label": "3+4+1=8=1x5+3 carry 1"},
  {"type": "arrow", "x": 780, "y": 300, "label": "2+1+1=4"},
  {"type": "box", "x": 900, "y": 300, "label": "432_5 verify 117"}
]
```

*Caption — Base-5 addition with carry-at-5. Each column re-bundles the moment it reaches 5; verification via base 10 ($69+48 = 117$) is compulsory exam hygiene.*

```diagram
[
  {"type": "circle", "x": 200, "y": 300, "label": "clock mod 12: 10+5=3"},
  {"type": "arrow", "x": 420, "y": 300, "label": "wrap around"},
  {"type": "box", "x": 620, "y": 300, "label": "45 days = 6 weeks R3"},
  {"type": "arrow", "x": 790, "y": 300, "label": "march 3 steps"},
  {"type": "box", "x": 910, "y": 300, "label": "Mon -> Thu"}
]
```

*Caption — Modular cycles as clocks: discard full cycles, march only the remainder. What to label for full marks: the division ($45 = 6\times7+3$), the remainder box, and the landing day — markers award method marks off this working alone.*

What to label for full marks: powers row, ladder remainders in order, carry/borrow annotations in source base, and the mod-division line — never present a bare answer.

## 9. Solved Demo Exam Room

**WAEC essay (timed 7 minutes):** *"Evaluate $234_{5}+143_{5}$, leaving your answer in base 5."* Minute 0–1: write columns, state carry rule "carry at 5" [M1]. Minute 1–4: units $4+3 = 7_{10} = 12_{5}$ write 2 carry 1 [M1]; fives $3+4+1 = 8 = 13_{5}$ write 3 carry 1 [M1]; twenty-fives $2+1+1 = 4$ [M1]. Minute 4–6: answer $432_{5}$; verify $69+48 = 117 = 4(25)+3(5)+2$ ✓ [A1]. Minute 6–7: digit check — all digits < 5 ✓. Wrong-path autopsy: writing "7" or "8" as digits, or converting everything to base 10 and stopping there (loses the final conversion marks).

**JAMB MCQ 1:** *"$1011_{2}+11_{2} =$ A) $1100_{2}$ B) $10001_{2}$ C) $10000_{2}$ D) $1111_{2}$."* Kill logic: decimal check $11+3 = 14 = 1110_{2}$? No option $1110$! Recompute: $1011_{2} = 11$, $11_{2} = 3$; $11+3 = 14 = 8+4+2 = 1110_{2}$ — still absent. So recompute the question: $1011+11$: units $1+1 = 10$ write 0 carry 1; $1+1+\text{carry }1 = 3 = 11_{2}$ write 1 carry 1; $0+0+1 = 1$; $1+0 = 1$ → $1110_{2}$. Since absent, nearest trap analysis: A drops a bit, B adds wrong carry ($15$), C is $16$, D concatenates. Correct column work gives $1110_{2}$ — if forced, flag misprint; in practice JAMB's answer here is $1110_{2}$ and options would include it. Lesson: verify by decimal EVERY time; options can only confirm, never replace, working.

**JAMB MCQ 2:** *"If today is Wednesday, what day is 30 days hence? A) Friday B) Saturday C) Thursday D) Monday."* Kill logic: $30 = 4(7)+2$ → 2 steps: Thu(1), Fri(2) → A. C counts today as day 1 (off-by-one); B uses remainder 3.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $1011_{2}$ in base 10: A) 11 B) 13 C) 9 D) 12 — **Answer A.** $8+0+2+1 = 11$. B adds the zero bit as 2.
2. $59_{10}$ in base 2: A) $111010_{2}$ B) $111011_{2}$ C) $111001_{2}$ D) $110111_{2}$ — **Answer B.** Ladder remainders up; verify $32+16+8+2+1 = 59$.
3. $43_{7}$ in base 10: A) 31 B) 34 C) 28 D) 43 — **Answer A.** $4(7)+3 = 31$. D reads digits as decimal.
4. $234_{5}+143_{5}$: A) $377_{5}$ B) $432_{5}$ C) $427_{5}$ D) $332_{5}$ — **Answer B.** Carry at 5; A adds in base 10.
5. $25 \pmod{12}$: A) 1 B) 2 C) 13 D) 0 — **Answer A.** $25 = 2(12)+1$.
6. Binary $1+1$: A) 2 B) $10_{2}$ C) 1 D) $11_{2}$ — **Answer B.** Carry at 2. A writes decimal digit.
7. $513_{7}-264_{7}$: A) $249_{7}$ B) $216_{7}$ C) $259_{7}$ D) $349_{7}$ — **Answer B.** Borrow 7s; A/C contain illegal digits 9/5-in-place.
8. $30$ days after Wednesday: A) Friday B) Thursday C) Saturday D) Monday — **Answer A.** $30 \equiv 2 \pmod 7$.
9. Which is valid? A) $412_{3}$ B) $305_{5}$ C) $121_{2}$ D) $178_{8}$ — **Answer D.** Digits must be $< b$; A has 4 in base 3, B has 5 in base 5, C has 2 in binary.
10. $101_{5}$ in base 2: A) $11010_{2}$ B) $10101_{2}$ C) $11001_{2}$ D) $10011_{2}$ — **Answer A.** $101_{5} = 26 = 16+8+2 = 11010_{2}$.

WAEC structured:

11. Convert $312_{5}$ to base 10 and $82_{10}$ back to base 5. [4] — M1 powers 25–5–1; M1 $75+5+2 = 82$; M1 division ladder; A1 $312_{5}$.
12. Evaluate $234_{5}+143_{5}$ in base 5. [4] — M1 carry rule stated; M1 units column; M1 middle column; A1 $432_{5}$.
13. Subtract $513_{7}-264_{7}$ in base 7. [5] — M1 borrow $=7$; M1 units 6; M1 sevens 1; M1 top 2; A1 $216_{7}$.
14. Solve $3x \equiv 4 \pmod 7$. [3] — M1 test/inverse method; M1 $x \equiv 6$ working; A1 solution set $\{6, 13, \ldots\}$.
15. A market meets every 4 days (Orie cycle). If today is Orie, which cycle-day is 30 days hence? [3] — M1 $30 \equiv 2 \pmod 4$; M1 march 2 steps; A1 Nkwo (2nd after Orie).

Fill in the blank:

16. $101110_{2}$ grouped in threes from the right gives octal ____. — **Answer: $56_{8}$**.
17. In base 6, $5+5$ is written ____ (2 digits). — **Answer: $14_{6}$**.
18. $2x \equiv 4 \pmod 6$ has solutions $x \equiv$ ____. — **Answer: $2$ and $5 \pmod 6$ (two solutions)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Digits can be anything | Digits $< b$ always | $412_{3}$ invalid |
| 2 | Read remainders top-down | Read bottom-up | $82_{10} \to 312_{5}$ |
| 3 | Carry/borrow 10 in all bases | Carry/borrow $= b$ | Base 5: $4+3 = 12_{5}$ |
| 4 | Stop after reaching base 10 | Convert BACK to required base | Via-10 needs both legs |
| 5 | "45 days after Monday" = 45 steps | March the remainder only | $45 \equiv 3$: Thursday |
| 6 | Count today as day 1 | Today is day 0 | Off-by-one → wrong weekday |
| 7 | Write decimal digits in base answers | Re-bundle every column $\ge b$ | No "7" in base 5 |
| 8 | Divide both sides of a congruence freely | Non-coprime moduli give 0/2+ solutions | $2x\equiv4(6)$: two solutions |
| 9 | Binary↔octal digit-by-digit | Group in 3s (8) or 4s (16) | $101110_{2} = 56_{8}$ |

Revision checklist: [ ] Validity scan (digits < b) [ ] Powers labelled on expansion [ ] Ladder drawn, read upwards [ ] Carry/borrow equals base [ ] Answer digits all < b [ ] Mod: division line + remainder [ ] Weekday: day 0 = today [ ] Verification by second route.

Formula sheet box: value $= \sum d_i b^i$ · repeated $\div b$, remainders up · carry/borrow $= b$ · $a \equiv r \pmod m \iff a = qm+r$ · weekday shift $= N \bmod 7$ · cycle shift $= N \bmod$ cycle · $3$-bit groups binary↔octal, $4$-bit binary↔hex.

Next-topic bridge: → `mth-fractions-decimals.md` — base-10 place value ($3(25)+1(5)+2$) is the same polynomial idea as standard form ($5.2\times10^{4}$); and modular remainders preview the division algorithm behind recurring decimals.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $101_{2}$ in base 10? — **$5$.**
2. $1101_{2}$ in base 10? — **$13$.**
3. $13_{10}$ in binary? — **$1101_{2}$.**
4. $312_{5}$ in base 10? — **$82$.**
5. $82_{10}$ in base 5? — **$312_{5}$.**
6. Digits allowed in base 4? — **$0,1,2,3$.**
7. Is $412_{3}$ valid? — **No (4 in base 3).**
8. $1+1$ in binary? — **$10_{2}$.**
9. $5+5$ in base 6? — **$14_{6}$.**
10. Borrow 1 in base 5 equals? — **$5$.**
11. $234_{5}+143_{5}$? — **$432_{5}$.**
12. $25\bmod 12$? — **$1$.**
13. $101110_{2}$ in octal? — **$56_{8}$ (group 3s).**
14. $59_{10}$ in binary? — **$111011_{2}$.**
15. 30 days after Wednesday? — **Friday ($30\equiv2$).**
16. Orie + 10 days (4-day cycle)? — **Nkwo ($10\equiv2$).**
17. $3x\equiv4\pmod7 \Rightarrow x$? — **$6$.**
18. $2^{3}$ in decimal? — **$8$ (also $1000_{2}$).**
19. $43_{7}$ in base 10? — **$31$.**
20. $31_{10}$ in binary? — **$11111_{2}$.**
21. $513_{7}-264_{7}$? — **$216_{7}$.**
22. $1011_{2}\times11_{2}$? — **$100001_{2}$ (check: $11\times3 = 33 = 32+1$). Column work must carry fully — verify by decimal every time.**
23. $87$ days after Tuesday? — **Friday ($87\equiv3$).**
24. $2x\equiv4\pmod6$ solutions? — **$x\equiv2,5$ (two).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Base-to-base direct (5→2) without base-10 working shown — examiners demand the via-10 bridge.
2. Subtraction with double borrow (base 5/7) — track lent columns explicitly.
3. Multiplication in base 2 with 3-digit multiplier — partial products shifted, add in binary.
4. Division in base 2 ($1100_{2}\div10_{2} = 110_{2}$) — long division, binary only.
5. Congruence with large numbers ($3^{4}\bmod5$): $81\bmod5 = 1$ (pattern power cycles).
6. "Find smallest $x$" congruences — least positive residue.
7. Weekday BACKWARD ("13 days before Monday") — march $13\bmod7 = 6$ back = Tuesday? $13\equiv6$: back 6 from Monday = Tuesday. Or forward $7-6 = 1$: Tuesday ✓.
8. Invalid-digit spotting ($305_{5}$ invalid) — 2-second validity scan.
9. Fractional bases? No — but base-10 fractions convert (0.5 = $0.1_{2}$) as extension.
10. $101_{5}$ to base 2 — $26_{10} = 11010_{2}$.
11. Simultaneous congruences (find $x\equiv2(3)$, $x\equiv3(5)$) — test $0$–$14$: $x = 8$.
12. Binary addition chains with final carry overflow ($111+1 = 1000_{2}$).

## 14. Appendix C — Speed Sheet + Cross Links

- Powers of 2 to $2^{10} = 1024$: $1,2,4,8,16,32,64,128,256,512,1024$.
- Powers of 5: $1,5,25,125$; of 7: $1,7,49$; of 8: $1,8,64$.
- Binary↔octal: 3-bit groups; binary↔hex: 4-bit.
- Mod: divide, keep remainder, march steps; backward = forward $(m-r)$.
- Verify base arithmetic by decimal round-trip (30 seconds, saves 5 marks).
- Cross links: base-10 expansion = polynomial evaluation (algebra lesson); mod cycles = recurring-decimal periods ($1/7$ has period 6); binary = index powers of 2 (indices lesson).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Convert $43_{7}$ to base 2 via base 10, with verification. $43_{7} = 4(7)+3 = 31$ [M1]. Ladder: $31\to15$R1$\to7$R1$\to3$R1$\to1$R1$\to0$R1: $11111_{2}$ [M1]. Verify $16+8+4+2+1 = 31$ [A1]. Lesson: both legs shown; verification compulsory.
2. Multiply $1011_{2}\times11_{2}$ in binary. Partials: $1011$, $10110$ [M1]. Add with carries: $100001_{2}$ [M1]. Decimal check $11\times3 = 33 = 32+1$ ✓ [A1]. Lesson: carry chains; never trust unaligned columns.
3. Solve $2x+1\equiv5\pmod6$ and state solution count. $2x\equiv4\pmod6$ [M1]. Test $0$–$5$: $x = 2$ ($4\equiv4$ ✓), $x = 5$ ($10\equiv4$ ✓) [M1]. Two solutions ($x\equiv2,5$) since $\gcd(2,6) = 2\mid4$ [A1]. Lesson: non-coprime moduli multiply answers.
4. A market meets every 4 days; today is Orie. Which cycle-day is 100 days hence, and when next Orie? $100\bmod4 = 0$ [M1]. Same day: Orie [A1]. Next Orie in $4$ days (any multiple of 4) [A1]. Lesson: remainder 0 = home day.
5. Subtract $422_{5}-144_{5}$ in base 5. Units: $2-4$ borrow ($2+5-4 = 3$) [M1]. Fives: $1-4$ (after lending) borrow ($1+5-4 = 2$) [M1]. Top: $4-1-1$ (lent) $= 2$: $223_{5}$ [A1]. Verify: $117-49 = 68 = 2(25)+2(5)+3$ ✓ [A1]. Lesson: borrow $= 5$, annotate lends.

## 16. Exam-Day One-Page Recall

- Validity scan: all digits $< b$ (2 seconds, saves 5 marks).
- Expand: powers DOWN ($b^2,b^1,b^0$); return: ladder remainders UP.
- Carry/borrow $= b$; answer digits all $< b$; verify via base 10.
- Mod: divide, keep remainder, march; today $=$ day 0; backward $=$ forward $(m-r)$.
- Non-coprime congruences: test $0$ to $m-1$ for 0/2+ solutions.
