---
topic_id: phy-13-electrostatics-fields
title: Electrostatics, Fields and Capacitors
formulas:
  - "F = kQ_1Q_2/r^2, k = 9\\times10^9"
  - "E = F/q = kQ/r^2, V = kQ/r"
  - "W = qV, E = V/d"
  - "C = Q/V, C = \\varepsilon A/d, U = \\tfrac{1}{2}QV"
objectives:
  - State Coulomb's law and compute force/field
  - Sketch field lines and inequipotentials
  - Apply V=W/q and uniform field E=V/d
  - Solve series/parallel capacitors and stored energy
---

## Detailed Notes (600 words)

**Charge.** Two kinds +/−; like repels. Unit coulomb C; elementary $e=1.6\times10^{-19}\,C$. Conductors (metals) free electrons; insulators hold. Charging: friction, contact, induction (earth). Gold-leaf electroscope detects/tests sign.

**Coulomb.** $F=kQ_1Q_2/r^{2}$, $k=1/4\pi\varepsilon_0=9\times10^{9}\,\mathrm{N\,m^{2}C^{-2}}$. Like gravity inverse-square but far stronger, attractive/repulsive. $r$ in metres, $Q$ in coulombs ($\mu C\times10^{-6}$, $nC\times10^{-9}$). Medium reduces by $\varepsilon_r$.

**Field.** $E=F/q$ ($\mathrm{N\,C^{-1}}$ or $\mathrm{V\,m^{-1}}$), vector from + to −. Point charge $E=kQ/r^{2}$. Uniform between parallel plates $E=V/d$ constant, lines straight parallel. Potential $V=W/q$ (volt, scalar) $=kQ/r$ for point. Equipotentials ⊥ field lines; no work moving along them. Relation $E=-dV/dx$.

**Capacitor.** Stores $Q=CV$. Parallel plate $C=\varepsilon A/d$ ($\varepsilon=\varepsilon_0\varepsilon_r$, $\varepsilon_0=8.85\times10^{-12}$). Series $1/C=1/C_1+1/C_2$ (Q same, V splits); parallel $C=C_1+C_2$ (V same, Q splits). Energy $U=\tfrac12 QV=\tfrac12 CV^{2}=\tfrac12 Q^{2}/C$. Uses: smoothing, tuning, flash, power factor. Dielectric raises $C$.

**Lightning/uses.** Sharp points discharge (action of points); hollow conductor shields (Faraday cage, car safe); Van de Graaff, photocopier, spray painting use fields.

**Field sketches for marks.** Isolated +: radial outward; −: inward; dipole N→S curves; like charges repel pattern with null mid; uniform plates parallel equally spaced +→−; charge on sharp point denser lines. Equipotentials circles around point, straight parallel between plates. State lines never cross, density = strength. JAMB often asks direction at midpoint: field toward −, away from +; zero at mid of equal likes? Actually equal likes cancel mid.

**Lightning and shielding uses.** Tall building spike + thick copper earth wire conducts strike safely. Aircraft/car occupants safe (Faraday cage, charge resides outside). Electrostatic paint spray: droplets same charge repel to uniform coat, earthed body attracts. Photocopier drum charge + toner. Dust precipitator. Hazards: sparks in fuel vapour, static on clothes — earth straps.

**Capacitor networks drill.** $Q$ same series so $V_1/V_2=C_2/C_1$ (smaller $C$ larger $V$ — breakdown risk). Energy halves when charged capacitor shares with identical uncharged ($U$ loss as spark/heat). With dielectric inserted isolated $Q$ const: $C$ up, $V$ down, $U$ down; with battery $V$ const: $C$ up, $Q$ up, $U$ up. State condition to earn WAEC explanation marks.

**Millikan and eV.** Oil drop qE=mg balances to find e. Cathode rays e/m=1.76e11 C/kg deflect by E and B. Energy eV: 1 eV=1.6e-19 J; 5000 V accelerates electron to 8e-16 J velocity sqrt(2eV/m) about 4.2e7 m/s. Keep qV sign: positive gains KE moving down potential.

**Series charge equal.** Two caps 2 and 3 uF 10 V share 10 V inverse: V1=6 V V2=4 V Q=12 uC each. Parallel both 10 V Q sum. Breakdown watch smaller cap.

### Worked Example

$Q_1=2\,\mu C$, $Q_2=3\,\mu C$, $r=0.3\,m$. Find $F$.
- $F=9e9\times2e{-6}\times3e{-6}/0.09$ [2]
- Numerator $54e{-3}=5.4e{-2}$; $/0.09=0.6\,N$ repulsion [2]
- $E$ at $Q_2$ due $Q_1$: $F/q=0.6/3e{-6}=2\times10^{5}\,N/C$ [1].

Capacitors $2\,\mu F+3\,\mu F$ parallel at $10\,V$: $C=5\,\mu F$, $Q=50\,\mu C$, $U=250\,\mu J$.

### JAMB Speed Tricks + Unit Traps
- $\mu C\to\times10^{-6}$; forget = $10^{12}$ error. Keep powers of 10 separate.
- Double $r$ → $F/4$; halve $r$ → $4F$.
- Series $C$ < smallest; parallel sum. Two equal $C$ series $=C/2$, parallel $=2C$.
- $E=V/d$: $d$ in metres ($mm$ ÷1000).
- Electron volt $1.6e{-19}J$ for $W=qV$ with $e$.

```diagram
{"title": "Point charge field + plates", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "circle", "cx": 250, "cy": 300, "r": 40, "label": "+Q"}, {"type": "arrow", "from": [290, 300], "to": [450, 300], "label": "E=kQ/r^2 outward"}, {"type": "box", "x": 600, "y": 150, "w": 250, "h": 300, "label": "parallel plates E=V/d"}]}
```

## Quiz
**JAMB MCQ**
1. $F$ when $r$ doubled: A. $2F$ B. $F/2$ C. $F/4$ D. $4F$ — Answer: C.
2. Unit of $E$: A. V B. N/C C. C D. J — Answer: B.
3. $C=10\,\mu F$, $V=5\,V$, $Q$: A. $50\,\mu C$ B. $2\,\mu C$ C. $50\,C$ D. $15\,\mu C$ — Answer: A.
4. $2\,\mu F$ series $2\,\mu F$: A. $4\,\mu F$ B. $1\,\mu F$ C. $2\,\mu F$ D. $0.5\,\mu F$ — Answer: B.
5. Field lines go: A. − to + B. + to − C. circular D. along equipotential — Answer: B.
6. $E=100\,V/m$, $d=0.02\,m$, $V$: A. $2\,V$ B. $5000\,V$ C. $0.0002\,V$ D. $102\,V$ — Answer: A.
**WAEC Step Check**
1. Two $4\,\mu F$ parallel + $2\,\mu F$ series with combo. Find total. Marking: parallel $8\,\mu F$ [1], series $1/C=1/8+1/2=5/8$ [2], $C=1.6\,\mu F$ [1].
2. Define volt + compute work $2\,nC$ through $12\,V$. Marking: $V=J/C$ [1], $W=24\,nJ=2.4e{-8}J$ [3].
**Fill Blank**
- Capacitance unit is the ______. Answer: farad (F).
