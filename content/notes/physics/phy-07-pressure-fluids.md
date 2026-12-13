---
topic_id: phy-07-pressure-fluids
title: Pressure, Fluids and Archimedes
formulas:
  - "P = F/A"
  - "P = \\rho gh"
  - "P_{atm} \\approx 1.0\\times10^5 Pa = 76 cmHg"
  - "Upthrust = \\rho V g, Law: loss in weight = weight of displaced fluid"
objectives:
  - Compute solid pressure and hydraulic press transmission
  - Apply liquid pressure rho-g-h to manometers and dams
  - State Pascal and Archimedes principles with floating condition
  - Solve density by displacement and hydrometer reasoning
---

## Detailed Notes (560 words)

**Pressure definition.** $P=F/A$ (pascal $\mathrm{Pa=N\,m^{-2}}$). Solid: sharp knife small $A$ large $P$; wide foundations, skis reduce $P$. Gas pressure from molecular collisions.

**Pascal's law.** Pressure applied to enclosed fluid transmitted undiminished: hydraulic press $F_1/A_1=F_2/A_2$, force multiplied by area ratio. Brake, jack, lift use oil. WAEC numerical: small piston $0.01\,m^{2}$, $100\,N$ → large $0.5\,m^{2}$ gives $5000\,N$.

**Liquid pressure.** $P=\rho gh$, same at same horizontal level, increases with depth $h$, independent of vessel shape. Dam thicker at bottom; diver feels $\approx1\,atm$ per $10\,m$ water. Total $P=P_{atm}+\rho gh$. Mercury barometer $P_{atm}=\rho gh$: $76\,cmHg\approx1.013\times10^{5}\,Pa$. Manometer $P_{gas}=P_{atm}\pm\rho gh$ (+ if gas side higher).

**Atmospheric.** Decreases with altitude; aneroid/fortin barometer. Siphon, drinking straw, syringe rely on $P_{atm}$. Vacuum no pressure.

**Upthrust/Archimedes.** Immersed body loses weight $=$ weight of displaced fluid: $U=\rho_{fluid}Vg$ ($V$ submerged volume). Law of flotation: floating when weight $=$ upthrust, $\rho_{body}<\rho_{fluid}$ average; fraction submerged $=\rho_{body}/\rho_{fluid}$. Iceberg $90\%$ under water. Hydrometer floats higher in denser liquid; scale reads density directly. Submarine/lactometer, hot-air balloon same principle in air (small).

Relative density $RD=\rho_{sub}/\rho_{water}=$ weight in air/(weight in air − weight in water) $=$ weight loss in water ratio.

**Manometer and siphon reasoning.** U-tube difference $h$: $P_{gas}=P_{atm}\pm\rho gh$ (+ if gas pushes higher, − if atmosphere pushes). Siphon works by $P_{atm}$ pushing liquid up short limb once primed; fails in vacuum and if long limb rise >10 m water (~barometer limit). Hydraulic jack oil incompressibility transmits $F$; effort small distance large, load large force small distance (work conserved $F_1d_1=F_2d_2$).

**Floating fractions and hydrometer.** Fraction submerged = $RD$ = $\rho_{body}/\rho_{fluid}$. Ship floats higher in sea ($\rho=1025$) than river (1000) — Plimsoll line marks. Hydrometer stem thinner = more sensitive ($\Delta h$ larger for same $\Delta\rho$). Ballast/submarine adjusts average density by flooding/expelling water. Hot-air balloon average (envelope+hot air) < cold air.

**Pressure units drill.** $1\,bar=10^{5}\,Pa$, $1\,mmHg=133\,Pa$, $1\,atm=101325\,Pa\approx10\,m$ water $\approx76\,cmHg$. Gauge pressure excludes $P_{atm}$; absolute adds it. Tyre/Diver absolute = gauge + atmosphere. JAMB sometimes gives gauge only — add $1.0\times10^{5}$ if asks absolute.

**Barometer numbers.** Mercury 76 cmHg =13600x9.8x0.76 about 101 kPa. Water barometer 10.3 m impractical. Aneroid evacuated box + spring portable. Fortin cistern adjusts zero. At altitude h pressure drops roughly 12 hPa per 100 m near sea level. Syringe, straw, lift pump all atmospheric push not suck.

**Upthrust numbers.** 100 cm3 in water lifts 1 N. Aluminium 2700 sinks 62 percent apparent? Actually loss 1000/2700=37 percent so apparent 63 percent. Ice 917 floats 8 percent above.

### Worked Example

Wood $0.6\,g/cm^{3}$ floats in water. Fraction submerged?
- Condition weight $=$ upthrust: $\rho_b Vg = \rho_w V_{sub}g$ [1]
- $V_{sub}/V=\rho_b/\rho_w$ [1]
- $=0.6/1.0=0.6$ [2] → 60% submerged. 
Hydraulic: $F_2=100\times0.2/0.01=2000\,N$ [marks: formula, subst, answer+unit].

### JAMB Speed Tricks + Unit Traps
- $A$ in $m^{2}$: $cm^{2}\to\times10^{-4}$. $P$ in Pa needs SI.
- $\rho gh$: $\rho$ in $kg/m^{3}$ ($water$ 1000, $Hg$ 13600), $h$ in m (cmHg → ÷100).
- $76\,cmHg = 10.3\,m$ water — same pressure, different $h$ due to $\rho$.
- Floating fraction shortcut = RD. RD $<1$ floats.
- Trap: upthrust $=$ loss, not apparent weight. Apparent $=$ true $-$ upthrust.

```diagram
{"title": "Hydraulic press and U-tube", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "box", "x": 150, "y": 350, "w": 100, "h": 100, "label": "A1 small F1"}, {"type": "box", "x": 600, "y": 300, "w": 200, "h": 150, "label": "A2 large F2"}, {"type": "arrow", "from": [300, 400], "to": [580, 400], "label": "P same oil"}]}
```

## Quiz
**JAMB MCQ**
1. Unit of pressure: A. N B. Pa C. J D. W — Answer: B.
2. $F=200\,N$, $A=0.5\,m^{2}$, $P$: A. $100\,Pa$ B. $400\,Pa$ C. $200\,Pa$ D. $4000\,Pa$ — Answer: B.
3. Dam thicker at base because: A. $P\propto h$ B. $P\propto A$ C. Pascal D. viscosity — Answer: A.
4. $P_{atm}$ equals: A. $76\,mmHg$ B. $76\,cmHg$ C. $7.6\,cmHg$ D. $760\,mHg$ — Answer: B.
5. Floating condition: A. weight > upthrust B. weight = upthrust C. density > fluid D. $V_{sub}=0$ — Answer: B.
6. Ice floats because: A. $RD>1$ B. $RD<1$ C. no upthrust D. surface tension only — Answer: B.
**WAEC Step Check**
1. Diver $10\,m$ in sea ($\rho=1025$, $g=10$, $P_{atm}=1.0e5$). Find total $P$. Marking: $P=\rho gh=102500\,Pa$ [2], total $=202500\,Pa\approx2.0\,atm$ [2].
2. Body $5\,N$ air, $3\,N$ water. Find RD. Marking: loss $=2\,N$ [1], $RD=5/2=2.5$ [2], sinks [1].
**Fill Blank**
- Pressure in liquids at same level is ______ in all directions. Answer: equal (same).
