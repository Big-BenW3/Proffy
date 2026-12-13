---
topic_id: phy-08-temperature-expansion
title: Temperature, Heat and Thermal Expansion
formulas:
  - "C/100 = (F-32)/180 = (K-273)/100"
  - "\\Delta L = \\alpha L_0\\Delta\\theta"
  - "Q = mc\\Delta\\theta, Q = mL"
  - "C = mc, c = Q/m\\Delta\\theta"
objectives:
  - Convert Celsius, Fahrenheit, Kelvin scales
  - Distinguish heat, temperature and heat capacity
  - Apply linear, area, volume expansion with bimetal uses
  - Solve calorimetry Q=mcΔθ and latent heat problems
---

## Detailed Notes (590 words)

**Heat vs temperature.** Heat energy in transit (joule, J) flows hot→cold. Temperature degree of hotness ($\mathrm{^{\circ}C}$, K; SI kelvin). Thermometer uses thermometric property: mercury expansion, resistance, emf, gas pressure. Fixed points: ice $0^{\circ}C/273K/32^{\circ}F$, steam $100^{\circ}C/373K/212^{\circ}F$. Conversion: $T_K = T_C+273$, $F=1.8C+32$. Scale formula $C/100=(F-32)/180=(K-273)/100$.

**Heat capacity.** Specific heat $c=Q/m\Delta\theta$ ($\mathrm{J\,kg^{-1}K^{-1}}$): water $4200$ high (regulates climate, coolant). Heat capacity $C=mc$ (J/K). Latent heat $L=Q/m$ at constant $T$: fusion ice $3.34\times10^{5}\,J/kg$, vaporisation steam $2.26\times10^{6}\,J/kg$. Heating curve flat at melting/boiling (potential energy breaks bonds, KE/T constant). Cooling curve same reversed; regelation, impurity lowers melting, pressure raises boiling.

**Calorimetry.** $Q=mc\Delta\theta$ sensible, $Q=mL$ latent. Mixture: heat lost $=$ heat gained (isolated). Method of mixtures problem: hot metal + cold water + calorimeter ($C_{cal}$ often given). Always to equilibrium $T_f$.

**Expansion.** Solids: $\Delta L=\alpha L_0\Delta\theta$ ($\alpha$ linear expansivity $\mathrm{K^{-1}}$; steel $1.2\times10^{-5}$). Area $\beta=2\alpha$, volume $\gamma=3\alpha$. Liquids expand more; anomalous water contracts $0$–$4^{\circ}C$, max density at $4^{\circ}C$ (ponds freeze top). Gases expand most. Applications: bimetallic strip bends (thermostat, fire alarm), riveting, tyre pressure rise, railway gaps, balance wheel. Disadvantage: buckling, jamming.

**Transfer (preview).** Conduction (solids, metals best), convection (fluids, land/sea breeze), radiation (infra-red, black best emitter/absorber, white/silver worst — vacuum flask). Leslie cube, greenhouse.

**Transfer and flask detail.** Conduction $Q/t=kA\Delta\theta/L$ (metals high $k$); convection currents hot rises (heater bottom, AC top, land/sea breeze day/night); radiation $E\propto T^{4}$ (Stefan) best from black, worst silver. Vacuum flask: vacuum stops conduction/convection, silver walls + cork stop radiation/conduction. Leslie cube experiment proves dull black radiates most.

**Thermometers and scales.** Liquid-in-glass narrow bore + thin bulb for sensitivity; clinical kink + $35$–$42^{\circ}C$ range; thermocouple wide $-200$–$1500^{\circ}C$ for furnaces; pyrometer radiation for Sun. Lower/upper fixed points ice/steam at $1\,atm$. Unmarked scale $T=100\times(X-X_0)/(X_{100}-X_0)$ — WAEC favourite with resistance/length values.

**Calorimetry traps.** Include calorimeter $C_{cal}=m_{cal}c$ if given (aluminium $900$, copper $400$). Convert $g\to kg$ ($c$ per kg). Equilibrium $T_f$ between hot and cold initial. Superheat steam $Q=mc\Delta T$ above $100^{\circ}C$ uses $c_{steam}\approx2000$. Ice below $0^{\circ}C$ uses $2100$. Keep phases separate: warm ice → melt → warm water → boil → superheat.

**Bimetal numbers.** Brass alpha 19e-6, invar 1e-6, gap bends to invar on heating. Thermostat breaks circuit at set T, fire alarm closes. Railway 25 m steel 30 K rise expands 9 mm gap needed. Concrete-steel alphas matched about 12e-6 so reinforced together. Tyre pressure rises about 1 psi per 5 degC.

**Fixed-point example.** Resistance 2 ohm ice 6 ohm steam 4 ohm unknown gives 50 degC by (4-2)/(6-2)*100. Always subtract ice offset first. Kelvin shift adds 273 only absolute.

### Worked Example

$0.5\,kg$ iron ($c=450$) at $100^{\circ}C$ into $1\,kg$ water $20^{\circ}C$. Find $T_f$ (ignore cal).
- Lost $=$ gained: $0.5\times450(100-T_f)=1\times4200(T_f-20)$ [2]
- $225(100-T_f)=4200(T_f-20)$ [1]
- $22500-225T_f=4200T_f-84000$ → $4425T_f=106500$ → $T_f\approx24.1^{\circ}C$ [2]. WAEC marks for formula, substitution, answer + unit.

Expansion: $L_0=2\,m$, $\Delta\theta=50K$: $\Delta L=1.2e{-5}\times2\times50=1.2\,mm$.

### JAMB Speed Tricks + Unit Traps
- $m$ in kg, $\Delta\theta$ same in $^{\circ}C$ or K (difference). Do not add 273 for $\Delta$.
- $c_{water}=4200$ dominates: $T_f$ near water initial if masses comparable.
- $\gamma=3\alpha$: volume question ÷3 for linear.
- Bimetal bends toward lower-expansion side on heating (brass > invar, bends to invar).
- Trap: latent $T$ constant — $Q$ without $\Delta\theta$.

```diagram
{"title": "Heating curve and bimetal", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "axes", "origin": [100, 500], "x_end": [600, 500], "y_end": [100, 80], "label": "heat Q vs T"}, {"type": "arrow", "from": [100, 450], "to": [600, 150], "label": "slope=1/mc flats=mL"}, {"type": "box", "x": 650, "y": 300, "w": 250, "h": 60, "label": "bimetal bends on heating"}]}
```

## Quiz
**JAMB MCQ**
1. SI temperature unit: A. $^{\circ}C$ B. $^{\circ}F$ C. K D. cal — Answer: C.
2. $27^{\circ}C$ in K: A. $27\,K$ B. $300\,K$ C. $273\,K$ D. $246\,K$ — Answer: B.
3. High $c$ means: A. heats fast B. resists T change C. low capacity D. melts fast — Answer: B.
4. $\alpha=2e{-5}$, $L=1\,m$, $\Delta T=100K$, $\Delta L$: A. $2\,mm$ B. $0.2\,mm$ C. $20\,mm$ D. $2\,cm$ — Answer: A.
5. Flat heating curve due to: A. $mc\Delta T$ B. latent heat C. expansion D. conduction — Answer: B.
6. Bimetal bends to: A. higher α side B. lower α side C. straight D. melts — Answer: B.
**WAEC Step Check**
1. How much heat to melt $2\,kg$ ice at $0^{\circ}C$ ($L=3.34e5$)? Marking: $Q=mL$ [1], $=668000\,J$ [2], $T$ constant stated [1].
2. Explain anomalous water + lake freezing. Marking: max density $4^{\circ}C$ [1], colder rises/ice floats [1], insulates below [1], $0^{\circ}C$ surface [1].
**Fill Blank**
- Heat required to change $1\,kg$ without temperature change is ______ heat. Answer: latent (specific latent).
