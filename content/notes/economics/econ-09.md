---
topic_id: econ-09
title: Costs, Revenue and Profit Maximisation
formulas:
  - "TC = FC + VC; AC = TC/Q; AFC = FC/Q; AVC = VC/Q; MC = ΔTC/ΔQ"
  - "TR = P×Q; AR = TR/Q = P; MR = ΔTR/ΔQ"
  - "Profit max: MR = MC"
objectives:
  - Compute TC, AC, MC, TR, MR from tables
  - Draw and relate cost and revenue curves
  - Apply MR=MC to profit maximisation
---

## Detailed Notes

### 1. Cost concepts (pure water factory, per day)
Fixed (rent ₦10,000, machines) unchanged; Variable (sachet rolls, wages) rises with output.

| Q (packs) | FC ₦ | VC ₦ | TC ₦ | AC ₦ | MC ₦ |
|---|---|---|---|---|---|
| 0 | 10000 | 0 | 10000 | - | - |
| 1 | 10000 | 5000 | 15000 | 15000 | 5000 |
| 2 | 10000 | 9000 | 19000 | 9500 | 4000 |
| 3 | 10000 | 12000 | 22000 | 7333 | 3000 |
| 4 | 10000 | 16000 | 26000 | 6500 | 4000 |
| 5 | 10000 | 22000 | 32000 | 6400 | 6000 |

Steps: TC=FC+VC; AC=TC/Q; MC=ΔTC/ΔQ (e.g. 19000-15000=4000). **Shapes:** AFC falls continuously (rectangular hyperbola); AVC, AC, MC U-shaped; MC cuts AVC and AC at their minimums. AC min here near Q5. JAMB favourite: "MC cuts AC at minimum" - always true.

Short vs long run: short has FC; long all variable, LAC U-shaped from economies then diseconomies.

### 2. Revenue
TR=P×Q. If price ₦8000/pack fixed (perfect competition): TR 0,8000,16000... AR=TR/Q=₦8000 constant =P=MR=demand horizontal. Under monopoly (must cut price to sell more): AR falls, MR falls faster (<AR). Example: P 10k Q1 TR10k; P9k Q2 TR18k → MR of 2nd =8k <9k AR.

### 3. Profit maximisation MR=MC
Produce where MR=MC; if MR>MC expand (extra profit), if MR<MC cut back. Normal profit (AR=AC, breakeven), supernormal (AR>AC), loss (AR<AC, shutdown if P<AVC short run).

Nigerian example: baker in Ibadan calculates MC of extra loaf ₦400 vs MR ₦600 → bake more; if flour price pushes MC to ₦700 → stop. Shutdown rule matters: if bread price crashes to ₦300 below AVC ₦350, close temporarily even if rent is paid, because each loaf adds loss. Breakeven chart (TR crossing TC) shows same point as AR=AC. In long run, baker can vary oven size, so planning LAC guides whether to open second branch in Oyo.

### 4. JAMB traps
- FC at Q=0 equals TC (10000), VC=0. Many miss.
- AC falling while MC<AC; AC rising when MC>AC. Use to answer without calculation.
- AR always = price; MR=P only under perfect competition. Under monopoly MR<P.

### 5. WAEC expectations
WAEC: "Define TC/AC/MC and calculate from table" - formula (1 each), substitution (1), shape explanation (2). "Draw AC/MC and explain relation" - U-shapes, MC through minimum, label ₦/Q. Always include ₦ and show Δ steps.

## Diagram
```diagram
{
  "title": "U-shaped AC AVC MC curves",
  "canvas": {"width": 1000, "height": 600},
  "primitives": [
    {"type": "axes", "origin": [150, 520], "x_length": 700, "y_length": 420, "x_label": "Output Q (packs)", "y_label": "Cost ₦"},
    {"type": "supply_demand_curve", "kind": "supply", "label": "MC U", "points": [[200, 450], [450, 350], [600, 250], [800, 150]]},
    {"type": "supply_demand_curve", "kind": "supply", "label": "AC U", "points": [[200, 300], [500, 300], [700, 280], [850, 250]]},
    {"type": "box", "x": 520, "y": 280, "width": 80, "height": 30, "label": "MC cuts min"}
  ]
}
```

## Quiz

### JAMB MCQ
1. **Q: [Calc]** FC 10000 VC 9000 Q2; AC: **A.** 10000 **B.** 9500 **C.** 9000 **D.** 19000. **Answer: B.** *19000/2.*
2. **Q: [Calc]** TC 15000→19000; MC of 2nd: **A.** 4000 **B.** 15000 **C.** 9500 **D.** 5000. **Answer: A.**
3. **Q: [Graph]** MC cuts AC at: **A.** maximum **B.** minimum **C.** zero **D.** intercept. **Answer: B.**
4. **Q:** Under perfect competition MR equals: **A.** 0 **B.** price **C.** less than price **D.** TC. **Answer: B.**
5. **Q:** Profit max where: **A.** AR=AC **B.** MR=MC **C.** TR=TC **D.** P=0. **Answer: B.**
6. **Q:** FC at zero output is: **A.** zero **B.** equal to TC **C.** infinite **D.** negative. **Answer: B.**

### WAEC Step Check
1. **Complete cost table Q1-3 and find AC min trend (6 marks).** Steps: TC=FC+VC (2) → AC=TC/Q (2) → MC=differences + state MC<AC so AC falling (2).
2. **Draw AC, AVC, MC and explain relation (6 marks).** Steps: U-shapes labelled (2) → MC through minimums (2) → AFC falling note (2).

### Fill in the Blank
- Profit is maximised where ___ equals ___, and AR equals price which equals ___ under perfect competition. **Answer: MR / MC / demand (MR).**
