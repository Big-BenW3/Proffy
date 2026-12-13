---
topic_id: chem-gas-laws
title: Kinetic Theory and Gas Laws
subject: chemistry
equations:
  - "$P_1V_1/T_1 = P_2V_2/T_2$"
  - "$PV = nRT$"
  - "$\\ce{2H2(g) + O2(g) -> 2H2O(g)}$ (2:1:2 volumes)"
objectives:
  - State kinetic theory assumptions and explain diffusion, effusion and deviations.
  - Apply Boyle's, Charles's, combined, Dalton's and Graham's laws with Kelvin temperature.
  - Use PV=nRT and molar volume 22.4 dm3 at STP for JAMB calculations.
  - Avoid traps: Celsius vs Kelvin, STP conditions, inverse vs direct proportion.
---

# Kinetic Theory and Gas Laws

## Key Definitions
- **Kinetic theory:** gases = tiny particles in continuous random motion, negligible volume, no intermolecular forces (ideal), elastic collisions, average KE $\propto T$.
- **STP:** $0^\circ$C (273 K), 760 mmHg / 101.325 kPa; 1 mol gas = $22.4\ \text{dm}^3$.
- **Dalton's law:** $P_{total} = \sum P_i$; $P_i = X_i P_{total}$.
- **Graham's law:** $r_1/r_2 = \sqrt{M_2/M_1} = \sqrt{d_2/d_1}$.

## Detailed Notes

### 1. Laws and forms
- Boyle: $P_1V_1=P_2V_2$ (constant T). $V \propto 1/P$.
- Charles: $V_1/T_1=V_2/T_2$ (constant P). $V \propto T$ with **T in kelvin**.
- Combined: $P_1V_1/T_1=P_2V_2/T_2$.
- Ideal gas: $PV=nRT$, $R=8.314\ \text{J mol}^{-1}\text{K}^{-1}$ or $0.0821\ \text{dm}^3\text{atm mol}^{-1}\text{K}^{-1}$.

Worked combined-law drill [WAEC marks]: $300\ \text{cm}^3$ at $27^\circ$C (300 K) and 750 mmHg → STP (273 K, 760 mmHg).
- [M1] convert T: $27+273=300$ K.
- [M2] $V_2 = P_1V_1T_2/(T_1P_2) = 750\times300\times273/(300\times760)$.
- [M3] $= 269.4\ \text{cm}^3$. Common trap: using $27$ instead of 300 gives absurd answer.

Ideal-gas drill: moles in $5.6\ \text{dm}^3$ $\ce{CO2}$ at STP = $5.6/22.4=0.25$ mol; mass $=0.25\times44=11.0$ g.

### 2. Dalton + Graham drills
Dalton: mixture 0.4 mol $\ce{O2}$ + 0.6 mol $\ce{N2}$ at 100 kPa → $P_{\ce{O2}}=0.4\times100=40$ kPa.
Graham: $\ce{H2}$ (M=2) vs $\ce{O2}$ (M=32): $r_{\ce{H2}}/r_{\ce{O2}}=\sqrt{32/2}=4$. Hydrogen diffuses 4× faster. JAMB trap: rate $\propto 1/\sqrt{M}$, not $1/M$.

### 3. Real vs ideal + diffusion evidence
Real gases deviate at high P (finite molecular volume) and low T (attractive forces). $\ce{NH3}$ deviates more than He (H-bonding/polarity). Diffusion: $\ce{NH3}$ + HCl white ring of $\ce{NH4Cl}$ forms **closer to HCl end** because $\ce{NH3}$ (M=17) is lighter/faster than HCl (M=36.5):
$\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$.

### JAMB Traps
- Always $T(K)=T(^\circ C)+273$. Doubling Celsius does NOT double volume.
- STP molar volume $22.4\ \text{dm}^3$ applies only at STP; at room temp use 24.0 or PV=nRT.
- Boyle is inverse; Charles/combined direct in T.
- Graham: lighter = faster; invert the masses under the root.

```diagram
[
  {"type": "box", "x": 60, "y": 100, "w": 260, "h": 120, "label": "P1V1/T1 (300 cm3, 27C, 750 mmHg)"},
  {"type": "arrow", "x1": 330, "y1": 160, "x2": 470, "y2": 160, "label": "convert T to K"},
  {"type": "box", "x": 480, "y": 100, "w": 260, "h": 120, "label": "P2V2/T2 (STP: 273K, 760 mmHg)"},
  {"type": "box", "x": 60, "y": 300, "w": 680, "h": 120, "label": "Graham: r(H2)/r(O2) = sqrt(32/2) = 4"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** $200\ \text{cm}^3$ gas at 27°C. At constant P, volume at 54°C (327 K) is about: (use K: 300→327)
A. $100$ B. $218$ C. $400$ D. $109$ $\text{cm}^3$
Answer: B — $200\times327/300=218$.

**Q2.** Which conditions cause greatest deviation from ideality?
A. High T, low P B. Low T, high P C. High T, high P D. STP for He
Answer: B

**Q3.** 11.2 $\text{dm}^3$ $\ce{O2}$ at STP contains:
A. 0.25 mol B. 0.5 mol C. 1 mol D. 2 mol
Answer: B — $11.2/22.4$.

**Q4.** Gas X (M=16) vs gas Y (M=64). $r_X/r_Y$ =
A. 4 B. 2 C. 1/2 D. 1/4
Answer: B — $\sqrt{64/16}=2$.

**Q5.** Total pressure 120 kPa, mole fraction $\ce{O2}$ = 0.25. Partial pressure =
A. 30 B. 90 C. 480 D. 120 kPa
Answer: A

**Q6.** $\ce{NH3}$–HCl white ring forms nearer HCl because:
A. HCl heavier/slower B. HCl lighter C. $\ce{NH3}$ heavier D. equal diffusion
Answer: A — $\ce{NH3}$ (17) faster than HCl (36.5).

### Section B — WAEC Step Check
**S1. Balancing check.** Balance $\ce{H2 + O2 -> H2O}$.
Expected: [M1] O needs 2 $\ce{H2O}$ on right or $2\ce{H2}$ left, [M2] adjust: $\ce{2H2 + O2 -> 2H2O}$, [M3] volume ratio 2:1:2 links to Gay-Lussac.

**S2. Calculation steps.** $600\ \text{cm}^3$ gas at 300 K, 760 mmHg heated to 600 K at constant P. Find new volume.
Expected: [M1] $V_2=V_1T_2/T_1$, [M2] $=600\times600/300$, [M3] $=1200\ \text{cm}^3$ with $\text{cm}^3$ unit.

### Section C — Fill in the Blank
**F1.** At STP one mole of any ideal gas occupies ______ $\text{dm}^3$.
Answer: 22.4
