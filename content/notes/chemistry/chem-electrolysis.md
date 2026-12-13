---
topic_id: chem-electrolysis
title: Electrolysis and Electrochemical Cells
subject: chemistry
equations:
  - "$\\ce{Cu^{2+} + 2e^- -> Cu}$ (cathode)"
  - "$\\ce{2Cl^- -> Cl2 + 2e^-}$ (anode)"
  - "$\\ce{2H2O(l) ->[electrolysis] 2H2(g) + O2(g)}$"
objectives:
  - Label anode/cathode, cations/anions and half-reactions in electrolysis vs galvanic cells.
  - Predict discharge (concentrated vs dilute, electrodes, series) for NaCl, H2SO4, CuSO4.
  - Apply Q=It, moles of electrons (Faraday) to mass/volume calculations.
  - Choose cell uses: electroplating, refining, extraction of Al/Na.
---

# Electrolysis and Electrochemical Cells

## Key Definitions
- **Electrolysis:** decomposition by electric current. **Anode (+ in electrolysis, − in galvanic)** = oxidation; **Cathode (− in electrolysis, + in galvanic)** = reduction. PANIC: Positive Anode, Negative Is Cathode (electrolytic).
- **Electrolyte:** ion-conducting melt/solution; **electrode:** inert (Pt, graphite) vs active (Cu, Ag).
- **Faraday (F):** 96500 C = 1 mol e$^-$. $Q=It$, $n_e=Q/F$.
- **Electrochemical series (discharge):** lower (more positive) ions discharge preferentially.

## Detailed Notes

### 1. Core half-reactions
- Cathode (reduction): $\ce{Na+ + e- -> Na}$; $\ce{Cu^{2+} + 2e- -> Cu}$; $\ce{2H+ + 2e- -> H2}$.
- Anode (oxidation): $\ce{2Cl- -> Cl2 + 2e-}$; $\ce{4OH- -> O2 + 2H2O + 4e-}$; $\ce{2SO4^{2-}}$ not discharged (water instead).
- Water: $\ce{2H2O -> 2H2 + O2}$ (Hofmann voltameter, $\ce{H2}$:$\ce{O2}$ = 2:1). Add $\ce{H2SO4}$ to pure water to make it conduct.

### 2. Prediction rules (WAEC favourite)
| Electrolyte | Inert electrodes | Observation |
|---|---|---|
| Conc. NaCl (brine) | graphite | Cathode $\ce{H2}$, anode $\ce{Cl2}$; NaOH left ($\ce{2NaCl + 2H2O -> H2 + Cl2 + 2NaOH}$) |
| Dilute NaCl | graphite | Cathode $\ce{H2}$, anode $\ce{O2}$ ($\ce{OH-}$ discharges) |
| $\ce{CuSO4}$ | Pt/graphite | Cathode Cu (pink deposit), anode $\ce{O2}$; blue fades: $\ce{2CuSO4 + 2H2O -> 2Cu + O2 + 2H2SO4}$ |
| $\ce{CuSO4}$ | Cu electrodes | Cathode gains mass, anode loses (refining: no $\ce{O2}$); same mass transfer |
| Acidified water | Pt | $\ce{H2}$ 2 vol, $\ce{O2}$ 1 vol |

Concentrated halide → halogen at anode; dilute → oxygen. Active anode (Cu) dissolves instead of $\ce{OH-}$/$\ce{SO4^{2-}}$ discharging.

### 3. Faraday calculations [marks]
Example: 0.5 A for 965 s through $\ce{CuSO4}$? $Q=0.5\times965=482.5$ C. $n_e=482.5/96500=0.005$ mol. $\ce{Cu^{2+}}$ needs 2e → $n_{Cu}=0.0025$ mol → $m=0.0025\times63.5=0.159$ g.
[M1] $Q=It$, [M2] $n_e=Q/F$, [M3] divide by e per ion + $\times M_r$.

Gas drill: 19300 C gives $\ce{H2}$? $n_e=0.20$ mol → $n_{\ce{H2}}=0.10$ mol → $2.24\ \text{dm}^3$ at STP.

### 4. Cells and uses
- Daniel cell: Zn anode (−, oxidised) | Cu cathode (+, reduced), EMF ~1.1 V. Electrons Zn→Cu externally.
- Lead-acid accumulator rechargeable; dry Leclanché not.
- Uses: Al extraction (cryolite melt, graphite anode burns to $\ce{CO2}$), Na by Down's, Cu refining, electroplating (object = cathode, plating metal = anode, its salt = electrolyte; silver spoon: Ag anode, $\ce{AgNO3}$).

### JAMB Traps
- Anode sign flips between electrolysis (+) and galvanic (−); reaction (oxidation at anode) never flips.
- $\ce{H2}$:$\ce{O2}$ from water is 2:1, not 1:1.
- Faraday 96500 C, not 96000 exactly; 2e for Cu, 1e for Ag/Na.

```diagram
[
  {"type": "apparatus_diagram", "x": 60, "y": 60, "w": 440, "h": 360, "apparatus": "electrolysis_cell", "label": "CuSO4 electrolysis: Cu cathode, Pt anode", "parts": ["DC supply", "cathode Cu2+->Cu", "anode OH-->O2", "blue fades"]},
  {"type": "table_grid", "x": 530, "y": 60, "w": 390, "h": 360, "title": "Discharge guide", "headers": ["Cell", "Cathode", "Anode"], "cells": [["conc NaCl", "H2", "Cl2"], ["dil NaCl", "H2", "O2"], ["CuSO4/Pt", "Cu", "O2"]]}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** In electrolysis, reduction occurs at the:
A. anode B. cathode C. salt bridge D. voltmeter
Answer: B

**Q2.** Conc. brine with graphite gives at anode:
A. $\ce{O2}$ B. $\ce{Cl2}$ C. Na D. $\ce{H2}$
Answer: B

**Q3.** $\ce{CuSO4}$ with Cu electrodes: anode reaction is:
A. $\ce{O2}$ evolution B. Cu dissolves ($\ce{Cu -> Cu^{2+}+2e-}$) C. $\ce{H2}$ D. Pt dissolves
Answer: B

**Q4.** Q for 0.5 A, 965 s =
A. 48.25 B. 482.5 C. 9650 D. 96500 C
Answer: B

**Q5.** Electroplating a spoon with silver: spoon is:
A. anode B. cathode C. electrolyte D. salt bridge
Answer: B

**Q6.** Volume ratio $\ce{H2}$:$\ce{O2}$ from acidified water:
A. 1:1 B. 2:1 C. 1:2 D. 8:1
Answer: B

### Section B — WAEC Step Check
**S1. Balancing check.** Balance cathode $\ce{Cu^{2+} -> Cu}$ and anode $\ce{Cl- -> Cl2}$ with electrons.
Expected: [M1] $\ce{Cu^{2+} + 2e- -> Cu}$, [M2] $\ce{2Cl- -> Cl2 + 2e^-}$, [M3] electrons equal, cancel for net when combined.

**S2. Calculation steps.** 96500 C through $\ce{AgNO3}$ ($\ce{Ag+ + e- -> Ag}$, Ag=108). Mass Ag?
Expected: [M1] $n_e=96500/96500=1$ mol, [M2] 1:1 → 1 mol Ag, [M3] $m=108$ g.

### Section C — Fill in the Blank
**F1.** The quantity of electricity $Q$ equals current multiplied by ______.
Answer: time
