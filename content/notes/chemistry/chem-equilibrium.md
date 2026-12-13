---
topic_id: chem-equilibrium
title: Chemical Equilibrium and Le Chatelier
subject: chemistry
equations:
  - "$\\ce{N2(g) + 3H2(g) <=> 2NH3(g)} \\quad \\Delta H < 0$"
  - "$\\ce{2SO2(g) + O2(g) <=> 2SO3(g)}$"
  - "$K_c = \\frac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$"
objectives:
  - Explain dynamic equilibrium and write Kc/Kp expressions (omit solids/liquids).
  - Apply Le Chatelier to T, P, concentration for Haber, Contact and NO2/N2O4.
  - State effects of catalyst and optimum industrial conditions.
  - Avoid traps: catalyst on position, solids in Kc, Kp vs Kc.
---

# Chemical Equilibrium and Le Chatelier

## Key Definitions
- **Dynamic equilibrium:** forward rate = backward rate in closed system; concentrations constant, reactions continue.
- **$K_c$:** $[\text{products}]^{\nu}/[\text{reactants}]^{\nu}$ at equilibrium; large $K$ = products favoured.
- **Le Chatelier:** system counteracts imposed change (T, P, conc.) to restore equilibrium.
- **Haber:** $\ce{N2 + 3H2 <=> 2NH3}$, $\Delta H<0$, Fe catalyst, ~450°C, 200 atm. **Contact:** $\ce{2SO2 + O2 <=> 2SO3}$, $\ce{V2O5}$, ~450°C, 1–2 atm.

## Detailed Notes

### 1. Writing Kc (solids omitted)
For $\ce{N2 + 3H2 <=> 2NH3}$: $K_c=[\ce{NH3}]^2/([\ce{N2}][\ce{H2}]^3)$. For $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$: $K_c=[\ce{CO2}]$ only — omit solids. Units vary; JAMB often asks expression only. If $K_c$ given, predict direction: $Q>K$ shifts left, $Q<K$ shifts right.

### 2. Le Chatelier drills
| Change | Exothermic Haber ($\Delta H<0$, 4 vol → 2 vol) | Effect |
|---|---|---|
| ↑ T | favours endothermic (reverse) | $\ce{NH3}$ falls |
| ↓ T | favours forward (exothermic) | $\ce{NH3}$ rises (slow rate) |
| ↑ P | fewer moles (2 vs 4) | $\ce{NH3}$ rises |
| Add $\ce{N2/H2}$ / remove $\ce{NH3}$ | forward | $\ce{NH3}$ rises |
| Catalyst (Fe) | no shift | faster equilibrium, same yield |

Classic demo: $\ce{2NO2(g) <=> N2O4(g)}$, $\Delta H<0$. Brown $\ce{NO2}$ vs colourless $\ce{N2O4}$. Heating → darker brown (reverse); cooling/compression → paler (forward). $\ce{H2 + I2 <=> 2HI}$ ($\Delta H>0$, 2 vol→2 vol): pressure has no effect; heating favours HI.

### 3. Industrial compromise
Low T gives high Haber yield but slow rate; 450°C balances rate vs yield. High P (200 atm) favours $\ce{NH3}$ but costly. Contact uses 1–2 atm because yield already ~98% — high P uneconomical. Remove product ($\ce{NH3}$ liquefied; $\ce{SO3}$ absorbed in conc. $\ce{H2SO4}$ to oleum) to pull forward.

### 4. pH-linked and solubility equilibria
Weak acid $\ce{CH3COOH <=> CH3COO- + H+}$: adding $\ce{CH3COO-}$ (common ion) suppresses dissociation. $\ce{AgCl(s) <=> Ag+ + Cl-}$: adding $\ce{Cl-}$ precipitates AgCl.

### JAMB Traps
- Catalyst does **not** shift position or change $K$ — only time.
- Pressure affects only gaseous equilibria with $\Delta n_g \ne 0$.
- Never include (s)/(l) in $K_c$.
- Temperature is the only change that alters $K$.

```diagram
[
  {"type": "box", "x": 60, "y": 140, "w": 320, "h": 120, "label": "N2 + 3H2 (4 vol, higher H)"},
  {"type": "arrow", "x1": 390, "y1": 180, "x2": 540, "y2": 180, "label": "high P ->"},
  {"type": "box", "x": 550, "y": 140, "w": 320, "h": 120, "label": "2NH3 (2 vol, exothermic)"},
  {"type": "arrow", "x1": 540, "y1": 220, "x2": 390, "y2": 220, "label": "<- high T (reverse)"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** At equilibrium:
A. reactions stop B. forward = backward rate C. $K=0$ D. concentrations equal
Answer: B

**Q2.** $K_c$ for $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ is:
A. $[\ce{CaO}][\ce{CO2}]/[\ce{CaCO3}]$ B. $[\ce{CO2}]$ C. $1/[\ce{CO2}]$ D. $[\ce{CaCO3}]/[\ce{CO2}]$
Answer: B — omit solids.

**Q3.** Raising pressure on $\ce{N2+3H2<=>2NH3}$:
A. no change B. shifts right C. shifts left D. destroys catalyst
Answer: B — fewer moles.

**Q4.** Heating brown $\ce{NO2}$/colourless $\ce{N2O4}$ ($\Delta H<0$ forward) makes it:
A. paler B. darker C. colourless D. solid
Answer: B — reverse favoured.

**Q5.** Catalyst in Haber process:
A. raises $\ce{NH3}$ yield B. lowers $E_a$, same yield C. shifts right D. changes $K$
Answer: B

**Q6.** For $\ce{H2+I2<=>2HI}$ ($\Delta n=0$), pressure increase:
A. shifts right B. shifts left C. no effect D. liquefies HI
Answer: C

### Section B — WAEC Step Check
**S1. Balancing check.** Balance $\ce{SO2 + O2 -> SO3}$.
Expected: [M1] S needs 2 $\ce{SO3}$/2 $\ce{SO2}$, [M2] O $6$ both sides with $\ce{O2}$, [M3] $\ce{2SO2 + O2 -> 2SO3}$ (reversible $\ce{<=>}$ in equilibrium context).

**S2. Calculation steps.** $K_c=[\ce{NH3}]^2/([\ce{N2}][\ce{H2}]^3)$. Given $[\ce{NH3}]=0.4$, $[\ce{N2}]=0.1$, $[\ce{H2}]=0.2$. Compute $K_c$.
Expected: [M1] numerator $0.16$, denominator $0.1\times0.008=0.0008$, [M2] $K_c=0.16/0.0008=200$, [M3] units $(\text{mol dm}^{-3})^{-2}$ or state concentration units.

### Section C — Fill in the Blank
**F1.** A catalyst speeds equilibrium attainment but does not change the position or the value of ______.
Answer: K / equilibrium constant
