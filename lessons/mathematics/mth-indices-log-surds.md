---
topic_id: mth-indices-log-surds
title: Indices, Logarithms and Surds
level: SS1 › Numerical Processes
prerequisites: [fractions-decimals, standard-form, factors]
learning_outcomes:
  - Apply all index laws to simplify and solve exponential equations
  - Convert between index and log form; apply log laws and change of base
  - Simplify surds, add/collect like surds, rationalise denominators with conjugates
---

# Indices, Logarithms and Surds

## 1. Hook — Why It Matters (JAMB 4–6 Yearly + WAEC Compulsory)

Indices/logarithms/surds supply JAMB's highest question count of any SS1 topic (4–6 per paper) and a guaranteed WAEC simplification (5 marks). Examiner reports hammer three failures: "candidates could not express different bases with a common base," "log of a sum was split as sum of logs," and "rationalisation stopped at multiplying by the surd instead of the conjugate." Each is drilled below.

Nigerian uses: (a) Compound interest / thrift (ajo) growth — doubling money is $2^n$; logs answer "how many months to triple?" (b) PHCN/decibels, pH, earthquake magnitude — all logarithmic scales. (c) Betting — fractional odds to decimal odds use index-style multiplication. (d) Construction — diagonal of a 1 m square is $\sqrt2$ m exactly; 1.4 m is an approximation that compounds over 100 slabs.

Target: common-base any exponential equation in 60 s, collapse any log expression with the three laws, and rationalise any binomial denominator flawlessly.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Index (power/exponent) | How many times the number clones itself | In $a^n$, $n$ counts multiplications of $a$; $a^{-n} = 1/a^n$, $a^0 = 1$ ($a\ne0$), $a^{1/n} = \sqrt[n]{a}$ | $2^{-3} = 1/8$ |
| 2 | Base | The mother that clones | The number being multiplied; equal bases allow law-merging | In $3^{2x}$, base is 3 |
| 3 | Exponential equation | "Find how many doublings" puzzle | Equation with unknown in the exponent; solve via common base or logs | $2^{x} = 8 \Rightarrow x = 3$ |
| 4 | Logarithm | "How many times did you multiply?" — the reverse question | $\log_a x = n \iff a^n = x$ ($a>0,a\ne1,x>0$) | $\log_2 8 = 3$ |
| 5 | Common log / natural log | Village log (base 10) vs science log (base $e$) | $\log x = \log_{10}x$; $\ln x = \log_e x$ | $\log 1000 = 3$ |
| 6 | Characteristic / mantissa | Address: street number + house number | $\log_{10}N = $ integer characteristic + decimal mantissa from tables | $\log 52 = 1.7160$ |
| 7 | Surd | A root that refuses to come out clean | Irrational root: $\sqrt[n]{a}$ with no rational value, in simplest form $k\sqrt{m}$ square-free | $\sqrt{12} = 2\sqrt3$ |
| 8 | Like surds | Same-root siblings that can merge | Same radicand: $a\sqrt{m}\pm b\sqrt{m} = (a\pm b)\sqrt{m}$ | $3\sqrt2+5\sqrt2 = 8\sqrt2$ |
| 9 | Conjugate | The twin with the middle sign flipped | Conjugate of $a+\sqrt{b}$ is $a-\sqrt{b}$; product $= a^2-b$ (rational) | $(2+\sqrt3)(2-\sqrt3) = 1$ |
| 10 | Rationalise | Evict the root from the basement | Multiply top and bottom by conjugate/surd to clear denominator surds | $\frac{2}{3+\sqrt5} = \frac{3-\sqrt5}{2}$ |
| 11 | Change of base | Translator between log languages | $\log_a x = \frac{\log_b x}{\log_b a}$ | $\log_2 10 = \frac{\log 10}{\log 2}$ |
| 12 | Antilog | Log in reverse — from question back to answer | If $\log x = 1.7160$ then $x = \text{antilog}(1.7160) = 52$ | Tables read backwards |

Memory anchor: "Logs are POWERS in disguise — ask the exponent." "Conjugate = Change the middle sign." "Like surds marry; unlike surds stay single."

## 3. Concept 1 — Index Laws and Exponential Equations

Intuition: indices count clone-generations — merging generations adds counts, splitting subtracts.

The six laws derived from counting (show $a^3\cdot a^2 = (a\cdot a\cdot a)(a\cdot a) = a^5$ → add):

$$a^m\cdot a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad (a^m)^n = a^{mn}$$

$$a^0 = 1, \quad a^{-n} = \frac{1}{a^n}, \quad a^{m/n} = \sqrt[n]{a^m} = (\sqrt[n]{a})^m$$

Common-base method, all steps — solve $4^{x}-7(2^{x})+12 = 0$? First simpler: $9^{x} = 27$:

$$9^{x} = 27 \Rightarrow (3^2)^{x} = 3^3 \Rightarrow 3^{2x} = 3^3 \Rightarrow 2x = 3 \Rightarrow x = \tfrac32$$

Disguised quadratic: $2^{2x}-5(2^x)+6 = 0$; let $y = 2^x$:

$$y^2-5y+6 = 0 \Rightarrow (y-2)(y-3) = 0 \Rightarrow y = 2,3 \Rightarrow 2^x = 2 \Rightarrow x = 1; \quad 2^x = 3 \Rightarrow x = \log_2 3 = \frac{\log 3}{\log 2}$$

Negative/fractional drill: $8^{-2/3} = \frac{1}{8^{2/3}} = \frac{1}{(\sqrt[3]{8})^2} = \frac{1}{2^2} = \frac14$.

Nigerian examples: (1) Ajo doubling: ₦50,000 doubling every contribution cycle for 3 cycles: $50000\times2^3 = $ ₦400,000. (2) Phone battery decay: charge $\times (0.9)^n$ after $n$ years — negative-exponent thinking.

Memory trick: "Same BASE, play with POWERS: multiply→add, divide→subtract, power-of-power→multiply. Different bases? FORCE a common ancestor (4 and 8 are both 2s)."

JAMB trap warning: $2^{x}+2^{x} = 2^{x+1}$, NOT $4^x$ or $2^{2x}$ — addition never merges bases; factorise: $2^{x}(1+1)$. JAMB's $3^{x+1}-3^{x}$ options exploit this: $= 3^{x}(3-1) = 2\cdot3^{x}$.

## 4. Concept 2 — Logarithm Laws and Change of Base

Intuition: logs turn multiplication into addition — the way a market woman turns "bags × price" into tally strokes.

Laws derived from index laws (since logs ARE exponents). If $x = a^m$, $y = a^n$:

$$\log_a(xy) = \log_a a^{m+n} = m+n = \log_a x+\log_a y$$

$$\log_a\left(\frac{x}{y}\right) = \log_a x-\log_a y, \quad \log_a x^n = n\log_a x$$

$$\log_a a = 1, \quad \log_a 1 = 0, \quad \log_a x = \frac{\log_b x}{\log_b a}$$

Collapse drill:

$$\log 2+\log 3-\log 1.5\text{ hmm take } 2\log3+\log2-\log12 = \log\frac{9\times2}{12} = \log1.5$$

Better WAEC-style: evaluate $\log_{10} 4+\log_{10} 25 = \log_{10} 100 = 2$.

Solve $\log_2(x-1)+\log_2 3 = 4$: $\log_2 3(x-1) = 4 \Rightarrow 3(x-1) = 16 \Rightarrow x = 19/3$. CHECK domain: $x-1 > 0$ ✓.

Nigerian examples: (1) Richter: magnitude 6 vs 5 quake releases $10^1 = 10\times$ energy — one log unit is tenfold. (2) Compound: "when does ₦100k at 10% p.a. exceed ₦200k?" $1.1^n > 2 \Rightarrow n > \log2/\log1.1 \approx 7.27$ → 8 years.

Memory trick: "PLUS outside, MULTIPLY inside; number in FRONT, POWER inside: $2\log3 = \log9$." And "log of a SUM never splits: $\log(a+b) \ne \log a+\log b$ — the unforgivable sin."

JAMB trap warning: $\log 0$ and $\log(\text{negative})$ do not exist — equations yielding them have NO solution (extraneous). Also $\log_a x$ with base $a \le 0$ or $a = 1$ is undefined — "find $a$ given $\log_a 8 = 3$" gives $a = 2$ only ($a = -2$ rejected: $(-2)^3 = -8 \ne 8$… actually valid cube but log bases must be positive).

## 5. Concept 3 — Surds: Simplify, Collect, Rationalise

Intuition: surds are roots that will not "come out" — factor out the perfect squares hiding inside, exactly like pulling complete wraps out of a mixed bundle.

Simplify by largest-square-factor:

$$\sqrt{48} = \sqrt{16\times3} = 4\sqrt3, \quad \sqrt{72} = \sqrt{36\times2} = 6\sqrt2$$

Collect like surds:

$$3\sqrt{12}+2\sqrt{27} = 3(2\sqrt3)+2(3\sqrt3) = 6\sqrt3+6\sqrt3 = 12\sqrt3$$

Multiply: $(2+\sqrt3)(5-\sqrt3) = 10-2\sqrt3+5\sqrt3-3 = 7+3\sqrt3$.

Rationalise monomial: $\frac{6}{\sqrt3} = \frac{6\sqrt3}{3} = 2\sqrt3$. Binomial with conjugate, all steps:

$$\frac{2}{3+\sqrt5} = \frac{2(3-\sqrt5)}{(3+\sqrt5)(3-\sqrt5)} = \frac{2(3-\sqrt5)}{9-5} = \frac{2(3-\sqrt5)}{4} = \frac{3-\sqrt5}{2}$$

Denominator check: $9-5 = 4$ rational ✓.

Nigerian examples: (1) Square plot 1 m side: diagonal $\sqrt2$ m kept exact through costing; $1.4$ approximation × 1,000 m of fencing misprices by metres. (2) Roof brace: $\sqrt{75} = 5\sqrt3$ m of timber — factor 25 out to price per $\sqrt3$-unit.

Memory trick: "Biggest SQUARE out first: 48→16, 72→36, 50→25." And "denominator with ± surd → multiply by its TWIN (sign flipped)."

JAMB trap warning: rationalising $\frac{1}{2-\sqrt3}$ by multiplying by $\sqrt3$ alone (instead of conjugate $2+\sqrt3$) leaves $2\sqrt3-3$ below — still surdic, zero marks. Binomial denominators ALWAYS need the conjugate. Also never leave $\sqrt{12}$ unreduced — "simplest surd form" costs the final mark.

## 6. Concept 4 — Mixed Drills, Tables and Approximation Checks

Intuition: log tables split every number into street (characteristic) + house (mantissa) — the mantissa depends only on digits, so $52$, $520$, $0.052$ share mantissa $.7160$.

Evaluate with tables: $\log 52 = 1.7160$ (characteristic 1 since $10^1 \le 52 < 10^2$). Antilog reverses: $\text{antilog}(2.7160) = 520$.

Combined index-log-surds WAEC hybrid: "given $\log_{10}2 = 0.3010$, find $\log_{10} 5$": $\log 5 = \log(10/2) = 1-0.3010 = 0.6990$. Classic free marks.

Approximation check habit: $\sqrt3 \approx 1.732$, $\sqrt2 \approx 1.414$, $\log2 \approx 0.3010$, $\log3 \approx 0.4771$ — memorise these four; they verify every simplification numerically.

Nigerian examples: (1) Population growth $P = 200{,}000(1.03)^n$: find $n$ for 300,000: $1.03^n = 1.5 \Rightarrow n = \log1.5/\log1.03 \approx 13.7 \to 14$ years. (2) Pure-water seller: profit doubling yearly — "rule of 72": years to double $\approx 72/(\text{rate}\%)$.

Memory trick: "Four magic numbers: $\sqrt2 = 1.414$, $\sqrt3 = 1.732$, $\log2 = 0.3010$, $\log3 = 0.4771$." Check every exact answer by decimal: $2\sqrt3 \approx 3.464$ should match calculator $2\times1.732$.

JAMB trap warning: "simplify to simplest surd form" with options $2\sqrt{12}$ vs $4\sqrt3$ — $2\sqrt{12}$ still contains square factor 4, so $4\sqrt3$ wins. And log options $\log 6$ vs $\log2+\log3$ — identical values, but "single log" demanded → $\log6$.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Simplify $\frac{2^5\times2^3}{2^4}$. Add top: $2^8$ [M1]; subtract: $2^{8-4} = 2^4 = 16$ [A1]. Wrong path: $2^{5\times3}/2^4$ (multiplying powers on multiplication). Shortcut: net exponent $5+3-4 = 4$ in one line.

**Example 2 (easy):** Simplify $\sqrt{48}$. Largest square $16$ [M1]; $= 4\sqrt3$ [A1]. Wrong path: $\sqrt{16}\times\sqrt{3} = 4\times3$… no — $\sqrt{16}\times\sqrt3 = 4\sqrt3$, but some write $\sqrt{48} = \sqrt{40}+\sqrt8$ (splitting over + — illegal).

**Example 3 (medium):** Solve $3^{2x}-4(3^x)+3 = 0$. Let $y = 3^x$: $y^2-4y+3 = 0$ [M1]; $(y-1)(y-3) = 0$ [M1]; $3^x = 1 \Rightarrow x = 0$; $3^x = 3 \Rightarrow x = 1$ [A1][A1]. Wrong path: $3^{2x} = (3^x)^2$ missed — attempts common-base on three terms. Shortcut: recognise quadratic-in-disguise pattern $a^{2x}+b(a^x)+c$.

**Example 4 (medium):** Evaluate $\log_{10}4+\log_{10}25$. Combine: $\log(4\times25)$ [M1]; $= \log100 = 2$ [A1]. Wrong path: $\log4\times\log25$ (confusing + with ×). Shortcut: spot $4\times25 = 100$ instantly.

**Example 5 (hard / WAEC essay):** Rationalise $\frac{5}{2-\sqrt3}$ and evaluate to 3 s.f. Conjugate $2+\sqrt3$ [M1]; $= \frac{5(2+\sqrt3)}{4-3} = 5(2+\sqrt3) = 10+5\sqrt3$ [M1][A1]; $\approx 10+8.660 = 18.660 \to 18.7$ [A1]. Wrong path: multiplying by $\sqrt3$ only — denominator stays surdic. Speed: $(2-\sqrt3)(2+\sqrt3) = 1$ is worth memorising.

**Example 6 (hard / WAEC essay):** Solve $\log_2(x-1)+\log_2 3 = 4$. Combine: $\log_2 3(x-1) = 4$ [M1]; $3(x-1) = 2^4 = 16$ [M1]; $x-1 = 16/3 \Rightarrow x = 19/3$ [A1]; domain check $19/3-1 > 0$ ✓ [A1]. Wrong path: $x-1+3 = 16$ (adding inside logs). Lesson: logs compress MULTIPLICATION, never addition.

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 180, "label": "9^x = 27"},
  {"type": "arrow", "x": 300, "y": 180, "label": "common base 3"},
  {"type": "box", "x": 500, "y": 180, "label": "3^2x = 3^3"},
  {"type": "arrow", "x": 700, "y": 180, "label": "equate powers"},
  {"type": "box", "x": 880, "y": 180, "label": "x = 3/2"},
  {"type": "box", "x": 200, "y": 430, "label": "log(xy)=logx+logy"},
  {"type": "arrow", "x": 520, "y": 430, "label": "collapse"},
  {"type": "box", "x": 780, "y": 430, "label": "log(4x25)=log100=2"}
]
```

*Caption — Common-base pipeline (top) and log-collapse pipeline (bottom). Students must write the common-base line explicitly — it carries M1 even when the final $x$ slips.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "sqrt(48) -> 16 x 3"},
  {"type": "arrow", "x": 360, "y": 300, "label": "biggest square out"},
  {"type": "box", "x": 590, "y": 300, "label": "4 sqrt3"},
  {"type": "arrow", "x": 740, "y": 300, "label": "check 4x1.732"},
  {"type": "box", "x": 890, "y": 300, "label": "~6.928 OK"}
]
```

*Caption — Surd simplification with decimal verification. The check ($4\times1.732 = 6.928$ vs $\sqrt{48} \approx 6.928$) catches unsimplified or wrongly-split surds.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "5/(2-sqrt3)"},
  {"type": "arrow", "x": 300, "y": 300, "label": "x conjugate (2+sqrt3)"},
  {"type": "box", "x": 520, "y": 300, "label": "5(2+sqrt3)/(4-3)"},
  {"type": "arrow", "x": 720, "y": 300, "label": "denominator = 1"},
  {"type": "box", "x": 880, "y": 300, "label": "10+5sqrt3"}
]
```

*Caption — Conjugate rationalisation: the denominator collapses to $a^2-b$. What to label for full marks: the conjugate stated, the $(a-b)(a+b) = a^2-b^2$ line, and the simplified exact form before any decimal.*

What to label for full marks: common-base line, log-combination line with law named, conjugate line, and simplest-form box.

## 9. Solved Demo Exam Room

**WAEC essay (timed 7 minutes):** *"Solve $2^{2x}-5(2^x)+6 = 0$."* Minute 0–1: recognise quadratic-in-disguise, set $y = 2^x$ [M1]. Minute 1–3: $y^2-5y+6 = (y-2)(y-3) = 0$ [M1][M1]. Minute 3–5: $2^x = 2 \Rightarrow x = 1$; $2^x = 3 \Rightarrow x = \log3/\log2$ [A1][A1]. Minute 5–7: check $x = 1$: $4-10+6 = 0$ ✓. Wrong-path autopsy: writing $2^{2x} = 4^x$ then stalling, or "dividing through by $2^x$" and losing a root. Speed shortcut: pattern $a^{2x}+b\cdot a^x+c$ → substitute instantly, no hesitation.

**JAMB MCQ 1:** *"Simplify $3^{x+1}-3^{x}$: A) $3$ B) $2\cdot3^{x}$ C) $3^{2x}$ D) $0$."* Kill logic: C merges by addition (illegal); D claims cancellation (nothing cancels). Live: $3^{x}(3-1) = 2\cdot3^{x}$ → B. Five-second factorisation beats all laws.

**JAMB MCQ 2:** *"If $\log_{10}2 = 0.3010$, $\log_{10}5 =$ A) 0.6990 B) 0.6020 C) 0.3010 D) 1.3010."* Kill logic: C repeats given; D adds 1 (that is $\log20$). Live: $\log5 = \log(10/2) = 1-0.3010 = 0.6990$ → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $\frac{2^5\times2^3}{2^4}$: A) $2^4$ B) $2^{12}$ C) $2^2$ D) $2^8$ — **Answer A.** Net $5+3-4 = 4$. B multiplies exponents.
2. $8^{-2/3}$: A) $-4$ B) $1/4$ C) $-1/4$ D) $4$ — **Answer B.** $(\sqrt[3]{8})^2 = 4$, reciprocal. Sign never goes negative from a positive base.
3. $\log_2 8$: A) 3 B) 4 C) 8 D) 2 — **Answer A.** $2^3 = 8$.
4. $\log4+\log25$ (base 10): A) 2 B) 100 C) $\log100$ unsimplified D) 29 — **Answer A.** $\log(100) = 2$; full evaluation demanded.
5. $\sqrt{72}$ simplest: A) $6\sqrt2$ B) $2\sqrt{18}$ C) $3\sqrt8$ D) $\sqrt{36}\sqrt2$ — **Answer A.** Only A is square-free inside. B/C still contain squares.
6. Rationalise $6/\sqrt3$: A) $2\sqrt3$ B) $6\sqrt3$ C) $\sqrt3/2$ D) $3\sqrt2$ — **Answer A.** $\frac{6\sqrt3}{3} = 2\sqrt3$.
7. $3^{x+1}-3^x$: A) $2\cdot3^x$ B) 3 C) $3^{2x}$ D) 0 — **Answer A.** Factor $3^x$.
8. $\log2 = 0.3010 \Rightarrow \log5$: A) 0.6990 B) 0.6020 C) 1.3010 D) 0.3010 — **Answer A.** $1-0.3010$.
9. $(2+\sqrt3)(2-\sqrt3)$: A) 1 B) 7 C) 4 D) $4-3\sqrt3$ — **Answer A.** $4-3 = 1$. FOIL carefully: middle terms cancel.
10. $9^x = 27$: A) 3/2 B) 2 C) 3 D) 9/2 — **Answer A.** $3^{2x} = 3^3$.

WAEC structured:

11. Solve $3^{2x}-4(3^x)+3 = 0$. [5] — M1 substitution $y = 3^x$; M1 quadratic formed; M1 factorised; A1 $x = 0$; A1 $x = 1$.
12. Evaluate $\log 4+\log 25-\log 1$ (base 10). [3] — M1 combine to $\log100$; M1 $\log1 = 0$; A1 $2$.
13. Rationalise $\frac{5}{2-\sqrt3}$, evaluate to 3 s.f. [5] — M1 conjugate; M1 denominator $= 1$; A1 $10+5\sqrt3$; M1 decimal $18.660\ldots$; A1 $18.7$.
14. Simplify $3\sqrt{12}+2\sqrt{27}-\sqrt{48}$. [4] — M1 each to $k\sqrt3$ ($6\sqrt3, 6\sqrt3, 4\sqrt3$); M1 collect; A1 $8\sqrt3$; A1 check $\approx 13.856$.
15. Solve $\log_2(x-1)+\log_2 3 = 4$. [4] — M1 combine; M1 $3(x-1) = 16$; A1 $x = 19/3$; A1 domain check.

Fill in the blank:

16. $2^x+2^x = $ ____. — **Answer: $2^{x+1}$**.
17. $\log(a+b)$ can/cannot be split: it ____ be split. — **Answer: cannot**.
18. Conjugate of $3-2\sqrt5$ is ____. — **Answer: $3+2\sqrt5$; product $= 9-20 = -11$**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | $2^x+2^x = 2^{2x}$ | Factor: $2^{x+1}$ | $3^1+3^1 = 6 = 2\cdot3$ |
| 2 | $\log(a+b) = \log a+\log b$ | Never split sums | $\log6 \ne \log2+\log5$? Actually $2+3=5$… use $\log10 \ne \log4+\log6$? $\log(4\times6)$… correct: $\log(a+b)$ stays |
| 3 | Multiply exponents on × | Add on ×, multiply on power-of-power | $2^3\cdot2^2 = 2^5$ |
| 4 | Rationalise binomial with single surd | Use conjugate | $\frac{1}{2-\sqrt3}\times\frac{2+\sqrt3}{2+\sqrt3}$ |
| 5 | Leave $\sqrt{12}$ as answer | Simplest square-free form | $2\sqrt3$ |
| 6 | Ignore log domain | Arguments $> 0$, base $> 0,\ne1$ | Reject $\log(-2)$ roots |
| 7 | $a^{-n} = -a^n$ | Reciprocal: $1/a^n$ | $2^{-3} = 1/8$ |
| 8 | Split roots over + | $\sqrt{a+b} \ne \sqrt a+\sqrt b$ | $\sqrt{25} = 5 \ne 3+4$? $\sqrt9+\sqrt{16} = 7 \ne 5$ |
| 9 | Drop the second exponential root | Quadratic-in-disguise gives two | $y = 2,3 \Rightarrow x = 1, \log_23$ |

Revision checklist: [ ] Common-base reflex [ ] Disguised-quadratic spotted [ ] Log laws: +→×, −→÷, front→power [ ] Domain checked [ ] Surds square-free [ ] Conjugate for binomials [ ] Decimal check with 4 magic numbers.

Formula sheet box: $a^ma^n = a^{m+n}$ · $a^m/a^n = a^{m-n}$ · $(a^m)^n = a^{mn}$ · $\log_a xy = \log_a x+\log_a y$ · $\log_a x/y = \log_a x-\log_a y$ · $\log_a x^n = n\log_a x$ · $\log_a x = \frac{\log_b x}{\log_b a}$ · $(a\pm\sqrt b)(a\mp\sqrt b) = a^2-b$.

Next-topic bridge: → `mth-expressions-change-subject.md` — index laws ARE algebra's power rules, log equations solve by the same "isolate then invert" unwrapping, and surd denominators are algebraic fractions with roots.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $2^{-3}$? — **$1/8$.**
2. $9^{-1/2}$? — **$1/3$.**
3. $8^{2/3}$? — **$4$.**
4. $\frac{2^5\times2^3}{2^4}$? — **$2^4 = 16$.**
5. $x^0$ ($x\ne0$)? — **$1$.**
6. $\log_2 32$? — **$5$.**
7. $\log_{10} 0.01$? — **$-2$.**
8. $\log4+\log25$ (base 10)? — **$2$.**
9. $\log2 = 0.3010 \Rightarrow \log5$? — **$0.6990$.**
10. $\sqrt{48}$? — **$4\sqrt3$.**
11. $\sqrt{72}$? — **$6\sqrt2$.**
12. $3\sqrt{12}+2\sqrt{27}$? — **$12\sqrt3$.**
13. $\frac{6}{\sqrt3}$? — **$2\sqrt3$.**
14. Conjugate of $2-\sqrt3$? — **$2+\sqrt3$ (product 1).**
15. $\frac{5}{2-\sqrt3}$? — **$10+5\sqrt3$.**
16. $9^x = 27 \Rightarrow x$? — **$3/2$.**
17. $3^{2x}-4(3^x)+3 = 0$? — **$x = 0, 1$.**
18. $2^x+2^x$? — **$2^{x+1}$.**
19. $3^{x+1}-3^x$? — **$2\cdot3^x$.**
20. $\log_2(x-1)+\log_2 3 = 4$? — **$x = 19/3$.**
21. $(2+\sqrt3)(2-\sqrt3)$? — **$1$.**
22. $\log(a+b)$ splits? — **NEVER.**
23. $\sqrt2, \sqrt3, \log2, \log3$ to 4 figs? — **$1.414, 1.732, 0.3010, 0.4771$.**
24. $\log6$ as sum? — **$\log2+\log3$.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Negative fractional powers ($27^{-2/3} = 1/9$) — root then reciprocal, either order.
2. Zero exponent traps ($ (x^2)^0 = 1$, $x\ne0$).
3. Same-base-hunt with three terms ($4^x, 9^x$ mixed — try $y$-substitution per base).
4. Log with algebraic argument ($\log(x^2-3) = 0 \Rightarrow x^2 = 4 \Rightarrow x = \pm2$, check domain).
5. Change of base to compare ($\log_2 10$ vs $3$: $10<8$? no, $2^3 = 8<10$ so $>3$).
6. Surd in denominator with coefficient ($\frac{3}{2\sqrt5} = \frac{3\sqrt5}{10}$).
7. Nested roots ($\sqrt{16} = 4$ exact — never leave $\sqrt{16}$).
8. $\sqrt{a}+\sqrt{b}$ estimation bounds (between integers).
9. Table/mantissa reading ($\log52 = 1.7160$; antilog reverses).
10. $a^{-n}$ with negative base? Bases stay positive in JAMB — flag domain.
11. Simultaneous indices ($2^x = 8$, $3^y = 9$ systems).
12. "Simplest surd form" with hidden squares ($2\sqrt{12} = 4\sqrt3$ — finish the job).

## 14. Appendix C — Speed Sheet + Cross Links

- Magic four: $\sqrt2 = 1.414$, $\sqrt3 = 1.732$, $\log2 = 0.3010$, $\log3 = 0.4771$.
- Common-base reflex: 4, 8, 16, 32 are 2s; 9, 27, 81 are 3s.
- Quadratic-in-disguise: $a^{2x}+b\cdot a^x+c \to y$-substitute instantly.
- Surds: biggest square out; binomial denominator → conjugate.
- Verify numerically: $2\sqrt3 \approx 3.464$ vs calculator.
- Cross links: index laws → standard-form arithmetic (fractions lesson); logs → pH/decibel scales (science); surd conjugates → algebraic fractions (expressions lesson).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Solve $4^{x}-7(2^{x})+12 = 0$. Recognise $4^{x} = (2^{x})^2$; set $y = 2^{x}$ [M1]. $y^2-7y+12 = (y-3)(y-4) = 0$ [M1]. $2^{x} = 3 \Rightarrow x = \log3/\log2$; $2^{x} = 4 \Rightarrow x = 2$ [A1][A1]. Lesson: common-base first, substitute on sight.
2. Evaluate $\log_{10} 40$ given $\log_{10} 2 = 0.3010$. $40 = 4\times10 = 2^2\times10$ [M1]. $\log40 = 2(0.3010)+1 = 1.6020$ [M1][A1]. Check: $10^{1.602} \approx 40$ ✓ [hygiene]. Lesson: decompose into known logs.
3. Simplify $\frac{\sqrt{50}-\sqrt{8}}{\sqrt{2}}$. $= 5\sqrt2-2\sqrt2$ over $\sqrt2$? First: $\sqrt{50} = 5\sqrt2$, $\sqrt8 = 2\sqrt2$ [M1]. Numerator $3\sqrt2$; divide: $3$ [M1][A1]. Common trap: $\sqrt{50/2}-\sqrt{8/2} = 5-2 = 3$ — same answer, valid shortcut [A1-alt]. Lesson: simplify first, divide once.
4. Solve $\log_3(x+2)+\log_3 x = 1$. Combine: $\log_3 x(x+2) = 1$ [M1]. $x^2+2x = 3 \Rightarrow x = 1, -3$ [M1]. Domain $x>0$: reject $-3$ [M1]. $x = 1$ [A1]. Lesson: logs demand domain checks — extraneous roots lurk.
5. Rationalise $\frac{6}{3-\sqrt3}$ and evaluate to 2 d.p. Conjugate $3+\sqrt3$ [M1]. $= \frac{6(3+\sqrt3)}{9-3} = 3+\sqrt3$ [M1][A1]. $\approx 4.73$ [A1]. Lesson: $(a-b)(a+b) = a^2-b^2$ collapses the denominator.

## 16. Exam-Day One-Page Recall

- Same base → play with powers; different bases → force common ancestor.
- Disguised quadratics: $a^{2x}+b\cdot a^x+c$ → $y$-substitute instantly.
- Log laws: +→×, −→÷, front→power; sums never split; domain $>0$.
- Surds: biggest square out; simplest square-free; binomial → conjugate.
- Magic four ($\sqrt2,\sqrt3,\log2,\log3$); verify numerically; $+C$? no — that's integration.
