---
topic_id: chem-separation
title: Separation and Purification Techniques
subject: chemistry
equations:
  - "$\\ce{H2O(l) -> H2O(g) -> H2O(l)}$ (distillation)"
  - "$\\ce{CaCO3(s) ->[heat] CaO(s) + CO2(g)}$ (thermal decomposition / purity check)"
objectives:
  - Distinguish mixtures from pure substances and select separation method by particle size, solubility, density or boiling point.
  - Describe filtration, evaporation, distillation, sublimation, magnetism, decantation, chromatography and crystallisation.
  - Explain purity tests: melting/boiling point sharpness and chromatography Rf.
  - Apply separation sequences to JAMB/WAEC practical mixtures.
---

# Separation and Purification Techniques

## Key Definitions
- **Mixture:** physically combined substances, variable composition, separable physically. Example: air, seawater, crude oil.
- **Pure substance:** single element or compound with fixed composition and sharp m.p./b.p.
- **Filtrate / residue:** liquid passing through filter paper / solid retained.
- **Rf value:** $\text{Rf} = \frac{\text{distance moved by spot}}{\text{distance moved by solvent front}}$.
- **Chromatogram:** paper record of separated dye/ink spots.

## Detailed Notes

### 1. Choosing the method (JAMB favourite)
| Property difference | Method | Example |
|---|---|---|
| Particle size (insoluble solid in liquid) | Filtration | Sand + water; $\ce{BaSO4}$ precipitate from solution |
| Soluble solid in liquid | Evaporation / crystallisation | $\ce{NaCl}$ from seawater; use crystallisation if heat-sensitive |
| Two liquids, different b.p. ($\Delta T > 25^\circ$C) | Simple distillation | Water from salt solution; ethanol b.p. $78^\circ$C vs water $100^\circ$C |
| Close b.p. or crude oil fractions | Fractional distillation | Crude oil; air liquefaction; ethanol–water rectification |
| Solid sublimes | Sublimation | $\ce{NH4Cl}$, iodine, camphor, naphthalene from $\ce{NaCl}$ |
| Magnetic vs non-magnetic | Magnetism | Iron filings + sulphur |
| Immiscible liquids, different density | Separating funnel | Oil + water; kerosene + water |
| Solubility/adsorption differences | Chromatography | Inks, dyes, amino acids |
| Different rates of diffusion | Crystallisation / precipitation | Pure $\ce{CuSO4.5H2O}$ crystals from solution |

Crystallisation beats evaporation when the salt decomposes on strong heating (e.g. sugar, hydrated salts). Cool a hot saturated solution, filter and dry crystals between filter papers.

### 2. Distillation detail
Simple distillation: heat flask → vapour → Liebig condenser (cold water in at bottom, out at top) → distillate. Thermometer bulb at side-arm to read vapour temperature. For fractional distillation a fractionating column provides large surface for repeated condensation–vaporisation.

### 3. Chromatography and Rf calculation
Spot ink on baseline (pencil, above solvent level). Solvent rises by capillarity. More soluble components travel further.

Worked example: spot moves 3.0 cm, solvent front moves 12.0 cm.
$$\text{Rf} = 3.0/12.0 = 0.25$$
WAEC method marks: [M1] correct distances, [M2] division, [M3] value 0–1, no units.

### 4. Purity tests
- Pure water boils at $100^\circ$C sharp; impure boils over a range and above $100^\circ$C (elevation). Pure ice melts sharply at $0^\circ$C.
- Single spot on chromatogram = pure dye; two or more = mixture.

### 5. Standard JAMB mixtures
- Sand + $\ce{NH4Cl}$ + $\ce{NaCl}$: sublime $\ce{NH4Cl}$ (heat in fume cupboard) → dissolve residue, filter sand → evaporate/crystallise $\ce{NaCl}$.
- Ethanol + water: fractional distillation.
- $\ce{CaCO3}$ + $\ce{Ca(HCO3)2}$ solution: filter.

### JAMB Traps
- Sublimation only for $\ce{NH4Cl}$, $\ce{I2}$, camphor, naphthalene, benzoic acid, $\ce{AlCl3}$. $\ce{NaCl}$ and sugar do NOT sublime.
- Filtration separates **insoluble**, not soluble solids.
- Condenser water enters **bottom**, leaves top (opposite = trap).
- Rf has no units and is always $\le 1$.

```diagram
[
  {"type": "apparatus_diagram", "x": 80, "y": 60, "w": 380, "h": 320, "apparatus": "simple_distillation", "label": "Simple distillation: flask + condenser", "parts": ["heat", "thermometer at side-arm", "water in (bottom)", "distillate"]},
  {"type": "table_grid", "x": 500, "y": 60, "w": 420, "h": 320, "title": "Method vs property", "headers": ["Mixture", "Method"], "cells": [["sand + water", "filtration"], ["NaCl + water", "evaporation"], ["oil + water", "separating funnel"], ["ink dyes", "chromatography"]]},
  {"type": "arrow", "x1": 460, "y1": 220, "x2": 495, "y2": 220, "label": "select by property"}
]
```

## Quiz

### Section A — JAMB MCQ
**Q1.** A mixture of iodine and sodium chloride can best be separated by:
A. Filtration B. Sublimation C. Evaporation D. Distillation
Answer: B — $\ce{I2}$ sublimes; $\ce{NaCl}$ does not.

**Q2.** The filtrate obtained after filtering sand–water is:
A. sand B. clear water C. colloid D. residue
Answer: B

**Q3.** In paper chromatography, a pure substance gives:
A. two spots B. one spot C. no spot D. Rf > 1
Answer: B

**Q4.** A chromatogram spot travelled 4 cm while solvent front travelled 10 cm. Rf is:
A. 0.4 B. 2.5 C. 4.0 D. 40
Answer: A — $4/10=0.40$.

**Q5.** Water enters a Liebig condenser at the:
A. top B. bottom C. side-arm D. receiver
Answer: B — ensures jacket stays full.

**Q6.** To obtain pure salt from seawater with heat-sensitive impurities, prefer:
A. strong evaporation to dryness B. crystallisation C. sublimation D. magnetism
Answer: B

### Section B — WAEC Step Check
**S1. Balancing check.** Balance: $\ce{NH4Cl(s) ->[heat] NH3(g) + HCl(g)}$.
Expected steps: [M1] count N,H,Cl both sides (1:1:1 → 1+1 products balance), [M2] confirm already balanced 1:1:1, [M3] add state symbols and heat arrow.
Answer: already balanced as written.

**S2. Calculation steps.** Spot A = 2.5 cm, spot B = 7.5 cm, front = 10.0 cm. Calculate both Rf values.
Expected: [M1] $Rf_A = 2.5/10.0$, [M2] $=0.25$, [M3] $Rf_B = 7.5/10.0 = 0.75$, [M4] both unitless and $\le 1$.

### Section C — Fill in the Blank
**F1.** The ratio of distance moved by a dye spot to distance moved by solvent front is called the ______ value.
Answer: Rf / retention factor
