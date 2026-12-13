---
topic_id: mth-statistics-central-dispersion
title: Statistics - Data, Averages and Dispersion
jamb_objectives:
  - Present data (tables, bar/pie charts, histograms, ogives) and find mean/median/mode
  - Calculate range, variance, standard deviation and interpret
waec_objectives:
  - Draw and interpret statistical diagrams and cumulative frequency curves
  - Compute mean, median, mode and measures of dispersion for grouped data
exam_weight: high
---

# Statistics - Data, Averages and Dispersion

## 1. Canonical definition
**Statistics** collects, organises and interprets data. **Mean** $\bar{x} = \frac{\sum fx}{\sum f}$ (average); **median** is the middle value (or $L + \frac{N/2 - cf}{f} \times h$ for grouped); **mode** is most frequent (tallest bar / modal class). **Dispersion** measures spread: **range** $=$ max $-$ min; **variance** $\sigma^2 = \frac{\sum f(x-\bar{x})^2}{\sum f}$; **standard deviation** $\sigma = \sqrt{\text{variance}}$.

## 2. Key rules and formulas
- **Mean (grouped):** use class midpoints $x_m$: $\bar{x} = \sum fx_m / \sum f$. Assumed-mean shortcut: $\bar{x} = A + \frac{\sum fd}{\sum f}$.
- **Median position:** $(N+1)/2$th value (ungrouped odd); average of two middles (even). Ogive: value at cumulative frequency $N/2$.
- **Mode (grouped):** $L + \frac{\Delta_1}{\Delta_1+\Delta_2}\times h$ where $\Delta_1 = f_m-f_{prev}$, $\Delta_2 = f_m-f_{next}$.
- **Histogram vs bar chart:** histogram bars touch (continuous data), area $\propto$ frequency; bar chart gaps (categorical).
- **Pie chart:** angle $= \frac{\text{frequency}}{\text{total}} \times 360^\circ$.
- **Variance shortcut:** $\sigma^2 = \frac{\sum fx^2}{\sum f} - \bar{x}^2$. SD is square root — never leave as variance when SD asked.
- **Ogive quartiles:** Q1 at $N/4$, Q3 at $3N/4$; IQR $= Q3-Q1$.

## 3. Worked example (WAEC method)
**Q:** Scores: 2, 4, 4, 5, 7. Find (a) mean, (b) median, (c) SD.

**Solution:** (a) $\bar{x} = (2+4+4+5+7)/5 = 22/5 = 4.4$ [M1, A1]. (b) Ordered already; middle (3rd) $= 4$ [A1]. (c) Deviations: $-2.4, -0.4, -0.4, 0.6, 2.6$; squares $5.76, 0.16, 0.16, 0.36, 6.76$ sum $13.2$ [M1]. Variance $= 13.2/5 = 2.64$; SD $= \sqrt{2.64} \approx 1.62$ [A1]. WAEC: M1 table of $(x-\bar{x})^2$, A1 final root.

## 4. Three common JAMB distractor traps
1. **Mean of grouped data using boundaries:** must use midpoints, not upper limits. Distractor uses $10-20 \to 20$.
2. **Median position $(N/2)$ vs $(N+1)/2$:** for $N=5$, median is 3rd value; $N/2 = 2.5$ misleads to average of 2nd/3rd.
3. **Variance vs SD:** question asks SD, option gives variance $2.64$. Always take square root last.

## 5. Quick revision checklist
- [ ] Histogram (touching) vs bar chart (gaps).
- [ ] Ogive: cumulative frequency plotted at upper boundaries.
- [ ] SD $= \sqrt{\text{variance}}$.

## Quiz bank
### JAMB MCQ
1. Q: Mean of 3,5,7,9? A) 6 B) 5 C) 7 D) 24 | correct_index: 0 | Distractor: 24 is sum, not mean.
2. Q: Median of 1,3,3,6,8? A) 3 B) 4.2 C) 3.5 D) 6 | correct_index: 0 | Distractor: 4.2 is mean.
3. Q: Mode of 2,3,3,5,5,5,7? A) 5 B) 3 C) 7 D) 4 | correct_index: 0 | Distractor: 3 is secondary frequency.
4. Q: Range of 12,5,19,7? A) 14 B) 12 C) 10.75 D) 7 | correct_index: 0 | Distractor: max only or mean.
5. Q: Pie angle for 15 out of 60? A) 90° B) 60° C) 45° D) 25° | correct_index: 0 | Distractor: $15/60 \times 100$ percent confusion.
6. Q: Variance 16, SD? A) 4 B) 256 C) 8 D) 32 | correct_index: 0 | Distractor: squares instead of roots; halves.
### WAEC step checks
1. Q: Draw ogive for given grouped frequency table and estimate median. marking_steps: [Cumulative frequency column, Plot at upper boundaries with suitable scale, Read value at N/2] marks: 6
2. Q: Compute SD of 5,7,8,10,10. marking_steps: [Find mean = 8, Build squared-deviation table, Divide and root SD≈1.79] marks: 5
### Fill blank
- Q: Most frequent value is the ____. Answer: $mode$

```diagram
[
  {"type": "axes", "x": 400, "y": 300, "label": "histogram bars touching"},
  {"type": "box", "x": 750, "y": 400, "label": "ogive N/2 median"}
]
```
