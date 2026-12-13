---
topic_id: phy-06-work-energy-power
title: Work, Energy and Power
formulas:
  - "W = Fd\\cos\\theta"
  - "KE = \\tfrac{1}{2}mv^2, PE = mgh, EPE = \\tfrac{1}{2}ke^2"
  - "W = \\Delta KE, E_{mech} = KE + PE = constant"
  - "P = W/t = Fv, efficiency = output/input \\times 100\\%"
objectives:
  - Compute work with angle and zero-work condition
  - Distinguish KE, PE, elastic energy and interconversion
  - Apply conservation of mechanical energy to falls and swings
  - Solve power and efficiency (engines, pumps)
---

## Detailed Notes (560 words)

**Work.** $W = Fd\cos\theta$ (joule, J). Force in direction of displacement does work. $\theta=0$: $W=Fd$; $\theta=90^{\circ}$: zero (carrying load horizontally, centripetal force, normal force). Lifting at constant speed against gravity: $W=mgh$.

**Energy.** Capacity to do work. Kinetic $KE=\tfrac12 mv^{2}$ (motion). Potential $PE=mgh$ (position, datum arbitrary). Elastic $E=\tfrac12 ke^{2}$ / $\tfrac12 Fe$ (stretched spring, $k$ spring constant N/m). Chemical, heat, electrical, nuclear interconvert. Work-energy theorem: net work $=\Delta KE$.

**Conservation.** In isolated system/frictionless: $KE+PE=$ constant. Falling $h$: $mgh = \tfrac12 mv^{2}$ → $v=\sqrt{2gh}$ (mass cancels — hammer/feather same without air). Pendulum max speed at bottom $v=\sqrt{2gh}$ where $h$ vertical drop. With friction/air, mechanical loss $=$ heat: $mgh = \tfrac12 mv^{2}+W_{f}$.

**Power.** Rate $P=W/t$ (watt, W). For constant force/velocity $P=Fv$. $1\,hp \approx 746\,W$. kWh is energy: $1\,kWh=3.6\times10^{6}\,J$. Efficiency $\eta=$ useful output/input $\times100\%$; rest wasted as heat/sound. Machine $>100\%$ impossible (perpetual motion rejected).

**Springs/Hooke.** $F=ke$ within elastic limit; graph $F$-$e$ slope $=k$, area $=$ stored energy $\tfrac12 ke^{2}$. WAEC practical plots load vs extension.

**Springs and Hooke detail.** $F=ke$ linear to elastic limit; beyond yields permanent set. Two springs series $1/k=1/k_1+1/k_2$ (softer), parallel $k=k_1+k_2$ (stiffer). Oscillation $T=2\pi\sqrt{m/k}$ occasionally asked. Plot $F$-$e$: slope $k$, area stored energy. WAEC practical load-extension: hang masses, read pointer, find $k$ from slope, unknown mass from extension.

**Efficiency and machines.** Inclined plane $MA=1/\sin\theta$, $VR$ same frictionless; efficiency $=MA/VR$. Pump/motor problems: useful $mgh$ or $Fs$ over time. If pump lifts $Q$ litres/min ($1\,L=1\,kg$ water), mass rate $\dot m$ gives $P=\dot mgh/\eta$. Always $\eta<1$; percentage ×100. JAMB often gives $80\%$ → divide by 0.8 for input.

**Unit traps.** $e$ metres for $k=F/e$ N/m; $cm\to m$ ÷100. $P$ watts ($J/s$); $kW$ ×1000. $mgh$ needs $m$ kg, $h$ m. $v$ m/s for $KE$. Work zero cases: uniform circular motion, normal force on level motion, static hold — write zero without calculation.

**kWh billing shortcut.** Units = kW times hours. 100 W bulb 10 h =1 kWh. If tariff N75/kWh, cost N75. Heater 1.5 kW 2 h =3 kWh. Fuse must exceed P/V: 2000 W/200 V=10 A so use 13 A. Element power V^2/R means 110 V appliance on 220 V gives 4x power and burns.

**Pump rate.** Litres per minute to kg/s divide 60. 600 L/min 10 m head needs 981 W ideal. Divide efficiency 0.75 gives 1308 W input. Quote output/input separately.

State datum for PE and zero-work perpendicular cases explicitly for theory marks.

### Worked Example

Pump lifts $200\,kg$ water $10\,m$ in $5\,s$, $\eta=80\%$, $g=10$.
- Useful $W=mgh=200\times10\times10=20000\,J$ [1]
- Output $P=20000/5=4000\,W$ [1]
- Input $P=4000/0.8=5000\,W$ [2]
- Energy per min $=5000\times60=3.0\times10^{5}\,J$ [1]. Trap: divide by efficiency, not multiply.

Drop $2\,kg$ from $20\,m$: $v=\sqrt{2\times10\times20}=20\,m/s$, $KE=400\,J$.

### JAMB Speed Tricks + Unit Traps
- $v=\sqrt{20h}$ ($g=10$) shortcut: $h=5\to10\,m/s$; $h=20\to20\,m/s$.
- $P=Fv$: $F$ in N, $v$ in m/s → W. Convert $km/h$ ÷3.6.
- Zero work cases: $90^{\circ}$, circular orbit, static hold — answer 0 fast.
- Efficiency $<100\%$; if calc $>100\%$, swapped input/output.
- kWh→J ×$3.6\times10^{6}$.

```diagram
{"title": "Energy conversion falling mass", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "box", "x": 200, "y": 100, "w": 120, "h": 80, "label": "PE=mgh top"}, {"type": "arrow", "from": [260, 180], "to": [260, 420], "label": "fall h"}, {"type": "box", "x": 200, "y": 420, "w": 120, "h": 80, "label": "KE=1/2mv^2 bottom"}]}
```

## Quiz
**JAMB MCQ**
1. Work when $F\perp d$: A. $Fd$ B. zero C. $F/d$ D. max — Answer: B.
2. $2\,kg$, $v=10\,m/s$, KE: A. $20\,J$ B. $100\,J$ C. $200\,J$ D. $10\,J$ — Answer: B ($\tfrac12*2*100$).
3. $P=100\,W$ for $10\,s$, $W$: A. $10\,J$ B. $1000\,J$ C. $10\,W$ D. $1\,kWh$ — Answer: B.
4. Efficiency $60\%$, input $500\,J$, output: A. $833\,J$ B. $300\,J$ C. $500\,J$ D. $30\,J$ — Answer: B.
5. $1\,kWh$: A. $3600\,J$ B. $3.6\times10^{6}\,J$ C. $1000\,W$ D. $746\,J$ — Answer: B.
6. $F=ke$ area gives: A. $k$ B. elastic energy C. power D. momentum — Answer: B.
**WAEC Step Check**
1. $5\,kg$ drops $10\,m$, hits $v=12\,m/s$ ($g=10$). Find energy lost. Marking: $PE=500\,J$ [1], $KE=360\,J$ [1], loss $=140\,J$ heat [2].
2. Engine $P=2\,kW$ pulls at $10\,m/s$. Find force. Marking: $P=Fv$ [1], $F=2000/10=200\,N$ [2], direction with motion [1].
**Fill Blank**
- SI unit of power is the ______. Answer: watt (W).
