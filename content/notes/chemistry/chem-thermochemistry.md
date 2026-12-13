---
topic_id: chem-thermochemistry
title: Thermochemistry and Energy Changes
subject: chemistry
equations:
  - "$\\ce{C(s) + O2(g) -> CO2(g)} \\quad \\Delta H = -393\\ \\text{kJ mol}^{-1}$"
  - "$\\ce{H2(g) + 1/2O2(g) -> H2O(l)} \\quad \\Delta H = -286\\ \\text{kJ mol}^{-1}$"
  - "$\\ce{CaCO3(s) -> CaO(s) + CO2(g)} \\quad \\Delta H = +179\\ \\text{kJ mol}^{-1}$"
objectives:
  - Define exothermic/endothermic, enthalpy, standard enthalpy changes and activation energy.
  - Draw and interpret energy-profile diagrams and Hess cycles.
  - Calculate heat q=mcΔT, molar enthalpy and Hess-law sums with signs.
  - Avoid sign traps: bond breaking (+) vs forming (−).
---

# Thermochemistry and Energy Changes

## Key Definitions
- **Enthalpy H:** heat content at constant pressure; $\Delta H = H_{products}-H_{reactants}$.
- **Exothermic ($\Delta H<0$):** heat evolved (combustion, neutralisation, respiration). Surroundings warm.
- **Endothermic ($\Delta H>0$):** heat absorbed (melting, cracking, photosynthesis, $\ce{CaCO3}$ decomposition).
- **Activation energy $E_a$:** minimum energy to reach activated complex; catalyst lowers it without changing $\Delta H$.

## Detailed Notes

### 1. Standard enthalpies
- Formation $\Delta H_f^\ominus$: 1 mol compound from elements. $\Delta H_f^\ominus[\ce{CO2}]=-393$ kJ/mol.
- Combustion $\Delta H_c^\ominus$: 1 mol burnt in $\ce{O2}$.
- Neutralisation: strong acid + strong base ≈ $-57.4$ kJ/mol ($\ce{H+ + OH- -> H2O}$). Weak acid/base less exothermic (needs dissociation energy).
- Solution, atomisation, bond energy (average per mole of bonds).

Bond-energy estimate: $\Delta H \approx \sum$(broken +) $-$ $\sum$(formed −). Breaking always +, forming always −. Trap: reversing sign.

### 2. Calorimetry drill [WAEC marks]
$q = mc\Delta T$. Example: 100 g water ($c=4.2\ \text{J g}^{-1}\text{K}^{-1}$) rises 20→30°C ($\Delta T=10$ K): $q=100\times4.2\times10=4200$ J = 4.2 kJ evolved → for 0.01 mol fuel, $\Delta H=-4.2/0.01=-420$ kJ/mol.
[M1] $q$ expression + $\Delta T$, [M2] divide by moles, [M3] negative sign for exothermic + units kJ/mol.

### 3. Hess's law
Enthalpy is state function: route-independent. Example: find $\Delta H_f$ of CO via:
(1) $\ce{C + O2 -> CO2}$ $-393$; (2) $\ce{CO + 1/2O2 -> CO2}$ $-283$. Reverse (2): $\ce{CO2 -> CO + 1/2O2}$ $+283$. Add: $\ce{C + 1/2O2 -> CO}$: $-393+283=-110$ kJ/mol.
Diagram: draw reactants at top, products lower (exothermic downhill); endothermic uphill. Catalyst lowers hump, same endpoints.

### 4. Entropy + free energy (WAEC brief)
$\Delta G = \Delta H - T\Delta S$. Negative $\Delta G$ = feasible. More gas moles → $\Delta S>0$ (e.g. $\ce{CaCO3 -> CaO + CO2}$).

### JAMB Traps
- Exothermic $\Delta H$ negative; temperature of surroundings rises.
- Catalyst does NOT change $\Delta H$ or yield, only rate/$E_a$.
- Bond breaking is endothermic — students flip sign.
- Neutralisation of weak acid < 57.4 kJ magnitude.

```diagram
[
  {"type": "box", "x": 60, "y": 100, "w": 300, "h": 100, "label": "Reactants (higher H)"},
  {"type": "arrow", "x1": 380, "y1": 150, "x2": 520, "y2": 350, "label": "exothermic downhill DH<0"},
  {"type": "box", "x": 530, "y": 320, "w": 300, "h": 100, "label": "Products (lower H)"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** $\Delta H = -393$ kJ/mol means:
A. endothermic B. exothermic C. no heat D. $E_a=393$
Answer: B

**Q2.** 100 g water heated 10 K ($c=4.2$). $q$ =
A. 42 J B. 420 J C. 4200 J D. 42000 J
Answer: C

**Q3.** Catalyst in energy profile:
A. raises products B. lowers $E_a$, same $\Delta H$ C. changes $\Delta H$ D. raises reactants
Answer: B

**Q4.** Which is endothermic?
A. $\ce{C + O2 -> CO2}$ B. neutralisation C. $\ce{CaCO3 -> CaO + CO2}$ D. respiration
Answer: C — $+179$.

**Q5.** Bond breaking is:
A. exothermic B. endothermic C. zero D. nuclear
Answer: B

**Q6.** Strong acid–strong base neutralisation $\Delta H$ ≈:
A. +57.4 B. −57.4 C. −393 D. 0 kJ/mol
Answer: B

### Section B — WAEC Step Check
**S1. Balancing check.** Balance $\ce{C + O2 -> CO2}$ and $\ce{CO + O2 -> CO2}$.
Expected: [M1] first already balanced, [M2] second needs $\ce{CO + 1/2O2 -> CO2}$ (or $2\ce{CO}+\ce{O2}->2\ce{CO2}$), [M3] integer vs fractional forms equivalent.

**S2. Calculation steps.** 0.02 mol fuel heats 200 g water by 15 K ($c=4.2$). Find molar $\Delta H_c$.
Expected: [M1] $q=200\times4.2\times15=12600$ J $=12.6$ kJ, [M2] per mole $12.6/0.02=630$ kJ, [M3] $\Delta H_c=-630$ kJ/mol.

### Section C — Fill in the Blank
**F1.** The minimum energy needed to form the activated complex is the ______ energy.
Answer: activation
