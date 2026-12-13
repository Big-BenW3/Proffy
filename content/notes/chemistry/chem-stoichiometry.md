---
topic_id: chem-stoichiometry
title: Stoichiometry and Mole Concept
subject: chemistry
equations:
  - "$\\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$"
  - "$\\ce{Zn + 2HCl -> ZnCl2 + H2}$"
  - "$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$"
objectives:
  - Convert mass, volume (STP), particles and concentration with n = m/M, n = V/22.4, n = CV.
  - Balance equations correctly (especially O2 in combustions) before mole ratios.
  - Solve limiting-reagent, percentage yield/purity and titration calculations with method marks.
  - Expose JAMB traps: unbalanced equations, STP misuse, mole vs mass confusion.
---

# Stoichiometry and Mole Concept

## Key Definitions
- **Mole:** $6.02\times10^{23}$ particles (Avogadro's number).
- $n = m/M_r$; at STP $n = V/22.4\ \text{dm}^3$; solution $n = C\times V(\text{dm}^3)$; $1\ \text{dm}^3=1000\ \text{cm}^3$.
- **Limiting reagent:** reactant consumed first, caps product.
- **% yield** = actual/theoretical $\times 100$; **% purity** = pure/impure $\times 100$.

## Detailed Notes

### 1. Golden rule: balance first
JAMB's top trap: $\ce{C3H8 + O2 -> CO2 + H2O}$ unbalanced. Correct:
$\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$.
Check: C 3=3, H 8=8, O 10=10. Other must-knows:
$\ce{CH4 + 2O2 -> CO2 + 2H2O}$,
$\ce{2C2H2 + 5O2 -> 4CO2 + 2H2O}$,
$\ce{Zn + 2HCl -> ZnCl2 + H2}$,
$\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$.

### 2. Three-step method (every WAEC calc)
[M1] Balanced equation + mole ratio. [M2] Convert given to moles. [M3] Apply ratio → convert to required (mass/volume/particles).

Drill A — mass→mass: mass $\ce{CO2}$ from 8.8 g $\ce{C3H8}$? $M_{\ce{C3H8}}=44$, $n=8.8/44=0.20$ mol. Ratio 1:3 → $n_{\ce{CO2}}=0.60$ mol. $m=0.60\times44=26.4$ g.

Drill B — volume: $\ce{H2}$ from 6.5 g Zn with excess HCl? (Zn=65). $n_{Zn}=0.10$ mol, ratio 1:1 → $0.10$ mol $\ce{H2}$ → $0.10\times22.4=2.24\ \text{dm}^3$ at STP.

Drill C — titration: $25.0\ \text{cm}^3$ 0.10 M NaOH + HCl 1:1 ($\ce{NaOH + HCl -> NaCl + H2O}$). $n_{NaOH}=0.10\times0.025=0.0025$ mol → same HCl. If titre $25.0\ \text{cm}^3$, $C_{HCl}=0.0025/0.025=0.10$ M. For $\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$ ratio is 2:1 — halve.

### 3. Limiting reagent, yield, purity
Example: 4.0 g $\ce{H2}$ (2.0 mol) + 32 g $\ce{O2}$ (1.0 mol) for $\ce{2H2 + O2 -> 2H2O}$. Need 2 mol $\ce{H2}$ per 1 mol $\ce{O2}$ — exact, neither limiting. If $\ce{O2}$ were 0.5 mol, $\ce{O2}$ limits → $1.0$ mol $\ce{H2O}$ = 18 g theoretical. If actual 13.5 g, % yield $=13.5/18\times100=75\%$.

Purity: 10.0 g impure $\ce{CaCO3}$ gives $2.24\ \text{dm}^3$ $\ce{CO2}$ at STP = 0.10 mol → pure $\ce{CaCO3}$ $=0.10\times100=10.0$? Wait $M=100$, so 10.0 g = 100% — adjust numbers: if $1.12\ \text{dm}^3$ (0.05 mol) → 5.0 g pure → 50% purity.

### JAMB Traps
- Using $\ce{C3H8 + 3O2}$ or $\ce{4O2}$ — always recount O.
- Dividing volume by 22.4 when NOT at STP.
- Forgetting $\text{cm}^3$→$\text{dm}^3$ ($\div1000$) in $n=CV$.
- Confusing 2:1 vs 1:1 titration ratios for diprotic $\ce{H2SO4}$ vs monoprotic HCl.

```diagram
[
  {"type": "box", "x": 60, "y": 80, "w": 280, "h": 110, "label": "Given: 8.8 g C3H8 (M=44)"},
  {"type": "arrow", "x1": 200, "y1": 195, "x2": 200, "y2": 260, "label": "n = m/M = 0.20 mol"},
  {"type": "box", "x": 60, "y": 270, "w": 280, "h": 110, "label": "Ratio 1:3 -> 0.60 mol CO2"},
  {"type": "box", "x": 420, "y": 150, "w": 500, "h": 230, "label": "C3H8 + 5O2 -> 3CO2 + 4H2O (check O=10)"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** Balanced combustion of propane is:
A. $\ce{C3H8 + 3O2 -> 3CO2 + 4H2O}$ B. $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ C. $\ce{C3H8 + 4O2 -> 3CO2 + 4H2O}$ D. $\ce{C3H8 + O2 -> CO2 + H2O}$
Answer: B

**Q2.** 8.8 g $\ce{C3H8}$ (M=44) gives mass $\ce{CO2}$ (M=44):
A. 4.4 g B. 13.2 g C. 26.4 g D. 44 g
Answer: C — 0.2 mol → 0.6 mol.

**Q3.** 6.5 g Zn (65) with excess HCl gives $\ce{H2}$ at STP:
A. 1.12 B. 2.24 C. 11.2 D. 22.4 $\text{dm}^3$
Answer: B

**Q4.** $25\ \text{cm}^3$ 0.1 M NaOH neutralised by $25\ \text{cm}^3$ HCl. $C_{HCl}$ =
A. 0.05 B. 0.10 C. 0.20 D. 1.0 M
Answer: B — 1:1.

**Q5.** Theoretical 18 g, actual 13.5 g. % yield =
A. 25% B. 50% C. 75% D. 133%
Answer: C

**Q6.** $1.12\ \text{dm}^3$ $\ce{CO2}$ at STP from impure $\ce{CaCO3}$ (10 g sample). % purity: (CaCO3=100)
A. 25% B. 50% C. 75% D. 100%
Answer: B — 0.05 mol → 5.0 g.

### Section B — WAEC Step Check
**S1. Balancing check.** Balance $\ce{C2H6 + O2 -> CO2 + H2O}$.
Expected: [M1] C→2 $\ce{CO2}$, H→3 $\ce{H2O}$, [M2] O count $4+3=7$ → $7/2\ \ce{O2}$ or double: $\ce{2C2H6 + 7O2 -> 4CO2 + 6H2O}$, [M3] verify atoms.

**S2. Calculation steps.** Calculate volume of $\ce{CO2}$ at STP from complete combustion of $3.0$ g ethane $\ce{C2H6}$ (C=12,H=1).
Expected: [M1] $M=30$, $n=0.10$ mol + balanced $\ce{2C2H6+7O2->4CO2+6H2O}$, [M2] ratio 2:4 → $n_{\ce{CO2}}=0.20$ mol, [M3] $V=0.20\times22.4=4.48\ \text{dm}^3$.

### Section C — Fill in the Blank
**F1.** The reactant that is completely consumed first and determines the amount of product is the ______ reagent.
Answer: limiting
