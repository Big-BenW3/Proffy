---
topic_id: econ-03
title: Tools of Economic Analysis - Tables, Graphs and Statistics
formulas:
  - "Mean = Σx / n"
  - "Median = middle value of ordered data"
  - "Mode = most frequent value"
  - "Range = Max - Min"
  - "% change = (New - Old) / Old × 100"
objectives:
  - Present data in tables, charts and graphs
  - Calculate mean, median, mode and interpret price data
  - Read slopes and intercepts in JAMB graph questions
---

## Detailed Notes

### 1. Why tools matter
Economists use tables, graphs and statistics to summarise market data - e.g. CBN inflation rates, JAMB scores, garri prices in Mile 12 market. JAMB tests interpretation, WAEC tests drawing + calculation.

### 2. Tables and graphs
- **Table:** orderly rows/columns. Example: monthly garri price (per mudu): Jan ₦800, Feb ₦850, Mar ₦900.
- **Line graph:** shows trend over time (inflation rising). **Bar chart:** compares categories (output of yam vs cassava). **Pie chart:** shares (budget: 40% education, 30% health...). **Histogram:** frequency distribution. **Pictogram:** symbols.
- **Graph reading:** X = independent (quantity/time), Y = dependent (price). Slope = ΔY/ΔX. Upward slope = direct relation (supply); downward = inverse (demand). Intercept = value when X=0.

### 3. Measures of central tendency with worked example
Prices of rice (per kg) in 5 Lagos markets: ₦1200, ₦1000, ₦1500, ₦1000, ₦1300.
- **Mean:** (1200+1000+1500+1000+1300)/5 = 6000/5 = **₦1200**. Sensitive to extreme values.
- **Median:** order: 1000,1000,1200,1300,1500 → middle = **₦1200**.
- **Mode:** most frequent = **₦1000**.
- **Range:** 1500-1000 = **₦500**.
- **% change:** price 1000→1200 = (200/1000)×100 = **20%**.

Steps JAMB expects: sum correctly, divide by n, order before median. Trap: forgetting to order for median; confusing mode (frequency) with mean. For grouped data (e.g. 0-10, 10-20 with frequencies), mean = Σfx/Σf; median lies in class where cumulative frequency reaches half. Always build a cumulative column to locate it. Moving averages smoothen volatile tomato prices across weeks - add three weeks and divide by three to see trend beneath noise.

### 4. JAMB graph traps
- Bar chart vs histogram: histogram bars touch (continuous class intervals like 0-10, 10-20); bar chart gaps.
- Pie chart angle: (component/total)×360°. Example: if food = ₦400k of ₦1m budget, angle = 0.4×360 = 144°.
- Slope question: steeper demand = more inelastic. Flat = elastic.

### 5. WAEC expectations
WAEC: "Present the data in a bar chart" (5 marks) - needs title (1), labelled axes with ₦ (1), correct scale (1), correct heights (1), neat bars (1). "Calculate mean and median" - show formula, substitution, answer with ₦. Always include units (₦, kg).

 Extra JAMB drill: if rice ₦1000 for 50kg and ₦1500 for 30kg, mean of quantities is 40kg and range 20kg. Always state units and show division; WAEC deducts for missing ₦ or kg even if number is right.

 Remember median needs ordering first, and histogram suits age groups 0-10, 10-20 while bar chart suits separate markets like Mile 12 versus Oyingbo.

## Diagram
```diagram
{
  "title": "Bar chart - Garri price per mudu",
  "canvas": {"width": 1000, "height": 600},
  "primitives": [
    {"type": "axes", "origin": [150, 500], "x_length": 700, "y_length": 380, "x_label": "Month (Jan-Jun)", "y_label": "Price ₦"},
    {"type": "table_grid", "x": 150, "y": 60, "rows": 2, "cols": 4, "headers": ["Jan 800", "Feb 850", "Mar 900", "Apr 950"], "data": [], "title": "Source table"},
    {"type": "box", "x": 200, "y": 350, "width": 80, "height": 150, "label": "Jan"},
    {"type": "box", "x": 320, "y": 320, "width": 80, "height": 180, "label": "Feb"},
    {"type": "box", "x": 440, "y": 290, "width": 80, "height": 210, "label": "Mar"}
  ]
}
```

## Quiz

### JAMB MCQ
1. **Q:** Data 1000,1000,1200,1300,1500; median is: **A.** 1000 **B.** 1200 **C.** 1300 **D.** 1200 mean only. **Answer: B.**
2. **Q: [Calc]** Mean of above is: **A.** ₦1000 **B.** ₦1200 **C.** ₦1300 **D.** ₦1500. **Answer: B.** *6000/5.*
3. **Q:** Mode of data is: **A.** 1200 **B.** 1500 **C.** 1000 **D.** none. **Answer: C.**
4. **Q: [Graph]** Bars touching each other indicate: **A.** bar chart **B.** histogram **C.** pie **D.** line. **Answer: B.**
5. **Q: [Calc]** Budget ₦1m, education ₦250k; pie angle: **A.** 90° **B.** 120° **C.** 144° **D.** 60°. **Answer: A.** *0.25×360.*
6. **Q:** Upward sloping curve shows: **A.** inverse relation **B.** direct relation **C.** no relation **D.** vertical. **Answer: B.**

### WAEC Step Check
1. **Calculate mean, median, mode of 800,850,900,850,950 (5 marks).** Steps: formula mean (1) → sum 4350/5=870 (1) → order for median 850 (1) → mode 850 (1) → units ₦ (1).
2. **Draw a bar chart of Jan-Apr garri prices (5 marks).** Steps: title (1) → axes labelled Month/₦ (1) → scale (1) → correct heights (1) → neatness (1).

### Fill in the Blank
- The ___ is the middle value after ordering data, while ___ is (New−Old)/Old ×100. **Answer: median / percentage change.**
