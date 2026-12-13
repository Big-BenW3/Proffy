---
topic_id: phy-09-gas-laws-vapours
title: Gas Laws, Kinetic Theory and Vapours
formulas:
  - "P_1V_1 = P_2V_2 \\; (Boyle, constant T)"
  - "V_1/T_1 = V_2/T_2 \\; (Charles, constant P)"
  - "P_1/T_1 = P_2/T_2 \\; (Pressure law)"
  - "PV/T = constant, PV = nRT"
objectives:
  - State Boyle, Charles, pressure laws with graphs
  - Convert to Kelvin before any gas calculation
  - Apply general gas law PV/T and mole equation
  - Distinguish saturated/unsaturated vapours, humidity, dew point
---

## Detailed Notes (570 words)

**Laws.** Boyle (T const): $P\propto1/V$, $P_1V_1=P_2V_2$; graph $P$-$V$ hyperbola, $P$-$1/V$ straight through origin. Charles (P const): $V\propto T$, $V_1/T_1=V_2/T_2$; zero at $-273^{\circ}C$ absolute zero. Pressure law (V const): $P\propto T$. Combined $P_1V_1/T_1=P_2V_2/T_2$ solves most JAMB (standard $STP$: $0^{\circ}C=273K$, $760\,mmHg$). Ideal $PV=nRT$ ($R=8.31\,J/mol\,K$). $T$ MUST be kelvin — top trap.

**Kinetic theory.** Gas of elastic point molecules in random motion: pressure from wall collisions $P=\tfrac13\rho\overline{c^{2}}$. Temperature $\propto$ mean KE $\tfrac12 m\overline{c^{2}}=\tfrac32 kT$. Heating raises speed/KE; compressing raises collision rate. Assumptions: negligible volume, no attraction, elastic collisions, random motion. Real gases deviate high $P$/low $T$.

**Vapours.** Vapour = gas below critical T (liquefiable by compression). Saturated vapour in equilibrium with own liquid (max density at that T, pressure = saturated vapour pressure SVP, depends on T only, not volume). Unsaturated obeys gas laws, no liquid present. Heating unsaturated → stays unsaturated; compressing/cooling may saturate (mist, dew).

**Humidity.** Relative humidity $= $ (present vapour density)/(saturated density at same T) $\times100\%$ $=$ SVP ratio. Hygrometer (wet/dry bulb): large depression = dry air. Dew point $T$ where vapour saturates on cooling; mist/fog when cooled below. Boiling when SVP $=$ external $P$ (vacuum lowers boiling, pressure cooker raises). Evaporation cooling (sweat, fridge) vs boiling bulk+surface at fixed T.

**Mole and STP numbers.** $1\,mol=6.02\times10^{23}$ molecules, $22.4\,dm^{3}$ at STP ($0^{\circ}C$, $760\,mmHg$). $PV=nRT$ gives $n$ moles; mass $m=nM$ ($M$ molar mass g/mol). Density from $PM= \rho RT$ — useful for unknown gas. Dalton partial pressures sum to total; mole fraction × total = partial.

**Graphs and kinetic uses.** $P$-$V$ isotherms higher $T$ further from origin. $V$-$T$ straight extrapolates to $-273^{\circ}C$ absolute zero — lowest $KE$ zero, volume zero ideal. Pressure cooker raises boiling by raising $P$; high altitude lowers boiling (Everest $\approx71^{\circ}C$) so food slow. Refrigerator evaporates volatile liquid absorbing latent heat, compressor re-liquefies outside. Sweating, ether cooling, clay pot cooling all evaporation.

**Humidity calculation.** $RH$ = (mass present)/(mass saturated at same $T$)×100%. Dry/wet bulb tables: larger depression → drier. Dew forms when night cooling hits dew point; fog is cloud at ground. Saturated vapour pressure table given in WAEC — read at dry-bulb $T$. If $RH=60\%$, air holds 0.6 of max; further cooling saturates.

**Gas calc checklist.** List P1 V1 T1 P2 V2 T2 with units: P same units both sides (mmHg or Pa), V same (cm3 or L), T kelvin only. Cross-multiply P1V1T2=P2V2T1. If one constant cancel it. Moles n=m/M; R=8.31. Boltzmann k=R/NA. STP molar volume 22.4 L for quick n=V/22.4.

### Worked Example

Gas $300\,cm^{3}$ at $27^{\circ}C$, $750\,mmHg$ to $STP$? Find $V_2$.
- $T_1=300K$, $T_2=273K$, $P_2=760$ [1 mark conversion]
- $V_2=P_1V_1T_2/(P_2T_1)$ [1]
- $=750\times300\times273/(760\times300)=269.4\,cm^{3}$ [2]
- Unit $cm^{3}$ [1]. Trick: if $T$ left in $^{\circ}C$, $27/0$ absurd — always +273.

### JAMB Speed Tricks + Unit Traps
- $T_K=T_C+273$ first line, always.
- $P$-$V$ doubling/halving inverse: $P\times2\to V/2$.
- STP $273K/760mmHg$; NTP same. $1\,dm^{3}=1L=1000\,cm^{3}$.
- SVP depends on $T$ only — volume change no effect once saturated (some condenses).
- Trap: $^{\circ}C$ graph intercepts $-273$; K graph through origin.

```diagram
{"title": "Boyle and Charles graphs", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [100, 500], "x_end": [450, 500], "y_end": [100, 100], "label": "V vs P hyperbola"}, {"type": "axes", "origin": [550, 500], "x_end": [950, 500], "y_end": [550, 100], "label": "V vs T linear to -273C"}, {"type": "arrow", "from": [600, 400], "to": [850, 250], "label": "Charles V prop T(K)"}]}
```

## Quiz
**JAMB MCQ**
1. Boyle holds at constant: A. P B. T C. V D. n only — Answer: B.
2. $P=2\,atm$, $V=10L$ to $P=5\,atm$ (T const), $V$: A. $4\,L$ B. $25\,L$ C. $20\,L$ D. $50\,L$ — Answer: A.
3. $V=300\,mL$ at $300K$ to $600K$ (P const): A. $150\,mL$ B. $600\,mL$ C. $300\,mL$ D. $900\,mL$ — Answer: B.
4. Absolute zero: A. $0K$ B. $0^{\circ}C$ C. $32^{\circ}F$ D. $100K$ — Answer: A ($-273^{\circ}C$).
5. SVP depends on: A. volume B. temperature only C. mass D. container — Answer: B.
6. Boiling occurs when: A. SVP = external P B. SVP = 0 C. evaporation stops D. $T=100^{\circ}C$ always — Answer: A.
**WAEC Step Check**
1. $500\,cm^{3}$ at $20^{\circ}C$ heated to $80^{\circ}C$ (P const). New $V$? Marking: K conversion 293/353 [1], $V_2=602.4\,cm^{3}$ [3].
2. Distinguish saturated vs unsaturated vapour (4 points). Marking: equilibrium/liquid present [1], obeys gas laws or not [1], SVP behaviour [1], cooling effect [1].
**Fill Blank**
- SI unit of amount of substance is the ______. Answer: mole (mol).
