---
topic_id: mth-mensuration
title: Mensuration - Length, Area and Volume
jamb_objectives:
  - Calculate perimeter/area of plane shapes and surface/volume of solids
  - Apply circle, sector, prism, cylinder, cone, sphere formulas
waec_objectives:
  - Solve problems on areas, volumes, sectors, arcs and frustums
  - Apply mensuration to real-life (tanks, pipes, earthworks)
exam_weight: high
---

# Mensuration - Length, Area and Volume

## 1. Canonical definition
**Mensuration** is measurement of geometric magnitudes. **Perimeter** is distance round a shape; **area** is 2D surface in square units; **volume** is 3D capacity in cubic units; **surface area** is total exposed area. Key constant $\pi = 22/7 \approx 3.142$.

## 2. Key rules and formulas
- **Triangle:** $A = \frac{1}{2}bh = \frac{1}{2}ab\sin C = \sqrt{s(s-a)(s-b)(s-c)}$ (Heron, $s = (a+b+c)/2$).
- **Circle/sector:** $C = 2\pi r$; $A = \pi r^2$; arc $l = \frac{\theta}{360} \times 2\pi r$; sector $A = \frac{\theta}{360}\pi r^2 = \frac{1}{2}rl$.
- **Quadrilaterals:** rectangle $lw$; parallelogram $bh$; trapezium $\frac{1}{2}(a+b)h$; rhombus $\frac{1}{2}d_1d_2$.
- **Solids:** cuboid $lwh$; cylinder $V = \pi r^2 h$, CSA $= 2\pi rh$, TSA $= 2\pi r(r+h)$; cone $V = \frac{1}{3}\pi r^2h$, slant $l = \sqrt{r^2+h^2}$, CSA $= \pi rl$; sphere $V = \frac{4}{3}\pi r^3$, $A = 4\pi r^2$; prism $V = \text{base area} \times \text{length}$.
- **Unit discipline:** convert cm/m before computing; $1\,\text{m}^3 = 1000$ litres.

## 3. Worked example (WAEC method)
**Q:** A cylindrical tank radius 3.5 m, height 10 m. Find (a) volume, (b) capacity in litres. ($\pi = 22/7$)

**Solution:** (a) $V = \pi r^2 h = \frac{22}{7} \times 3.5^2 \times 10$ [M1]. $3.5^2 = 12.25$; $\frac{22}{7}\times12.25 = 38.5$ [M1]. $38.5 \times 10 = 385\,\text{m}^3$ [A1]. (b) $385 \times 1000 = 385{,}000$ litres [A1]. WAEC: M1 formula+substitution, M1 simplification, A1 volume, A1 conversion.

## 4. Three common JAMB distractor traps
1. **Diameter vs radius:** given diameter 14, distractors use $r=14$. Halve first: $r = 7$.
2. **Sector angle in radians confusion / 360 vs 180:** arc uses $/360$. Distractor doubles answer by using $/180$.
3. **TSA vs CSA cylinder:** open tank (no lid) needs CSA + one base: $2\pi rh + \pi r^2$, not $2\pi r(r+h)$. Read "open/closed" carefully.

## 5. Quick revision checklist
- [ ] Memorise cone/sphere factors ($1/3$, $4/3$).
- [ ] Sector: arc is fraction of circumference.
- [ ] Convert units before, not after.

## Quiz bank
### JAMB MCQ
1. Q: Area of triangle base 10 cm, height 7 cm? A) 35 cm² B) 70 cm² C) 17 cm² D) 35 cm | correct_index: 0 | Distractor: forgets 1/2; wrong units.
2. Q: Circle radius 7 cm area? ($\pi=22/7$) A) 154 cm² B) 44 cm² C) 308 cm² D) 616 cm² | correct_index: 0 | Distractor: 44 is circumference; 616 uses d as r.
3. Q: Sector angle 90°, r=4 cm. Area? A) $4\pi$ B) $8\pi$ C) $2\pi$ D) $16\pi$ | correct_index: 0 | Distractor: $90/180$ instead of $90/360$.
4. Q: Volume of cylinder r=3, h=7? A) $63\pi$ B) $42\pi$ C) $21\pi$ D) $126\pi$ | correct_index: 0 | Distractor: $2\pi rh$ (surface) instead of volume.
5. Q: Sphere radius 3. Volume? A) $36\pi$ B) $12\pi$ C) $27\pi$ D) $18\pi$ | correct_index: 0 | Distractor: $4\pi r^2$ surface used.
6. Q: Trapezium parallel sides 8, 12, height 5. Area? A) 50 B) 100 C) 60 D) 40 | correct_index: 0 | Distractor: $(8\times12\times5)/2$ multiplies instead of adds.
### WAEC step checks
1. Q: A cone radius 6 cm, height 8 cm. Find slant height and CSA. marking_steps: [Compute l = √(36+64) = 10, Apply CSA = πrl, Evaluate 60π cm²] marks: 4
2. Q: Sector of radius 10.5 cm subtends 60° at centre. Find perimeter of sector. marking_steps: [Compute arc length 11 cm, Add two radii, State 32 cm] marks: 4
### Fill blank
- Q: Volume of sphere radius $r = \frac{4}{3}\pi$____. Answer: $r^3$

```diagram
[
  {"type": "circle", "x": 350, "y": 300, "label": "r=7 circle sector 90"},
  {"type": "triangle", "x": 700, "y": 300, "label": "A=1/2 b h"}
]
```
