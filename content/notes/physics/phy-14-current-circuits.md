---
topic_id: phy-14-current-circuits
title: Current, Resistance and Circuits
formulas:
  - "I = Q/t, V = IR"
  - "R = \\rho L/A"
  - "P = IV = I^2R = V^2/R, E = Pt"
  - "EMF: E = I(R+r), V_{term} = E - Ir"
objectives:
  - Apply Ohm's law and resistivity to wire problems
  - Solve series/parallel resistors with divider reasoning
  - Use EMF, internal resistance and terminal voltage
  - Compute electrical power, energy and fuse costs
---

## Detailed Notes (620 words)

**Current.** $I=Q/t$ (ampere A = C/s). Conventional + to −; electrons opposite. Drift slow, signal $\approx c$. EMF (volts) energy per coulomb supplied; terminal pd $<$ EMF when delivering (internal drop).

**Resistance.** $V=IR$ (Ohm's law for ohmic: constant $T$; $I$-$V$ straight). $R=\rho L/A$ ($\rho$ resistivity $\Omega m$; copper $1.7e{-8}$). Longer/thinner hotter = larger $R$. Non-ohmic: filament (rises), diode (one-way), thermistor NTC falls with $T$, LDR falls with light. Colour code: $BBROYGBVG$ $0$–$8$ + gold $\pm5\%$.

**Networks.** Series $R=R_1+R_2$ (I same, V splits proportionally). Parallel $1/R=1/R_1+1/R_2$ (V same, I splits inversely). Two equal parallel $=R/2$. Voltage divider $V_1=V\cdot R_1/(R_1+R_2)$ — fastest JAMB route. Short circuit zero $R$ takes all current.

**Cells.** Series aiding $E_{tot}=nE$, $r_{tot}=nr$; opposing subtract. Parallel same $E$ capacity up. $E=I(R+r)$, terminal $V=E-Ir$. Lost volts $=Ir$. Max power when $R=r$ (matching). Wheatstone $R_1/R_2=R_3/R_4$ null; metre bridge $R=S\cdot l_1/l_2$; potentiometer compares EMF $E_1/E_2=l_1/l_2$ no current drawn (accurate vs voltmeter).

**Power/heating.** $P=IV=I^{2}R=V^{2}/R$ (W), $E=Pt=QV$ (J). Mains $220$–$240\,V$; fuse rating just above normal $I=P/V$. kWh billing $=$ units: cost $=$ kWh $\times$ tariff. Heating: fuse melts, filament glows, kettle $P$ high. Ammeter series low $R$, voltmeter parallel high $R$ (ideal $\infty$), galvanometer + shunt ammeter / multiplier voltmeter.

**Bridge and potentiometer exams.** Metre bridge null at $l$: $R/S=l/(100-l)$. Jockey light touch, thick copper strip negligible $R$. Potentiometer $E\propto l$ at null no current, so accurate; compare $E_1/E_2=l_1/l_2$, internal $r=R(l_1-l_2)/l_2$. Voltmeter draws current so reads low — state this for explain questions. Shunt $S=IG/(I-IG)$ parallel; multiplier $M=V/IG-G$ series.

**Heating and billing numbers.** $E$ joules ÷$3.6e6$ = kWh. 2 kW iron 30 min = 1 kWh. Fuse 5 A for lighting, 13 A ring mains; choose next above $P/V$ (e.g. 1000 W/240 V≈4.2 A → 5 A). Wire $R$ doubles if length doubles; halves if area doubles. Copper low $\rho$, nichrome high for elements ($\approx100\times$ copper), tungsten high melting-point filament in inert gas.

**Kirchhoff quick solve.** Junction $\Sigma I_{in}=\Sigma I_{out}$; loop $\Sigma E=\Sigma IR$ with sign (traverse + to − voltage drop). Two-loop WAEC: label currents, write two loops + junction, solve simultaneous. Shorted resistor ($R$ bypassed by wire) carries zero — redraw without it.

**Two-cell exam.** Series aiding E1+E2 r1+r2; opposing |E1-E2|. Parallel identical E same r/n. Short terminal V zero all drop inside. Open terminal V=E no drop. Load matching R=r max power E^2/4r. Potentiometer wire 1 m 10 ohm driver 2 V balances 60 cm gives 1.2 V unknown.

### Worked Example

$6\,V$ battery $r=1\,\Omega$ to $5\,\Omega$. Find $I$, terminal.
- $I=E/(R+r)=6/6=1\,A$ [2]
- $V=E-Ir=5\,V$ (=IR) [2]
- Power external $25/5=5\,W$ (or $I^{2}R$) [1]. Short $R=0$: $I=6\,A$.

Resistors $2\,\Omega+3\,\Omega$ parallel at $6\,V$: $R=1.2\,\Omega$, $I_{tot}=5\,A$ ($3A$ in 2Ω, $2A$ in 3Ω).

### JAMB Speed Tricks + Unit Traps
- Series mental add; parallel product/sum for two: $R_1R_2/(R_1+R_2)$.
- $P=V^{2}/R$ for parallel (same V): smaller $R$ brighter. $P=I^{2}R$ for series (same I): larger $R$ brighter.
- $kW\to W$ ×1000 before $I=P/V$.
- Internal $r$ in denominator always: $I=E/(R+r)$.
- Shunt small parallel extends ammeter; multiplier large series extends voltmeter.

```diagram
{"title": "Series-parallel + cell internal", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "circuit_node", "nodes": [{"id": "cell E,r", "x": 150, "y": 300}, {"id": "R=5ohm", "x": 500, "y": 300}, {"id": "voltmeter V", "x": 500, "y": 450}], "label": "E=I(R+r)"}, {"type": "arrow", "from": [150, 300], "to": [500, 300], "label": "I=1A"}]}
```

## Quiz
**JAMB MCQ**
1. Ohmic conductor: A. diode B. filament hot C. copper at const T D. gas — Answer: C.
2. $2\Omega$ series $3\Omega$: A. $1.2\Omega$ B. $5\Omega$ C. $6\Omega$ D. $0.6\Omega$ — Answer: B.
3. $2\Omega$ parallel $3\Omega$: A. $5\Omega$ B. $1.2\Omega$ C. $6\Omega$ D. $2.5\Omega$ — Answer: B.
4. $E=12V$, $r=2\Omega$, $R=4\Omega$, $I$: A. $6A$ B. $3A$ C. $2A$ D. $12A$ — Answer: C.
5. $240V$, $60W$ bulb $R$: A. $960\Omega$ B. $4\Omega$ C. $14400\Omega$ D. $240\Omega$ — Answer: A ($V^{2}/P$).
6. Ammeter connected: A. parallel high R B. series low R C. parallel low D. series high — Answer: B.
**WAEC Step Check**
1. Wire $L=2m$, $A=0.5mm^{2}$, $\rho=2e{-7}$. Find $R$. Marking: $A=0.5e{-6}$ [1], $R=0.8\Omega$ [3].
2. $2kW$ heater $2h$ at ₦50/kWh. Cost? Marking: $E=4kWh$ [2], cost ₦200 [2].
**Fill Blank**
- Energy per coulomb supplied by cell is ______. Answer: e.m.f. (electromotive force).
