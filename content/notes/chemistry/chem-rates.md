---
topic_id: chem-rates
title: Rates of Chemical Reactions
subject: chemistry
equations:
  - "$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$ (rate via $\\ce{CO2}$)"
  - "$\\ce{2H2O2 ->[MnO2] 2H2O + O2}$"
  - "$\\text{rate} = \\frac{\\Delta[\\text{product}]}{\\Delta t}$"
objectives:
  - Define rate, measure via gas volume, mass loss, colour, pH change.
  - Explain collision theory and effects of T, concentration, surface area, catalyst, light, pressure.
  - Interpret rate graphs (gradient, plateau) and Maxwell–Boltzmann / activation energy.
  - Avoid traps: catalyst vs equilibrium, mass-loss vs gas-collection curves.
---

# Rates of Chemical Reactions

## Key Definitions
- **Rate:** change in concentration/volume/mass per unit time. Units g s$^{-1}$, cm$^3$ s$^{-1}$, mol dm$^{-3}$ s$^{-1}$.
- **Collision theory:** particles must collide with energy $\ge E_a$ and correct orientation.
- **Catalyst:** lowers $E_a$ via alternative path; unchanged at end; does not shift equilibrium yield.
- **Activation energy:** barrier from Maxwell–Boltzmann tail ($T$ rise shifts curve right, more molecules $\ge E_a$).

## Detailed Notes

### 1. Measuring rate (practical core)
- $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$: collect $\ce{CO2}$ in gas syringe vs time, or mass loss on balance (cotton wool plug lets $\ce{CO2}$ out, keeps acid spray in).
- $\ce{2H2O2 ->[MnO2] 2H2O + O2}$: $\ce{O2}$ volume; $\ce{MnO2}$ catalyst (black powder, filtered, unchanged).
- Thiosulphate–acid ($\ce{Na2S2O3 + 2HCl -> 2NaCl + SO2 + S + H2O}$): time for cross to disappear (sulphur colloid).
- Colour: $\ce{Br2}$ brown fades in alkene addition; acidified $\ce{KMnO4}$ purple fades with reductant.
Gradient of volume–time graph = rate; plateau = reaction ended (limiting reagent gone). Steeper initial slope = faster; same final volume = same limiting moles.

### 2. Five factors (with explanation)
- **Temperature:** +10 K ≈ 2× rate; more KE, more frequent + more energetic collisions, larger fraction $\ge E_a$.
- **Concentration/pressure:** more particles per volume → more frequent collisions (not more energetic).
- **Surface area:** powder > lumps (CaCO3 powder fizzes faster). Expose more collision sites.
- **Catalyst:** $\ce{MnO2}$ for $\ce{H2O2}$, Fe for Haber, $\ce{V2O5}$ for Contact, enzymes/biological; lowers $E_a$.
- **Light:** photochemical ($\ce{H2 + Cl2 -> 2HCl}$ explosive in sunlight; photosynthesis; AgBr photography).

### 3. Graph drills [WAEC marks]
Two curves: 1 g vs 2 g $\ce{CaCO3}$ with excess acid: 2 g curve steeper AND plateaus at double volume. Powder vs lumps (same mass): powder steeper, same final volume. Higher T: steeper, same final volume (if same limiting moles). Catalyst: steeper, same final volume.
[M1] link slope to rate, [M2] link plateau to moles/limiting reagent, [M3] correctly assign curves.

Calculation: $40\ \text{cm}^3$ $\ce{CO2}$ in 20 s → mean rate $=2.0\ \text{cm}^3\text{s}^{-1}$; instantaneous = tangent gradient at that time.

### JAMB Traps
- Catalyst does not increase yield or final gas volume.
- Mass-loss curve falls then flattens; gas-collection rises then flattens — read axes.
- Concentration changes frequency, NOT $E_a$; only catalyst/T-distribution reasoning changes fraction $\ge E_a$.

```diagram
[
  {"type": "box", "x": 60, "y": 100, "w": 380, "h": 130, "label": "Curve A: powder (steep, same plateau)"},
  {"type": "box", "x": 60, "y": 280, "w": 380, "h": 130, "label": "Curve B: lumps (gentle, same plateau)"},
  {"type": "arrow", "x1": 460, "y1": 240, "x2": 620, "y2": 240, "label": "gradient = rate; plateau = moles"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** Gradient of gas-volume vs time gives:
A. yield B. rate C. $E_a$ D. $K_c$
Answer: B

**Q2.** Powdered $\ce{CaCO3}$ vs lumps (same mass, excess acid): powder gives:
A. same rate, more gas B. faster rate, same final volume C. slower, less D. no gas
Answer: B

**Q3.** Catalyst works by:
A. raising yield B. lowering $E_a$ C. raising $E_a$ D. being consumed
Answer: B

**Q4.** $60\ \text{cm}^3$ in 30 s. Mean rate =
A. 0.5 B. 2.0 C. 30 D. 90 $\text{cm}^3\text{s}^{-1}$
Answer: B

**Q5.** Light-sensitive reaction among:
A. $\ce{H2+Cl2}$ in sunlight B. NaCl dissolution C. neutralisation D. precipitation
Answer: A

**Q6.** Same acid, 2 g vs 1 g $\ce{CaCO3}$: 2 g curve:
A. same slope/plateau B. steeper + double plateau C. gentler D. flat
Answer: B

### Section B — WAEC Step Check
**S1. Balancing check.** Balance $\ce{H2O2 -> H2O + O2}$ (MnO2 catalyst, write over arrow).
Expected: [M1] O needs 2 $\ce{H2O2}$ → 2 $\ce{H2O}$, [M2] $\ce{O2}$ balances O (4=2+2), [M3] $\ce{2H2O2 ->[MnO2] 2H2O + O2}$.

**S2. Calculation steps.** $48\ \text{cm}^3$ $\ce{CO2}$ collected in 24 s from $\ce{CaCO3}$/HCl. Mean rate? Moles $\ce{CO2}$ at STP?
Expected: [M1] rate $=48/24=2.0\ \text{cm}^3\text{s}^{-1}$, [M2] $n=0.048/22.4\approx0.00214$ mol, [M3] link to 1:1 $\ce{CaCO3}$:$\ce{CO2}$.

### Section C — Fill in the Blank
**F1.** According to collision theory, colliding particles must have energy at least equal to the ______ energy and correct orientation.
Answer: activation
