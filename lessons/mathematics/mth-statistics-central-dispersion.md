---
topic_id: mth-statistics-central-dispersion
title: Statistics - Data, Averages and Dispersion
level: SS2 › Statistics
prerequisites: [fractions-decimals, basic-graphs]
learning_outcomes:
  - Present data (frequency tables, bar, pie, histogram, ogive) and read them
  - Compute mean (raw/grouped), median, mode correctly
  - Compute range, mean deviation, variance and standard deviation; interpret spread
---

# Statistics - Data, Averages and Dispersion

## 1. Hook — Why It Matters (WAEC 8–12 Marks + JAMB 3–4 Yearly)

Statistics is WAEC's longest question (compulsory data-analysis, 8–12 marks: table + mean + median/mode + graph) and JAMB asks 3–4 yearly. Examiner complaints: "grouped mean used class limits instead of midpoints," "median of even-count data averaged the wrong pair," "histogram bars were separated like a bar chart," and "variance square root was omitted for standard deviation." Each is drilled with full tables below.

Nigerian uses: (a) JAMB cut-offs — mean/median of scores set admission lines. (b) Market — modal price (most common), average profit. (c) Football — mean goals, spread of results. (d) Weather/farming — rainfall mean vs variability decides planting. (e) Betting — odds compiled from frequency (relative frequency → probability).

Target: mean/median/mode of any table in 3 min, variance/SD from scratch in 4 min, histogram vs bar chart never confused, ogive median read in 30 s.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Frequency $f$ | Tally strokes — how many times it appeared | Count of a value/class; $\sum f = N$ | Score 5 appears 4 times: $f = 4$ |
| 2 | Mean $\bar{x}$ | Share everything equally | $\bar{x} = \frac{\sum fx}{\sum f}$ (grouped: $x =$ midpoint) | $2,4,6 \to 4$ |
| 3 | Median | Middle child in a height line-up | Middle value (ordered); $\frac{N+1}{2}$th; grouped via ogive or formula | $1,3,8,9$: $(3+8)/2 = 5.5$ |
| 4 | Mode | The most popular snack | Most frequent value/class (modal class) | Peak of histogram |
| 5 | Range | Tallest minus shortest | Max − min (crude spread) | $1$–$9 \to 8$ |
| 6 | Mean deviation | Average distance from home (no sign) | $\frac{\sum f\|x-\bar{x}\|}{\sum f}$ | Absolute values |
| 7 | Variance $\sigma^2$ | Average SQUARED distance (punishes outliers) | $\frac{\sum f(x-\bar{x})^2}{\sum f} = \frac{\sum fx^2}{\sum f}-\bar{x}^2$ | Units squared |
| 8 | Standard deviation $\sigma$ | Back to normal units (undo the square) | $\sigma = \sqrt{\text{variance}}$; same units as data | Report with mean |
| 9 | Histogram | Touching blocks — area shows crowd | Continuous data, bars JOINED, area ∝ frequency (equal widths: height $= f$) | Age groups touching |
| 10 | Bar chart | Separate stalls — gaps allowed | Discrete categories, gaps, height $= f$ | Favourite subjects |
| 11 | Pie chart | Cake slices by share | Angle $= \frac{f}{N}\times360°$ | $25\% \to 90°$ |
| 12 | Ogive (cumulative curve) | Climbing stairs — "how many so far?" | Plot upper boundaries vs cumulative $f$; median at $N/2$ | Read across then down |

Memory anchor: "Mean = Money shared; Median = Middle (order first!); Mode = Most." "Histogram HUGS (joined, continuous); Bar chart BREATHES (gaps, categories)." "Variance is SQUARED — root it for SD."

## 3. Concept 1 — Tables, Charts, Graphs (Present It Right)

Intuition: the table is the warehouse; each graph is a shop window for a different question — comparison (bar), share (pie), shape (histogram), position (ogive).

Frequency table build: raw scores $3,5,5,7,3,5$: tally: $3\to2$, $5\to3$, $7\to1$; $N = 6$. Check $\sum f = 6$ = data count — always.

Pie: favourite subjects 40 pupils: Maths 16 → $\frac{16}{40}\times360 = 144°$; English 12 → $108°$; others 12 → $108°$. Sum $360°$ ✓ — always verify.

Histogram (equal widths): classes $10$–$19$, $20$–$29$… boundaries $9.5$–$19.5$ (subtract/add $0.5$!): bars joined on boundaries, height $= f$. Unequal widths (WAEC extension): height $=$ frequency DENSITY $f/\text{width}$ (area ∝ $f$).

Ogive: cumulative $f$ vs UPPER class boundaries; median $=$ value at $N/2$ (across from $y$, down to $x$); quartiles at $N/4$, $3N/4$; IQR $= Q_3-Q_1$.

Nigerian examples: (1) Election wards: bar chart of votes per party (gaps — discrete parties). (2) Age distribution of civil servants: histogram (joined — continuous ages). (3) Budget: pie — recurrent vs capital slices.

Memory trick: "BOUNDARIES get the HALF ($9.5$–$19.5$). Ogive climbs on UPPER boundaries. Pie sums to 360 — verify or die."

JAMB trap warning: histogram with GAPS drawn (bar-chart style) — WAEC deducts the graph mark. And class MARK vs LIMITS for midpoints: $10$–$19$ midpoint is $14.5$, not $14$ or $15$ — compute $(10+19)/2$. JAMB lists all three.

## 4. Concept 2 — Mean, Median, Mode (Raw, Discrete, Grouped)

Intuition: mean shares, median middles (ORDER FIRST), mode wins the popularity vote.

Raw: $4,7,2,9,3$: mean $= 25/5 = 5$. Median: order $2,3,4,7,9$: middle $4$. Even: $1,3,8,9$: middle pair $(3+8)/2 = 5.5$.

Discrete table: $x$: $2( f 3)$, $4(f 5)$, $6(f 2)$: $\sum f = 10$; $\sum fx = 6+20+12 = 38$; mean $= 3.8$. Median: positions 5,6th values: cumulative $3,8$: both in $x = 4$ → median $4$. Mode $= 4$ (highest $f$).

Grouped (WAEC core): classes with midpoints $x_m$:

| Class | $f$ | $x_m$ | $fx_m$ |
|---|---|---|---|
| $10$–$19$ | $3$ | $14.5$ | $43.5$ |
| $20$–$29$ | $5$ | $24.5$ | $122.5$ |
| $30$–$39$ | $2$ | $34.5$ | $69.0$ |
| Total | $10$ | | $235.0$ |

Mean $= 23.5$. Median via ogive at $N/2 = 5$th: or formula $L+\frac{N/2-cf}{f}w$. Modal class $= 20$–$29$.

Assumed-mean shortcut (big data): $A = 24.5$: $d = x_m-A$: $\bar{x} = A+\frac{\sum fd}{\sum f}$ — less arithmetic, fewer slips.

Nigerian examples: (1) Trader's 10-day sales mean decides restocking. (2) JAMB: median score splits candidates into halves for quota analysis.

Memory trick: "MIDPOINTS for grouped means — limits are the TRAP. MEDIAN needs ORDER (or cumulative). MODE = tallest bar / biggest $f$."

JAMB trap warning: mean of $2,4,6$ is $4$, but "mean of first $n$ natural numbers" $= (n+1)/2$ — JAMB generalises; don't average first+last blindly for non-uniform sets. And median position $(N+1)/2$ vs $N/2$: for ogive use $N/2$; for raw odd-$N$ use $(N+1)/2$th value — mixing gives off-by-half.

## 5. Concept 3 — Dispersion: Range, Mean Deviation, Variance, SD

Intuition: averages say WHERE the crowd stands; dispersion says HOW SCATTERED — a class averaging 50 with SD 2 (uniform) vs SD 20 (mixed) needs different teaching.

Range: max−min (quick, outlier-sensitive). IQR (ogive): middle-50% spread (robust).

Mean deviation: $\frac{\sum f|x-\bar{x}|}{N}$ — average absolute miss. Data $2,4,6$ ($\bar{x} = 4$): $|{-2}|+0+|2| = 4$: $MD = 4/3 \approx 1.33$.

Variance two routes (same answer — use whichever numbers are cleaner): definition $\frac{\sum(x-\bar{x})^2}{N}$; computation $\frac{\sum x^2}{N}-\bar{x}^2$. $2,4,6$: $\sum x^2 = 4+16+36 = 56$: $56/3-16 = 18.67-16 = 2.67$. SD $= \sqrt{2.67} \approx 1.63$.

Full grouped drill: use $fx$ and $fx^2$ columns; $\sigma^2 = \frac{\sum fx^2}{N}-\bar{x}^2$; NEVER forget the root for SD. Units: variance $=$ units², SD $=$ units (WAEC mark for units!).

Interpretation: smaller SD = more consistent (favours the reliable supplier/bowler). Comparing two classes with same mean: lower SD wins "more consistent."

Nigerian examples: (1) Two rice suppliers: both mean 50 kg/bag; SD $0.5$ vs $3$ kg — pick the consistent one. (2) Rain: mean $120$ mm useless without spread — SD $60$ means drought-or-flood years.

Memory trick: "VARIANCE = mean of SQUARES minus SQUARE of mean ($\overline{x^2}-\bar{x}^2$). SD = ROOT it. REPORT: mean ± SD with UNITS."

JAMB trap warning: variance/SD confusion — JAMB asks SD giving variance options ($2.67$ vs $1.63$) and vice versa. Read the LAST WORD. And population ($/N$) vs sample ($/(N-1)$): WAEC/JAMB use $/N$ (population) unless stated — don't import $N-1$.

## 6. Concept 4 — Reading, Comparing, Exam Hybrids

Intuition: every statistics question ends with a SENTENCE — "the mean is… the modal class is… supplier A is more consistent because…"

Comparison protocol: (1) means (level); (2) SDs (spread); (3) verdict with numbers quoted. "Class A $\bar{x} = 62$, $\sigma = 4$; Class B $\bar{x} = 62$, $\sigma = 11$: same average, A more consistent (smaller spread)."

Hybrid with probability: relative frequency $\to$ probability: $P(\text{score }> 70) \approx 12/40 = 0.3$. Expected value: $\sum xP(x)$ = mean of distribution.

Misleading-graph radar: truncated $y$-axis exaggerates differences; 3D/pictogram area distortions; "average" quoted without saying which (mean vs median differ in skewed salary data — median fairer when MD/ministers' pay skews).

WAEC long-question rhythm (12 marks): (i) complete table with $fx$, $cf$ (3); (ii) mean (2); (iii) median via ogive + graph (4); (iv) mode/modal + interpretation (2); (v) SD (bonus/alt). Budget time: 12–14 minutes.

Nigerian examples: (1) Salary "average ₦500k" is mean skewed by directors; median ₦120k tells the worker's truth. (2) Hospital wait times: median fairer than mean (one 8-hour outlier).

Memory trick: "END with ENGLISH: state the number, the unit, and what it MEANS. Skewed data? MEDIAN tells the truth."

JAMB trap warning: "average" unspecified in skewed contexts — JAMB tests median-vs-mean judgement ("which best represents typical income?" → median). And cumulative frequency "less than" vs "more than": ogive direction decides; mixing reads the complement.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Mean/median/mode of $4,7,2,9,3$. Sum $25$, mean $5$ [M1][A1]; ordered $2,3,4,7,9$: median $4$ [A1]; no mode (all once) [A1-note]. Wrong path: median of unordered ($7$ middle of raw).

**Example 2 (easy):** Pie slice for 16 of 40 pupils. $\frac{16}{40}\times360$ [M1]; $= 144°$ [A1]. Check total $360°$ [A1-hygiene]. Wrong path: $16/100\times360$ (percent base error).

**Example 3 (medium):** Discrete table mean + median: $2(f3),4(f5),6(f2)$. $\sum f = 10$, $\sum fx = 38$ [M1]; mean $3.8$ [A1]; median positions 5,6 → $4$ [M1][A1]. Wrong path: $(2+4+6)/3 = 4$ (ignores weights — coincidentally near-miss here, fatal generally).

**Example 4 (medium):** Variance/SD of $2,4,6$. Mean $4$ [M1]; $\sum x^2 = 56$ [M1]; var $= 56/3-16 = 2.67$ [A1]; SD $= 1.63$ [A1]. Wrong path: SD $= 2.67$ (forgot root).

**Example 5 (hard / WAEC essay):** Grouped table above ($10$–$39$): mean $23.5$ via midpoints [M1][M1][A1]; modal class $20$–$29$ [A1]; median by ogive $\approx 23$–$24$ [M1][A1]. Wrong path: limits as $x$ ($10,20,30$ → mean $22$ — full accuracy lost).

**Example 6 (hard / WAEC essay):** Two suppliers means equal $50$, SDs $0.5$ vs $3$: verdict + ogive IQR sketch. State both $\bar{x},\sigma$ [M1][M1]; verdict: first more consistent (smaller $\sigma$) [A1]; IQR $= Q_3-Q_1$ read at $N/4,3N/4$ [M1][A1]. Wrong path: "higher SD better" (spread ≠ quality).

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 200, "label": "classes -> boundaries +-0.5"},
  {"type": "arrow", "x": 360, "y": 200, "label": "bars JOINED height=f"},
  {"type": "box", "x": 610, "y": 200, "label": "histogram + modal peak"},
  {"type": "arrow", "x": 790, "y": 200, "label": "vs bar chart GAPS"},
  {"type": "box", "x": 920, "y": 200, "label": "discrete only"},
  {"type": "box", "x": 200, "y": 430, "label": "cf vs upper boundaries"},
  {"type": "arrow", "x": 520, "y": 430, "label": "N/2 across then down"},
  {"type": "box", "x": 790, "y": 430, "label": "median Q1 Q3 IQR"}
]
```

*Caption — Histogram vs bar chart (top) and ogive reading (bottom). Boundaries joined for continuous; gaps for categories; ogive read horizontally from $N/2$ then down.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "x fx fx2 columns"},
  {"type": "arrow", "x": 330, "y": 300, "label": "mean = sum fx / N"},
  {"type": "box", "x": 560, "y": 300, "label": "var = mean sq - sq mean"},
  {"type": "arrow", "x": 760, "y": 300, "label": "ROOT + units"},
  {"type": "box", "x": 910, "y": 300, "label": "SD report"}
]
```

*Caption — Dispersion computation pipeline: three columns, two means, one root. The root-and-units box is a standalone mark.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "same mean 62,62"},
  {"type": "arrow", "x": 360, "y": 300, "label": "compare SD 4 vs 11"},
  {"type": "box", "x": 600, "y": 300, "label": "smaller = consistent"},
  {"type": "arrow", "x": 800, "y": 300, "label": "verdict sentence"},
  {"type": "box", "x": 930, "y": 300, "label": "A wins"}
]
```

*Caption — Comparison verdict template: quote both numbers, name the winner, give the reason. What to label for full marks: $\bar{x}$ and $\sigma$ with units, and one English verdict sentence — markers award the interpretation mark off it.*

What to label for full marks: boundaries, joined vs gapped bars, $N/2$ line on ogive, $fx$/$fx^2$ columns, root line, units, verdict sentence.

## 9. Solved Demo Exam Room

**WAEC essay (timed 13 minutes):** *"The table shows marks of 30 pupils in classes $10$–$19$ ($f 4$), $20$–$29$ ($f 9$), $30$–$39$ ($f 10$), $40$–$49$ ($f 7$). (a) mean (b) draw ogive, find median (c) modal class."* Minute 0–3: midpoints $14.5,24.5,34.5,44.5$; $fx = 58,220.5,345,311.5$; sum $935$; mean $= 31.17$ [M1][M1][A1]. Minute 3–6: boundaries $9.5,19.5,\ldots$; $cf = 4,13,23,30$ [M1][M1]. Minute 6–10: ogive smooth curve [A1]; $N/2 = 15$: across-down $\approx 31$ [A1]. Minute 10–12: modal $30$–$39$ [A1]; verdict sentence [A1]. Minute 12–13: checks ($\sum f = 30$; median near mean ✓ symmetric-ish). Wrong-path autopsy: limits as $x$ (mean $\approx 29$ — accuracy lost); bars separated; median $= 15$th VALUE $= 15$ (confuses position with value). Speed shortcut: assumed mean $A = 24.5$ halves arithmetic.

**JAMB MCQ 1:** *"Median of $1,3,8,9$: A) $5.5$ B) $3$ C) $8$ D) $4.5$."* Kill logic: B/C pick one middle (odd-method on even data); D averages wrong pair ($1,8$?). Live: ordered middle pair $(3+8)/2$ → A.

**JAMB MCQ 2:** *"Variance $2.67$: SD? A) $1.63$ B) $2.67$ C) $7.11$ D) $5.34$."* Kill logic: B repeats variance; C squares it; D doubles. Live: root → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. Mean $4,7,2,9,3$: A) 5 B) 4 C) 6 D) 25 — **Answer A.** $25/5$. D forgets division.
2. Median $1,3,8,9$: A) 5.5 B) 3 C) 8 D) 4.5 — **Answer A.** Middle pair average.
3. Mode of $2,3,3,5,7$: A) 3 B) 2 C) 7 D) none — **Answer A.** Highest $f$.
4. Pie 16/40: A) 144° B) 57.6° C) 160° D) 16° — **Answer A.** $\times360$. B uses $\times360/100$? $16\%$ confusion.
5. Histogram bars are: A) joined B) separated C) vertical only D) 3D — **Answer A.** Continuous.
6. Variance $2.67 \Rightarrow$ SD: A) 1.63 B) 2.67 C) 7.11 D) 5.34 — **Answer A.** Root.
7. Midpoint $10$–$19$: A) 14.5 B) 14 C) 15 D) 10 — **Answer A.** $(10+19)/2$.
8. Range $1$–$9$: A) 8 B) 9 C) 10 D) 5 — **Answer A.** $9-1$.
9. Ogive median at: A) $N/2$ B) $N$ C) $N/4$ D) mean — **Answer A.** Across-then-down.
10. Consistent supplier (same mean): A) smaller SD B) larger SD C) larger range D) higher max — **Answer A.** Tight spread wins.

WAEC structured:

11. Discrete table $2(f3),4(f5),6(f2)$: mean + median + mode. [5] — M1 sums; A1 mean $3.8$; M1 cumulative; A1 median $4$; A1 mode $4$.
12. Grouped mini-table mean (3 classes) with midpoints. [5] — M1 midpoints; M1 $fx$; A1 sum; A1 mean; A1 units/check.
13. Variance + SD of $2,4,6$. [4] — M1 mean; M1 $\sum x^2$; A1 var $2.67$; A1 SD $1.63$ + units.
14. Ogive from $cf$; median + IQR. [6] — M1 boundaries; M1 $cf$; A1 curve; M1 $N/2$ line; A1 median; A1 IQR.
15. Compare suppliers ($\bar{x} = 50$ both; $\sigma = 0.5, 3$). [3] — M1 quote numbers; M1 smaller-spread logic; A1 verdict sentence.

Fill in the blank:

16. $\bar{x} = \sum fx / $____. — **Answer: $\sum f$ ($N$)**.
17. Variance $= \overline{x^2} - $____. — **Answer: $\bar{x}^2$ (square of mean)**.
18. Histogram bars ____; bar-chart bars ____. — **Answer: joined (touching); separated (gaps)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Limits as midpoints | $(low+high)/2$ | $14.5$ not $10$ |
| 2 | Median of raw unordered | Order first | $4$ not $7$ |
| 3 | Histogram gaps | Joined bars | Continuous |
| 4 | SD $=$ variance | Root it | $1.63$ not $2.67$ |
| 5 | $N-1$ denominator | $/N$ (WAEC/JAMB) | Population |
| 6 | Position $=$ value (median $15$) | Value AT position | Read data at rank |
| 7 | Bigger spread better | Smaller $=$ consistent | Pick SD $0.5$ |
| 8 | Mean for skewed pay | Median fairer | Directors skew |
| 9 | Ogive on lower boundaries | UPPER boundaries | Climbing "so far" |

Revision checklist: [ ] $\sum f$ checked [ ] Midpoints used [ ] Data ordered for median [ ] Boundaries $\pm0.5$ [ ] Histogram joined [ ] $fx$, $fx^2$ columns [ ] Root for SD [ ] Units stated [ ] Verdict sentence written.

Formula sheet box: $\bar{x} = \frac{\sum fx}{N}$ · median position $\frac{N+1}{2}$ (raw) / $N/2$ (ogive) · pie $\frac{f}{N}360°$ · MD $\frac{\sum f|x-\bar{x}|}{N}$ · var $\frac{\sum fx^2}{N}-\bar{x}^2$ · SD $\sqrt{\text{var}}$ · IQR $Q_3-Q_1$.

Next-topic bridge: → `mth-permutation-combination-probability.md` — relative frequency IS experimental probability; mean becomes expected value $\sum xP(x)$, and ogive quartiles train the "at least" language of probability.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. Mean $4,7,2,9,3$? — **$5$.**
2. Median $1,3,8,9$? — **$5.5$.**
3. Mode $2,3,3,5,7$? — **$3$.**
4. Pie 16/40? — **$144°$.**
5. Histogram bars? — **Joined.**
6. Midpoint $10$–$19$? — **$14.5$.**
7. Boundaries $10$–$19$? — **$9.5$–$19.5$.**
8. Range $1$–$9$? — **$8$.**
9. Variance $2.67$ → SD? — **$1.63$.**
10. $\bar{x} = \sum fx/$? — **$\sum f$.**
11. Ogive median at? — **$N/2$.**
12. IQR? — **$Q_3-Q_1$.**
13. Variance formula (computational)? — **$\overline{x^2}-\bar{x}^2$.**
14. MD of $2,4,6$? — **$4/3 \approx 1.33$.**
15. Variance of $2,4,6$? — **$8/3 \approx 2.67$.**
16. Modal class vs mode? — **Class with top $f$ vs top value.**
17. Assumed mean $A = 24.5$ use? — **$\bar{x} = A+\sum fd/N$.**
18. Skewed pay: mean or median? — **Median.**
19. $N$ even median position? — **Average values at $N/2$, $N/2+1$ (ordered).**
20. Ogive axes? — **Upper boundaries (x) vs cumulative $f$ (y).**
21. Pie total check? — **$360°$.**
22. $\sum f$ check? — **Equals data count $N$.**
23. Consistent supplier? — **Smaller SD.**
24. Sample vs population denominator (WAEC)? — **$/N$ (population).**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Combined mean (two classes: $\frac{N_1\bar{x}_1+N_2\bar{x}_2}{N_1+N_2}$).
2. Corrected mean (wrong entry $46$ vs $64$: adjust $\sum x$ by $+18$).
3. Missing frequency ("find $f$ given mean $= 3.8$").
4. Missing value ("find $x$ given mean").
5. Mode by histogram peak + interpolation formula (extension).
6. Median formula grouped ($L+\frac{N/2-cf}{f}w$).
7. Quartile deviation ($\frac{Q_3-Q_1}{2}$).
8. Coefficient of variation ($\sigma/\bar{x}$) for comparing different scales.
9. Z-score reading ($z = (x-\bar{x})/\sigma$) as extension.
10. "More than" ogive (descending cumulative — read complement).
11. Grouped variance via $fx^2$ column (full drill).
12. Misleading scale spotting (truncated axis exaggerates gaps).

## 14. Appendix C — Speed Sheet + Cross Links

- Midpoints, never limits; order before median; boundaries $\pm0.5$.
- Three columns ($x,fx,fx^2$); root for SD; units always.
- Ogive: $N/2 \to$ across $\to$ down; quartiles $N/4,3N/4$.
- Compare: level (mean) then spread (SD) then verdict sentence.
- Verify $\sum f = N$; pie $= 360°$; median near mean if symmetric.
- Cross links: mean → expected value (probability); relative frequency → experimental probability; cumulative language → at-least-one probability; SD → consistency decisions (business).

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Combined mean: class A ($N = 20$, $\bar{x} = 62$), class B ($N = 30$, $\bar{x} = 72$). $\sum_A = 1240$, $\sum_B = 2160$ [M1][M1]. Combined $= 3400/50 = 68$ [A1]. Between the two, nearer B (bigger $N$) ✓ [A1]. Lesson: weight by $N$.
2. Corrected mean: mean of 40 scores $= 55$, but $46$ was read as $64$. $\sum = 2200$ [M1]. Fix: $2200-64+46 = 2182$ [M1]. True mean $= 54.55$ [A1][A1]. Lesson: adjust $\sum x$ by the difference ($-18$).
3. Missing frequency: values $2(f3),4(fx),6(f2)$, mean $3.8$. $\sum f = 5+f$? Let $f$ at 4: total $5+f$ values: $(6+4f+12)/(5+f) = 3.8$ [M1][M1]. $18+4f = 19+3.8f \Rightarrow 0.2f = 1 \Rightarrow f = 5$ [A1][A1]. Lesson: one equation, solve.
4. Grouped median formula: classes $10$–$19(f4),20$–$29(f9),30$–$39(f10)$ ($N = 23$). Median rank $11.5$ → class $20$–$29$ (boundary $19.5$) [M1][M1]. $L+\frac{11.5-4}{9}(10) = 19.5+8.33 = 27.83$ [A1][A1]. Lesson: boundaries + cumulative first.
5. Misleading graph: "$y$-axis from 50" bar chart doubles visual gaps. Real gap $54$ vs $52 = 2$ ($3.8\%$); visual ratio looks $4:2 = 2\times$ [M1][M1][A1][A1]. Lesson: demand zero-based axes or read numbers, not bars.

## 16. Exam-Day One-Page Recall

- $\sum f = N$ check; midpoints; order; boundaries $\pm0.5$.
- Three columns; mean, var $= \overline{x^2}-\bar{x}^2$; root + units.
- Ogive uppers; $N/2$ across-down; $Q_1,Q_3$; IQR; verdict sentence.
- Combined means weight by $N$; corrections adjust $\sum x$.
- Skewed → median; graphs labelled; white-space checks (pie $360°$).
