---
topic_id: mth-trigonometry-bearings
title: Trigonometry, Elevation and Bearings
jamb_objectives:
  - Apply SOHCAHTOA, sine/cosine rules and solve elevation/depression and bearing problems
  - Evaluate trig ratios of standard angles and solve trig equations
waec_objectives:
  - Use trigonometric ratios and rules to solve triangles
  - Solve angle of elevation/depression and three-figure bearing problems
exam_weight: high
---

# Trigonometry, Elevation and Bearings

## 1. Canonical definition
For right-angled triangle with angle $\theta$: $\sin\theta = \frac{\text{opp}}{\text{hyp}}$, $\cos\theta = \frac{\text{adj}}{\text{hyp}}$, $\tan\theta = \frac{\text{opp}}{\text{adj}}$ (SOHCAHTOA). For any triangle: sine rule $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$; cosine rule $c^2 = a^2+b^2-2ab\cos C$; area $= \frac{1}{2}ab\sin C$. **Angle of elevation** is measured up from horizontal; **depression** down from horizontal. **Bearings** are measured clockwise from North as three figures (e.g. $060^\circ$).

## 2. Key rules and formulas
- **Standard ratios:** $\sin30 = 1/2$, $\cos30 = \sqrt{3}/2$, $\tan30 = 1/\sqrt{3}$; $\sin45 = \cos45 = 1/\sqrt{2}$, $\tan45 = 1$; $\sin60 = \sqrt{3}/2$, $\cos60 = 1/2$, $\tan60 = \sqrt{3}$.
- **Sine rule:** use when given ASA/AAS or SSA (ambiguous case: two possible triangles if opp side shorter than hyp side).
- **Cosine rule:** use for SSS (find angle) or SAS (find side). Rearranged: $\cos C = \frac{a^2+b^2-c^2}{2ab}$.
- **Elevation/depression:** depression from A to B $=$ elevation from B to A (alternate angles, parallel horizontals). Draw right triangle with vertical/horizontal legs.
- **Bearings:** back bearing $=$ forward $\pm 180^\circ$ (add if $<180$, subtract if $>180$). Sketch North lines at both points.
- **Trig equations:** e.g. $\sin x = 1/2 \Rightarrow x = 30^\circ, 150^\circ$ in $0-360$. CAST/ASTC quadrant signs.

## 3. Worked example (WAEC method)
**Q:** From a point 40 m from a tower foot, elevation of top is $30^\circ$. Find height. (b) Bearing of B from A is $070^\circ$. Find bearing of A from B.

**Solution:** (a) $\tan30 = h/40$ [M1]. $h = 40 \times 1/\sqrt{3} = 40/\sqrt{3} = \frac{40\sqrt{3}}{3} \approx 23.1$ m [M1, A1]. (b) Back bearing $= 070 + 180 = 250^\circ$ [M1, A1]. WAEC: M1 diagram with right angle + horizontal, M1 trig substitution, A1 value; bearing M1 for $\pm180$.

## 4. Three common JAMB distractor traps
1. **Bearing format:** answer $70^\circ$ offered instead of $070^\circ$. JAMB/WAEC require three figures.
2. **Sine vs cosine rule choice:** SSA with included side confusion — if two sides + included angle, use cosine; two angles + a side, use sine. Wrong rule gives listed distractor.
3. **Elevation/depression swap:** height/adjacent mix: $\tan$ vs $\cot$. Label opp/adj from the angle's vertex, not the tower top.

## 5. Quick revision checklist
- [ ] SOHCAHTOA labelled from angle.
- [ ] Bearings: clockwise from North, 3 figures.
- [ ] Sine rule for ASA; cosine for SAS/SSS.

## Quiz bank
### JAMB MCQ
1. Q: In right triangle, opp=3, hyp=5, sin θ? A) 3/5 B) 4/5 C) 3/4 D) 5/3 | correct_index: 0 | Distractor: cos (4/5) and tan (3/4) listed.
2. Q: tan 45°? A) 1 B) √3 C) 1/√3 D) 1/2 | correct_index: 0 | Distractor: confuses with tan 30/60.
3. Q: Back bearing of 070°? A) 250° B) 070° C) 110° D) 290° | correct_index: 0 | Distractor: $070+40$ or $360-70$ errors.
4. Q: Elevation from ground to top of 10 m pole at 10 m away? A) 45° B) 30° C) 60° D) 90° | correct_index: 0 | Distractor: $\tan = 10/10 = 1$ misread as 30°.
5. Q: Using sine rule, side a if A=30°, B=60°, b=6? A) $2\sqrt{3}$ B) 3 C) 12 D) 6 | correct_index: 0 | Distractor: $a = b$ assumes isosceles.
6. Q: cos C if a=5,b=6,c=7? A) $(25+36-49)/60 = 0.2$ B) 0.5 C) -0.2 D) 1 | correct_index: 0 | Distractor: sign error in $c^2$ term.
### WAEC step checks
1. Q: A ladder 13 m leans at 67.4° to ground. How high up the wall? marking_steps: [Sketch right triangle with hyp 13, Apply sin 67.4 = h/13, h = 12 m] marks: 4
2. Q: Ship sails 20 km on bearing 090°, then 15 km on 180°. Find distance from start. marking_steps: [Draw bearings diagram, Identify right angle, Pythagoras = 25 km] marks: 4
### Fill blank
- Q: $\sin^2\theta + \cos^2\theta =$ ____. Answer: $1$

```diagram
[
  {"type": "triangle", "x": 350, "y": 300, "label": "opp adj hyp theta"},
  {"type": "arrow", "x": 650, "y": 200, "label": "bearing 070 N clockwise"},
  {"type": "coordinate_grid", "x": 800, "y": 450, "label": "elevation diagram"}
]
```
