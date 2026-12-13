---
topic_id: mth-fractions-decimals
title: Fractions, Decimals and Approximations
level: SS1 › Numerical Processes
prerequisites: [bodmas, factors-multiples, place-value]
learning_outcomes:
  - Simplify fractions with BODMAS, including complex/vulgar fractions
  - Convert recurring decimals to exact fractions
  - Round to decimal places, significant figures and standard form, with error bounds
---

# Fractions, Decimals and Approximations

## 1. Hook — Why This Topic Prints Marks Every Year

WAEC puts a fraction/BODMAS simplification as Question 1 of Paper 2 (compulsory, 5 marks) in almost every diet since 2015, and JAMB asks 2–4 questions yearly on recurring decimals, standard form and bounds. The WAEC Chief Examiner's report repeats one lament yearly: "candidates truncated recurring decimals instead of converting to exact fractions" and "premature approximation cost the accuracy mark." This lesson fixes both permanently.

Real Nigerian uses: (a) Market — Mama Nkechi sells rice at ₦850 per Congo; 2½ Congos = $2.5 \times 850$; if you add before multiplying you cheat yourself — BODMAS is market money. (b) Airtime — ₦100 shared among 3 people is ₦$33.333\ldots$ each; only $\tfrac{100}{3} = 33\tfrac{1}{3}$ is exact. (c) Betting odds — "3/1 odds" is a vulgar fraction meaning profit = $3 \times$ stake. (d) Construction — a bricklayer mixing 1:4 cement-sand ratio who rounds 0.333 bags to 0.3 under-mixes every third batch; error bounds are structural safety.

Target for you: simplify any complex fraction in under 90 seconds, convert any recurring decimal in under 60 seconds, and never lose an accuracy mark again.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Vulgar (common) fraction | A piece of agege bread cut into equal parts; top says pieces taken, bottom says pieces cut | $a/b$ where $a,b$ are integers, $b \ne 0$; proper if $a<b$, improper if $a \ge b$ | $\tfrac{7}{4}$ is improper; $=1\tfrac{3}{4}$ as mixed number |
| 2 | Mixed number | "1 whole bread plus half" — a whole number hugging a fraction | $p\tfrac{a}{b} = p + a/b = \frac{pb+a}{b}$ | $1\tfrac{3}{4} = \tfrac{7}{4}$ |
| 3 | Complex fraction | A fraction wearing another fraction as clothes — fraction inside fraction | An expression with a fraction in numerator, denominator, or both; the longest bar is the main division | $\frac{1/2}{3/4} = \tfrac12 \div \tfrac34 = \tfrac23$ |
| 4 | Recurring decimal | A song chorus that never ends: 3-3-3-3 forever | A decimal whose digit-block repeats infinitely; written with dots, e.g. $0.\dot{3}$, $0.\dot{1}4\dot{2}$ | $0.\dot{3} = \tfrac13$ exactly |
| 5 | Terminating decimal | A song that ends — digits stop | A decimal with finitely many digits; equals a fraction with denominator $2^m5^n$ | $0.125 = \tfrac18$ |
| 6 | BODMAS | Queue rules at the ATM — who goes first | Order: Brackets, Of (powers/roots), Division/Multiplication (left→right), Addition/Subtraction (left→right) | $2+3\times4 = 14$, not 20 |
| 7 | Decimal places (d.p.) | Counting doors after the junction | Digits after the decimal point | $3.1416$ to 2 d.p. $= 3.14$ |
| 8 | Significant figures (s.f.) | Counting real people in a queue, ignoring empty chairs at the front | Digits counted from the first non-zero digit, including zeros after it | $0.004070 \to 3$ s.f. $= 0.00407$ |
| 9 | Standard form | Packing plenty load into one Ghana-Must-Go: $A \times 10^n$ | $A \times 10^n$ with $1 \le A < 10$, integer $n$ | $0.00052 = 5.2\times10^{-4}$ |
| 10 | Error bounds | The wobble room around your measurement — "between this and that" | If $x$ rounds to $r$ at unit $u$, then $r-u/2 \le x < r+u/2$ | $3.14$ (2 d.p.) $\Rightarrow x \in [3.135, 3.145)$ |
| 11 | Lowest terms | Squeezing juice until no pulp remains | Fraction with $\gcd(a,b) = 1$ | $\tfrac{54}{99} = \tfrac{6}{11}$ |
| 12 | Reciprocal | The wrestling reversal — flip top and bottom | Reciprocal of $a/b$ is $b/a$; $x^{-1} = 1/x$ | Reciprocal of $\tfrac98$ is $\tfrac89$ |

Memory anchor: "Proper fractions are Proper gentlemen — always smaller on top." "Recurring = Repeating chorus." "S.f. Starts at first Soldier (non-zero) standing."

## 3. Concept 1 — BODMAS With Fractions (The Longest Bar Rules)

Intuition: a fraction bar IS a bracket plus division. In $\frac{2}{3}+\frac{3}{4}\div\frac{9}{8}$ the $\div$ binds tighter than $+$, exactly like market money: discount (multiplication) applies before adding delivery fee.

Full derivation — invert-and-multiply, all steps shown:

$$\frac{a}{b} \div \frac{c}{d} = \frac{a/b}{c/d}$$

Multiply top and bottom by the reciprocal of the denominator, $\frac{d}{c}$:

$$= \frac{(a/b)\times(d/c)}{(c/d)\times(d/c)} = \frac{(a/b)\times(d/c)}{1} = \frac{a}{b}\times\frac{d}{c}$$

Hence: copy first, flip second, multiply. Worked fully:

$$\frac{2}{3}+\frac{3}{4}\div\frac{9}{8} = \frac{2}{3}+\left(\frac{3}{4}\times\frac{8}{9}\right) = \frac{2}{3}+\frac{24}{36} = \frac{2}{3}+\frac{2}{3} = \frac{4}{3} = 1\tfrac{1}{3}$$

Nigerian examples: (1) Data bundle: ₦450 data + ₦200 call card with 10% staff discount on total: $(450+200)\times0.9 = $ ₦585. Computing $450 + 200\times0.9 = 630$ overpays ₦45 — brackets matter. (2) Danfo fare split: half-tank ₦5,000 + quarter-tank ₦2,500 top-up: $\tfrac12+\tfrac14 = \tfrac{2+1}{4} = \tfrac34$ tank — common denominator before adding, never $\tfrac{2}{6}$.

Memory trick: "DIVIDE first, ADD later — Danfo leaves before Agbero collects." Mark the longest fraction bar with a highlighter: it is the LAST operation.

JAMB trap warning: JAMB loves $\frac{1}{2} \div \frac{1}{4} + \frac{1}{3}$ where adding first gives $\frac{1/2}{7/12} = \tfrac67$ (wrong); dividing first gives $2+\tfrac13 = \tfrac73$ (correct). Always scan for ÷/× before touching +/−.

## 4. Concept 2 — Recurring Decimals to Exact Fractions

Intuition: the infinite tail is a mirror — shift the decimal by exactly one chorus-length so the tails sit on top of each other, then subtract and the infinity vanishes.

Full derivation, one recurring digit:

$$x = 0.333\ldots \Rightarrow 10x = 3.333\ldots \Rightarrow 10x - x = 3 \Rightarrow 9x = 3 \Rightarrow x = \tfrac{3}{9} = \tfrac{1}{3}$$

Two recurring digits:

$$x = 0.5454\ldots \Rightarrow 100x = 54.5454\ldots \Rightarrow 99x = 54 \Rightarrow x = \tfrac{54}{99} = \tfrac{6}{11}$$

Mixed (non-recurring head + recurring tail), all steps: $x = 0.4131313\ldots$

$$10x = 4.131313\ldots \quad (\text{head moved past the point})$$

$$1000x = 413.131313\ldots \quad (\text{head + one chorus moved})$$

$$1000x - 10x = 409 \Rightarrow 990x = 409 \Rightarrow x = \tfrac{409}{990}$$

Check: $409 \div 990 = 0.413131\ldots$ ✓.

Nigerian examples: (1) ₦100 airtime among 3: $100/3 = 33.333\ldots = 33\tfrac13$ naira exact; typing 33.33 into a transfer underpays by 3 kobo per person. (2) Fuel pump: 7 litres at ₦617/litre split by 6 drivers: $4319/6 = 719.8333\ldots = 719\tfrac56$ naira each.

Memory trick: "Nines downstairs" — pure recurring with $k$ digits sits over $k$ nines: $0.\overline{27} = \tfrac{27}{99}$, $0.\overline{142857} = \tfrac{142857}{999999} = \tfrac17$. Mixed: nines for the chorus, zeros for the head: $0.2\dot{3} = \tfrac{23-2}{90} = \tfrac{21}{90} = \tfrac{7}{30}$.

JAMB trap warning: options often include $27/100$ (truncation), $0.27$ (rounded), and $3/11$ (simplified) next to $27/99$. Truncation is NEVER exact. And $27/99$ vs $3/11$: both exact, but JAMB marking schemes demand lowest terms — always divide by GCD (here 9).

## 5. Concept 3 — Rounding: d.p., s.f., Standard Form

Intuition: d.p. counts doors after the junction; s.f. counts soldiers starting from the first one standing (first non-zero anywhere).

$s.f.$ drill on $0.0040706$: digits are 0,0,0,4(1st),0(2nd),7(3rd),0(candidate),6… The 4th significant digit is 0 < 5, so round down: $0.00407$ to 3 s.f. The trailing 7 stays because it is significant. To 2 s.f.: look at 3rd digit 7 ≥ 5, round the 0 up: $0.0041$.

Standard form derivation: slide the point until one non-zero digit stands before it; count slides = exponent (negative if the number is smaller than 1):

$$52{,}000 = 5.2 \times 10^{4} \quad (\text{point slid 4 left})$$

$$0.00052 = 5.2 \times 10^{-4} \quad (\text{point slid 4 right})$$

Adding in standard form — same power first:

$$3.1\times10^{5} + 2\times10^{4} = 31\times10^{4} + 2\times10^{4} = 33\times10^{4} = 3.3\times10^{5}$$

Nigerian examples: (1) National grid load 4,500,000 kW $= 4.5\times10^{6}$ kW — engineers use standard form so no zero gets lost. (2) Census: Lagos 15,388,000 $\approx 1.54\times10^{7}$ to 3 s.f.

Memory trick: "Big number, big positive power; baby number, baby negative power." And "s.f. ignores leading zeros but MARRIES trailing zeros" ($4.07$ has 3 s.f.; $4.070$ has 4).

JAMB trap warning: "correct to 3 s.f." with options $0.004$ (1 s.f.), $0.00407$ (correct), $0.004070$ (4 s.f.). Also computing with a rounded intermediate then rounding again ("double rounding") flips the last digit — keep 4+ figures through working, round ONCE at the end.

## 6. Concept 4 — Error Bounds and Maximum/Minimum Values

Intuition: a measurement of 2.4 cm to 1 d.p. confesses "I could be up to half a tenth off either way."

Derivation: unit of the last place $u = 0.1$; half-unit $= 0.05$:

$$2.35 \le l < 2.45$$

Upper bound takes the round-up edge (excluded at the top because $2.45$ itself rounds to 2.5). For products/areas, max uses all upper bounds, min uses all lower:

$$\text{Length } 6.3 \Rightarrow [6.25,6.35), \quad \text{width } 4.1 \Rightarrow [4.05,4.15)$$

$$\text{Max area} = 6.35 \times 4.15 = 26.3525,\quad \text{Min area} = 6.25 \times 4.05 = 25.3125$$

Nigerian examples: (1) Bag of rice labelled 50.0 kg (1 d.p.): true weight in $[49.95, 50.05)$ kg — a trader claiming 50.1 kg from it is cheating. (2) Concrete slab $5.2 \times 3.1$ m (1 d.p.): order cement for the MAX area $5.25\times3.15 = 16.5375$ m², never the nominal $16.12$.

Memory trick: "Bounds hug the digit: minus-half below (included), plus-half above (excluded)." Write the interval EVERY time — examiners award a mark for it.

JAMB trap warning: bounds questions ask for "greatest possible value of $a-b$" — that is $a_{\max} - b_{\min}$ (subtract the SMALLEST), not max-minus-max. Read the operation before choosing bounds.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Simplify $\frac{2}{3}+\frac{3}{4}-\frac{1}{12}$. LCD 12 [M1]: $= \frac{8+9-1}{12} = \frac{16}{12}$ [M1] $= \frac{4}{3} = 1\tfrac13$ [A1]. Wrong path: $\frac{2+3-1}{3+4-12}$ — never add denominators. Shortcut: spot $3,4,12$ → 12 immediately, no prime-factoring needed.

**Example 2 (easy):** Express $0.\dot{7}$ as a fraction. $x = 0.777\ldots$ [M1]; $10x = 7.777\ldots$ [M1]; $9x = 7$, $x = \tfrac79$ [A1]. Wrong path: $\tfrac{7}{10}$ — truncation. Shortcut: one repeating digit → over 9.

**Example 3 (medium):** Simplify $\frac{3}{4}\div1\tfrac12+\tfrac25$. Mixed → improper $1\tfrac12 = \tfrac32$ [M1]. Division first: $\tfrac34\times\tfrac23 = \tfrac{6}{12} = \tfrac12$ [M1]. Then $\tfrac12+\tfrac25 = \tfrac{5+4}{10} = \tfrac{9}{10}$ [A1]. Wrong path: adding $\tfrac34+\tfrac25$ first — BODMAS violation giving $\tfrac{23}{20}\div\tfrac32 = \tfrac{23}{30}$. Shortcut: cancel before multiplying ($\tfrac34\times\tfrac23$: 3s cancel → $\tfrac12$).

**Example 4 (medium):** Write $52{,}000 \times 0.00052$ in standard form. $= 5.2\times10^{4} \times 5.2\times10^{-4}$ [M1]; $= 27.04 \times 10^{0}$ [M1]; $= 2.704 \times 10^{1}$ [A1]. Wrong path: $27.04$ left as-is (violates $1 \le A < 10$). Shortcut: exponents $4+(-4) = 0$ cancel — multiply mantissas only.

**Example 5 (hard / WAEC essay):** Simplify $\frac{1\tfrac12-\tfrac23}{1\tfrac14+\tfrac56}$, leave as a fraction. Top: improper $1\tfrac12 = \tfrac32$ [M1]; $\tfrac32-\tfrac23 = \tfrac{9-4}{6} = \tfrac56$ [M1]. Bottom: $1\tfrac14 = \tfrac54$; $\tfrac54+\tfrac56 = \tfrac{15+10}{12} = \tfrac{25}{12}$ [M1]. Main bar last: $\tfrac56 \div \tfrac{25}{12} = \tfrac56\times\tfrac{12}{25} = \tfrac{60}{150} = \tfrac25$ [M1][A1]. Wrong path: simplifying top and bottom with different LCDs mixed up, or dividing before finishing each bar. Shortcut: cancel 5 and 12/6 early: $\tfrac{5\times12}{6\times25} = \tfrac{60}{150} = \tfrac25$.

**Example 6 (hard / WAEC essay):** A rectangle measures $6.3$ cm by $4.1$ cm, each to 1 d.p. Find (a) the range of the length, (b) the maximum possible area. (a) $6.25 \le l < 6.35$ [M1][A1]. (b) Upper bounds $6.35, 4.15$ [M1]; max area $= 6.35\times4.15$: $6.35\times4 = 25.4$, $6.35\times0.15 = 0.9525$, total $26.3525$ cm² [M1][A1]. Wrong path: $6.3\times4.1 = 25.83$ (nominal, not max — zero marks for the max-accuracy mark). Shortcut: max always pairs upper×upper; min pairs lower×lower; never mix.

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 90, "y": 180, "label": "2/3 + 3/4 / 9/8"},
  {"type": "arrow", "x": 340, "y": 180, "label": "divide FIRST"},
  {"type": "box", "x": 520, "y": 180, "label": "3/4 x 8/9 = 2/3"},
  {"type": "arrow", "x": 730, "y": 180, "label": "THEN add"},
  {"type": "box", "x": 880, "y": 180, "label": "4/3 = 1 1/3"},
  {"type": "box", "x": 300, "y": 420, "label": "x=0.5454.. and 100x=54.54.. stacked"},
  {"type": "arrow", "x": 620, "y": 420, "label": "subtract tails cancel"},
  {"type": "box", "x": 800, "y": 420, "label": "99x=54 -> 6/11"}
]
```

*Caption — BODMAS pipeline (top row) and recurring-decimal subtraction alignment (bottom row). Top: the longest bar/division collapses before addition; re-write the expression after each stage. Bottom: $x$ and $100x$ stacked so infinite tails match exactly and cancel — the multiplier is $10^{\text{chorus length}}$.*

```diagram
[
  {"type": "axes", "x": 250, "y": 300, "label": "number line: 2.35 <= l < 2.45 around 2.4"},
  {"type": "box", "x": 600, "y": 200, "label": "s.f. counts from first non-zero: 0.00407"},
  {"type": "arrow", "x": 600, "y": 380, "label": "point slide 4 -> 5.2 x 10^-4"},
  {"type": "box", "x": 830, "y": 300, "label": "standard form: 1 <= A < 10"}
]
```

*Caption — Bounds interval, s.f. counting, and standard-form point slide. Students must reproduce the half-open interval with the correct inequality directions.*

```diagram
[
  {"type": "box", "x": 120, "y": 300, "label": "mixed -> improper"},
  {"type": "arrow", "x": 330, "y": 300, "label": "LCD each bar"},
  {"type": "box", "x": 520, "y": 300, "label": "top=5/6 bottom=25/12"},
  {"type": "arrow", "x": 720, "y": 300, "label": "longest bar LAST"},
  {"type": "box", "x": 880, "y": 300, "label": "5/6 x 12/25 = 2/5"}
]
```

*Caption — Complex-fraction battle plan: convert mixed numbers, collapse each short bar with its own LCD, and invert-multiply on the longest bar only at the end. What to label for full marks: LCD value, each bar's result, the inversion line, and the lowest-terms box.*

What to label for full marks: every diagram needs (i) the operation order arrows, (ii) the LCD or multiplier stated, (iii) the exact-fraction box — WAEC awards the method mark off the diagram even if arithmetic slips.

## 9. Solved Demo Exam Room

**WAEC essay (timed 6 minutes):** *"Simplify $\frac{5}{6}-\frac{1}{2}\div\frac{3}{4}$, expressing your answer as a decimal correct to 3 s.f."* Minute 0–1: mark ÷ first — $\tfrac12\times\tfrac43 = \tfrac46 = \tfrac23$ [M1]. Minute 1–3: $\tfrac56-\tfrac23 = \tfrac{5-4}{6} = \tfrac16$ [M1]. Minute 3–5: $1\div6 = 0.1666\ldots$ [M1]; keep the fraction, round once: $0.167$ [A1]. Minute 5–6: verify $0.167\times6 \approx 1.002$ ✓. Wrong path autopsy: subtracting first gives $\tfrac26\div\tfrac34 = \tfrac49 = 0.444$ — full method marks lost. Speed shortcut: $\tfrac12\div\tfrac34$ is "half of four-thirds" — cancel 2 into 4 → $\tfrac23$ in one glance.

**JAMB MCQ 1:** *"If $x = 0.\dot{2}\dot{7}$, $x$ equals — A) 27/100 B) 0.27 C) 3/11 D) 27/99."* Kill logic: A and B truncate — a recurring decimal NEVER equals a terminating one; eliminate both in 3 seconds. $100x-x = 27 \Rightarrow x = 27/99$; divide by 9 → $3/11$. Both C and D are exact values, but JAMB demands lowest terms → C. Distractor lesson: unsimplified exact forms are traps when a simplified twin exists.

**JAMB MCQ 2:** *"$0.0040706$ to 3 s.f. is — A) 0.004 B) 0.00407 C) 0.0041 D) 0.004070."* Kill logic: A counts 1 figure; D keeps 4; C rounds at the wrong digit (that is 2 s.f.). Count soldiers: 4(1) 0(2) 7(3), next 0 drops → B.

## 10. Practice Set — 18 Questions

JAMB MCQs (answer + full reasoning):

1. Simplify $\frac{1}{2}+\frac{1}{3}+\frac{1}{6}$. A) 1 B) 6/11 C) 2/6 D) 3/2 — **Answer A.** LCD 6: $(3+2+1)/6 = 6/6 = 1$. C adds denominators — illegal.
2. $\frac{3}{4}\div\frac{9}{8} =$ ? A) 27/32 B) 2/3 C) 3/2 D) 6/9 — **Answer B.** $\tfrac34\times\tfrac89 = \tfrac{24}{36} = \tfrac23$. A multiplies straight without flipping.
3. $0.\dot{3}$ as a fraction: A) 3/10 B) 1/3 C) 0.33 D) 3/9 unsimplified only — **Answer B.** $9x = 3 \Rightarrow x = \tfrac39 = \tfrac13$; exact + lowest terms.
4. $0.\dot{2}\dot{7} =$ ? A) 27/100 B) 3/11 C) 0.27 D) 27/1000 — **Answer B.** $99x = 27 \Rightarrow x = \tfrac{27}{99} = \tfrac{3}{11}$.
5. $0.0040706$ to 3 s.f.: A) 0.004 B) 0.00407 C) 0.0041 D) 0.004070 — **Answer B.** First non-zero 4; keep 4,0,7; next 0 rounds down.
6. $5.2\times10^{-4}$ as ordinary: A) 52000 B) 0.00052 C) 0.0052 D) 520 — **Answer B.** Negative exponent → small; slide point 4 right.
7. $\frac{7.2\times10^{6}}{1.8\times10^{-2}}$: A) $4\times10^{4}$ B) $4\times10^{8}$ C) $4\times10^{3}$ D) $9\times10^{8}$ — **Answer B.** $7.2/1.8 = 4$; $10^{6-(-2)} = 10^{8}$.
8. $3.1\times10^{5}+2\times10^{4}$: A) $5.1\times10^{5}$ B) $3.3\times10^{5}$ C) $3.12\times10^{5}$ D) $33\times10^{5}$ — **Answer B.** Equalise: $31\times10^{4}+2\times10^{4} = 33\times10^{4}$.
9. $x = 0.4\dot{1}\dot{3}$ equals: A) 413/1000 B) 409/990 C) 41/99 D) 0.413 — **Answer B.** $1000x-10x = 409$. A truncates.
10. Greatest possible value of $a-b$ if $a = 6.3$, $b = 4.1$ (1 d.p.): A) 2.2 B) 2.3 C) 2.1 D) 2.4 — **Answer B.** $a_{\max}-b_{\min} = 6.35-4.05 = 2.30$.

WAEC structured (with marking scheme):

11. Simplify $\frac{1\tfrac12-\tfrac23}{1\tfrac14+\tfrac56}$, leave as a fraction. [5] — M1 convert mixed→improper; M1 top LCD 6 → 5/6; M1 bottom LCD 12 → 25/12; M1 invert-multiply; A1 $\tfrac25$.
12. Express $0.2\dot{3}$ as a fraction; hence evaluate $0.2\dot{3}\times6$. [4] — M1 $10x,100x$ setup; M1 $90x = 21$; A1 $x = \tfrac{7}{30}$; A1 product $= \tfrac75 = 1\tfrac25$.
13. Length $6.3$ cm, width $4.1$ cm (1 d.p.). Find (a) bounds of the length (b) maximum area. [4] — M1 interval $[6.25,6.35)$; M1 upper bounds pair; M1 product setup; A1 $26.3525$ cm².
14. Simplify $\frac{2}{3}+\frac{3}{4}\div\frac{9}{8}$ and convert to a decimal correct to 2 s.f. [4] — M1 division first $= \tfrac23$; M1 sum $= \tfrac43$; M1 decimal $1.333\ldots$; A1 $1.3$.
15. Evaluate $\frac{5.4\times10^{5}\times2\times10^{-3}}{3\times10^{2}}$ in standard form. [4] — M1 mantissas $5.4\times2/3 = 3.6$; M1 exponents $5-3-2 = 0$; M1 combine; A1 $3.6\times10^{0} = 3.6$.

Fill in the blank:

16. $0.\overline{142857}\times7 =$ ____. — **Answer: 1** (since $0.\overline{142857} = \tfrac17$).
17. $0.2\dot{3}$ in lowest terms is ____. — **Answer: $\tfrac{7}{30}$**.
18. A number $2.40$ (2 d.p.) lies in the interval ____. — **Answer: $[2.395, 2.405)$**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | $\tfrac12+\tfrac14 = \tfrac{2}{6}$ | Common denominator first | $= \tfrac{2+1}{4} = \tfrac34$ |
| 2 | Add before dividing | ÷/× bind tighter than +/− | $\tfrac12\div\tfrac14+\tfrac13 = \tfrac73$, not $\tfrac67$ |
| 3 | Calculator $0.333$ is exact | Only fraction/dot form is exact | $0.\dot{3} = \tfrac13$ |
| 4 | s.f. counted from the point | Count from first non-zero digit | $0.00407$ is 3 s.f. |
| 5 | Round working at each step | Round once at the end | Keep 4+ figs, round last |
| 6 | Standard form allows $A = 27$ | Must have $1 \le A < 10$ | $27.04 = 2.704\times10^{1}$ |
| 7 | Max area = nominal product | Max = upper×upper bounds | $6.35\times4.15$, not $6.3\times4.1$ |
| 8 | $27/99$ and $3/11$ both acceptable | JAMB wants lowest terms | Divide by GCD 9 |
| 9 | Longest bar divided first | Longest bar is the LAST division | Collapse short bars first |

Revision checklist: [ ] BODMAS scan automatic in 5 s [ ] Mixed→improper reflex [ ] Recurring→fraction in < 60 s [ ] s.f. vs d.p. distinguished aloud [ ] Standard-form add/sub via equal powers [ ] Bounds written as intervals [ ] One final rounding only.

Formula sheet box: $\frac{a}{b}\div\frac{c}{d}=\frac{a}{b}\times\frac{d}{c}$ · $x=0.\overline{d_1\ldots d_k}\Rightarrow x=\frac{\text{block}}{10^{k}-1}$ · mixed: $\frac{\text{all digits}-\text{non-repeating}}{9\ldots90\ldots0}$ · standard: $A\times10^{n}, 1\le A<10$ · bounds: $r-u/2\le x<r+u/2$ · max product $= U_1U_2$, min $= L_1L_2$.

Next-topic bridge: → `mth-indices-log-surds.md` — the fraction laws you mastered (invert, cancel, common base) reappear as index laws: $a^{-1} = 1/a$ is just a reciprocal, and rationalising a surd denominator is LCD work in disguise.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $\frac{1}{2}+\frac{1}{3}$ = ? — **$5/6$ (LCD 6).**
2. $\frac{3}{4}\div\frac{9}{8}$ = ? — **$2/3$ (flip second).**
3. $1\tfrac12$ as improper? — **$3/2$.**
4. $0.\dot{5}$ = ? — **$5/9$.**
5. $0.\dot{1}\dot{2}$ = ? — **$12/99 = 4/33$.**
6. $0.2\dot{3}$ = ? — **$7/30$.**
7. $0.00407$ to 2 s.f.? — **$0.0041$.**
8. $52{,}000$ in standard form? — **$5.2\times10^{4}$.**
9. $0.00052$ in standard form? — **$5.2\times10^{-4}$.**
10. $3.1\times10^{5}+2\times10^{4}$? — **$3.3\times10^{5}$ (equalise first).**
11. Bounds of $2.4$ (1 d.p.)? — **$[2.35,2.45)$.**
12. Max of $6.3\times4.1$ (1 d.p.)? — **$6.35\times4.15 = 26.3525$.**
13. $0.\overline{142857}\times7$? — **$1$.**
14. Longest bar in a complex fraction is done FIRST or LAST? — **LAST.**
15. $7.2\times10^{6}\div1.8\times10^{-2}$? — **$4\times10^{8}$.**
16. $0.\dot{9}$ = ? — **$1$ ($9/9$).**
17. $409/990$ as decimal? — **$0.4\dot{1}\dot{3}$.**
18. $2\tfrac12\div5$? — **$1/2$.**
19. $0.167\times6\approx$? — **$\approx1$ (check).**
20. $27/99$ lowest terms? — **$3/11$.**
21. $1-\tfrac13\div\tfrac12$? — **$1/3$.**
22. $\frac{5}{6}-\frac{1}{2}\div\frac{3}{4}$? — **$1/6$.**
23. Greatest $a-b$ uses which bounds? — **$a_{\max}-b_{\min}$.**
24. $0.0040706$ to 3 s.f.? — **$0.00407$.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Nested complex fraction (bar within a bar) — collapse innermost first, longest last.
2. Mixed recurring $0.35\dot{6}\dot{1}$ — head 2 digits: $\times100$, chorus 2: $\times10000$, subtract.
3. Decimal ÷ recurring ($1.5\div0.\dot{3}$) — convert recurring to fraction first ($3/2\div1/3 = 9/2$).
4. Standard-form subtraction with different powers — equalise to the SMALLER power.
5. Bounds of a quotient $a/b$ — max $= a_{\max}/b_{\min}$.
6. "Correct to nearest thousand" on $48{,}500$ — $49{,}000$ (5 rounds up).
7. Vulgar fraction of $0.1\dot{6}$ — $1/6$ (memorise: $0.1\dot{6} = 1/6$, $0.8\dot{3} = 5/6$).
8. Double discount then VAT — chain three multipliers.
9. Recurring × whole ($0.2\dot{3}\times6 = 7/5$) — fraction first, never decimal.
10. Error in $x^2$ given bounds of $x$ — square the ENDPOINTS, take extremes.
11. "$0.33$ or $1/3$?" — only $1/3$ exact; $0.33$ is 2 d.p. approximation.
12. Mixed-number complex fraction with negatives — convert signs with the integer part.

## 14. Appendix C — Speed Sheet + Cross Links

- LCD by inspection: denominators $3,4,12 \to 12$; $6,8 \to 24$.
- Cancel before multiplying: $\tfrac34\times\tfrac89$: 3|9, 4|8 → $\tfrac13\times\tfrac23$? directly $24/36 \to 2/3$.
- Nines rule: $k$ recurring digits → denominator $10^{k}-1$.
- Mixed: (all digits − head) over (nines then zeros).
- Standard add/sub: same power or death.
- Verify recurring: divide back on calculator, match 4+ digits.
- Cross links: fractions → ratio sharing (percentages lesson); recurring → base-10 polynomial ($0.\overline{ab} = $ geometric series); bounds → percentage error ($\pm0.5/reading$).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Simplify $\frac{2\tfrac14-\tfrac56}{1\tfrac18+\tfrac38}\times0.\dot{6}$. Top: $\tfrac94-\tfrac56 = \tfrac{27-10}{12} = \tfrac{17}{12}$ [M1]. Bottom: $\tfrac98+\tfrac38 = \tfrac{12}{8} = \tfrac32$ [M1]. Divide: $\tfrac{17}{12}\times\tfrac23 = \tfrac{17}{18}$ [M1]. Times $\tfrac23$: $\tfrac{34}{54} = \tfrac{17}{27}$ [A1]. Lesson: convert mixed first, longest bar last, recurring to fraction.
2. $x = 0.35\dot{6}\dot{1}$ to fraction. $100x = 35.6161\ldots$, $10000x = 3561.6161\ldots$ [M1]. Subtract: $9900x = 3526$ [M1]. $x = \tfrac{3526}{9900} = \tfrac{1763}{4950}$ [A1]. Check by division [hygiene]. Lesson: head digits shift first, then full chorus.
3. Rectangle $8.4\times5.2$ cm (1 d.p.): greatest possible perimeter. Bounds $[8.35,8.45)$, $[5.15,5.25)$ [M1]. Max $P = 2(8.45+5.25) = 27.4$ cm [M1][A1]. Nominal $27.2$ is the trap [lesson].
4. $\frac{5.4\times10^5\times2\times10^{-3}}{3\times10^2}$ in standard form. Mantissas: $5.4\times2/3 = 3.6$ [M1]. Exponents: $5-3-2 = 0$ [M1]. $= 3.6\times10^0 = 3.6$ [A1]. Lesson: separate mantissa and exponent tracks.
5. Prove $0.\dot{9} = 1$ two ways. (a) $x = 0.999\ldots$, $10x = 9.999\ldots$, $9x = 9$ [M1][A1]. (b) $\tfrac13\times3 = 0.\dot{3}\times3 = 0.\dot{9} = 1$ [A1]. Lesson: infinity breaks finite intuition — trust the algebra.

## 16. Exam-Day One-Page Recall

- BODMAS scan 5 s: longest bar LAST. Mixed → improper FIRST.
- Recurring: pure over nines; mixed (all−head)/(nines+zeros).
- s.f. from first soldier; d.p. from the point; standard $1\le A<10$.
- Bounds $[r-u/2, r+u/2)$; max pairs upper×upper; quotient max $= U/L$.
- One rounding at the END; verify recurring by division; units on bounds.
