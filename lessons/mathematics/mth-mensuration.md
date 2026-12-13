---
topic_id: mth-mensuration
title: Mensuration - Length, Area and Volume
level: SS2 › Mensuration
prerequisites: [fractions-decimals, Pythagoras, circle-basics]
learning_outcomes:
  - Compute perimeter/area of triangles, quadrilaterals, circles, sectors and segments
  - Compute surface area and volume of cubes, cuboids, cylinders, cones, spheres, prisms, pyramids
  - Solve composite shapes, similar solids and frustum problems with units
---

# Mensuration - Length, Area and Volume

## 1. Hook — Why It Matters (WAEC 8–12 Marks + JAMB 3–4 Yearly)

Mensuration is WAEC's most reliable section: sector/segment (4–5 marks), trapezium/composite area (3–4 marks), cylinder/cone/sphere volume or total surface (4–5 marks), frustum or similar solids (5 marks) — up to 12 marks combined. JAMB asks 3–4 yearly. Examiner complaints: "candidates used slant height as vertical height," "sector area used diameter instead of radius," and "units were omitted or volume given in cm²." Each is trained out below.

Nigerian uses: (a) Land — plots priced per m²; trapezium family land needs $\tfrac12(a+b)h$. (b) Water tanks — cylindrical GeePee tanks: $V = \pi r^2h$ decides litres. (c) Food — meat-pie (hemisphere-ish), cone chin-chin wraps, paint (surface area) vs drink (volume). (d) Construction — concrete (volume), roofing sheets (area), sand heaps (cone/frustum). (e) Betting odds aside, everything priced by measure is mensuration.

Target: all area/volume formulas from memory with correct height, sector/segment in under 2 min, frustum via complete-minus-small, units always correct.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Perimeter | Fence around the farm | Total boundary length | Rectangle $2(l+w)$ |
| 2 | Area | Grass inside the fence | 2D extent, square units | Triangle $\tfrac12bh$ |
| 3 | Volume | Water the tank can swallow | 3D capacity, cubic units | Cylinder $\pi r^2h$ |
| 4 | Total surface area (TSA) | Paint for the WHOLE body, lid included | All faces: lateral + bases | Closed cylinder $2\pi r(h+r)$ |
| 5 | Curved/lateral area (CSA) | Paint for the sides only, no lids | Lateral surface excluding base(s) | Cylinder $2\pi rh$; cone $\pi rl$ |
| 6 | Sector | Pizza slice of the circle | Fraction $\theta/360$ of circle: area $\frac{\theta}{360}\pi r^2$, arc $\frac{\theta}{360}2\pi r$ | $90°$ slice $=$ quarter circle |
| 7 | Segment | Pizza crust edge piece (slice minus triangle) | Sector minus triangular radii: $A_{sector}-\tfrac12r^2\sin\theta$ | Minor vs major |
| 8 | Trapezium | Table with one pair of parallel sides | Area $\tfrac12(a+b)h$ ($h$ = distance between parallels) | $a = 5$, $b = 9$, $h = 4 \to 28$ |
| 9 | Slant height $l$ | Ladder up the cone side | $l = \sqrt{r^2+h^2}$ (cone); NEVER the vertical $h$ | $r = 3$, $h = 4 \Rightarrow l = 5$ |
| 10 | Frustum | Bucket: big cone with the tip chopped off | Remaining solid; $V = \frac13\pi h(R^2+Rr+r^2)$ (conical) | Complete minus small cone |
| 11 | Similar solids | Photocopies at different zoom | Linear scale $k$: area $\times k^2$, volume $\times k^3$ | Double edges → $8\times$ volume |
| 12 | Hero's/$\tfrac12ab\sin C$ | Area without needing the height pole | Triangle $= \tfrac12ab\sin C$; Heron $\sqrt{s(s-a)(s-b)(s-c)}$ | SAS triangles |

Memory anchor: "Area FLAT ($cm^2$), Volume FAT ($cm^3$), Perimeter PLAIN ($cm$)." "Slant is LONGER than height — if your $l < h$, you swapped." "Sector = Slice; Segment = Slice-minus-triangle."

## 3. Concept 1 — Triangles, Quadrilaterals, Circles (Area Foundations)

Intuition: every polygon area is rectangles-halved or rectangles-averaged; the circle is the limit ($A = \pi r^2$ by rings).

Derivations: rectangle $lw$; triangle half of base×height rectangle: $\tfrac12bh$. Parallelogram: shear of rectangle: base×height (height PERPENDICULAR). Trapezium: two triangles on the parallels: $\tfrac12ah+\tfrac12bh = \tfrac12(a+b)h$. Rhombus/kite: half the diagonal product $\tfrac12d_1d_2$ (diagonals perpendicular).

SAS triangle: $A = \tfrac12ab\sin C$ (height $= b\sin C$). Heron for SSS: $s = (a+b+c)/2$: $A = \sqrt{s(s-a)(s-b)(s-c)}$. Example 13-14-15: $s = 21$: $A = \sqrt{21\cdot8\cdot7\cdot6} = \sqrt{7056} = 84$.

Circle: $A = \pi r^2$, $C = 2\pi r = \pi d$. Radius-vs-diameter: $r = d/2$ — halving forgotten is the #1 circle error. Annulus (ring): $\pi(R^2-r^2)$.

Nigerian examples: (1) Family land trapezium $a = 20$, $b = 30$, $h = 15$: $A = \tfrac12(50)(15) = 375$ m². (2) Roundabout $d = 14$ m: $r = 7$: $A = 154$ m² (with $\pi = 22/7$: $22/7\times49 = 154$).

Memory trick: "Parallel sides get AVERAGED then TIMES the gap: $(a+b)/2\times h$." "Diameter DIES — halve it instantly ($d \to r$)."

JAMB trap warning: height must be PERPENDICULAR: JAMB gives slant side as fake height for parallelogram/triangle. And $\pi = 22/7$ vs $3.14$ — use the EXAM's stated value; $22/7$ pairs with multiples of 7 (154 above).

## 4. Concept 2 — Sectors, Segments, Arcs (Circle Slices)

Intuition: a sector is a fraction $\theta/360$ of the whole pizza — scale area AND arc by the same fraction.

Derivations: $A_{sector} = \frac{\theta}{360}\pi r^2$; $L_{arc} = \frac{\theta}{360}2\pi r$; perimeter of sector $= 2r+L_{arc}$ (two radii + arc — forgetting radii is the classic). Segment $=$ sector $-$ triangle $\tfrac12r^2\sin\theta$: $A_{seg} = \frac{\theta}{360}\pi r^2-\tfrac12r^2\sin\theta$.

Worked: $r = 7$ cm, $\theta = 90°$: sector $= \tfrac14(154) = 38.5$ cm²; triangle $= \tfrac12(49)(1) = 24.5$; segment $= 14$ cm². Arc $= \tfrac14(44) = 11$ cm; perimeter $= 14+11 = 25$ cm.

Chord length bonus: $c = 2r\sin(\theta/2)$ — WAEC essay extension.

Quadrant/half shortcuts: $90° \to 1/4$, $180° \to 1/2$, $60° \to 1/6$ — write the fraction first.

Nigerian examples: (1) Farm pie-chart: $90°$ cassava sector of 2-hectare circle farm $= 0.5$ ha. (2) Fan blade sweep $120°$, $r = 21$ cm: arc $= \tfrac13(132) = 44$ cm.

Memory trick: "Sector needs THREE numbers: $r$, $\theta$, and the fraction $\theta/360$. Perimeter of slice = THERE and BACK ($2r$) + crust (arc)."

JAMB trap warning: sector AREA ($\pi r^2$ base) vs ARC ($2\pi r$ base) — JAMB swaps them in options. And segment vs sector: "shaded segment" needs the triangle SUBTRACTED; sector-only answers are traps.

## 5. Concept 3 — Solids: Volume and Surface Area (Prisms to Spheres)

Intuition: PRISM volume = base-area × length (extrusion); PYRAMID/CONE = one-third of that (pointy); SPHERE = $\tfrac43\pi r^3$ (memorise with surface $4\pi r^2$).

Table (memorise cold):

| Solid | Volume | CSA/Lateral | TSA (closed) |
|---|---|---|---|
| Cube $s$ | $s^3$ | $4s^2$ | $6s^2$ |
| Cuboid | $lwh$ | $2h(l+w)$ | $2(lw+lh+wh)$ |
| Cylinder | $\pi r^2h$ | $2\pi rh$ | $2\pi r(h+r)$ |
| Cone | $\tfrac13\pi r^2h$ | $\pi rl$ ($l = \sqrt{r^2+h^2}$) | $\pi r(l+r)$ |
| Sphere | $\tfrac43\pi r^3$ | — | $4\pi r^2$ |
| Hemisphere | $\tfrac23\pi r^3$ | $2\pi r^2$ | $3\pi r^2$ (with base) |
| Prism | $A_{base}\times L$ | perim$_{base}\times L$ | $+$ 2 bases |
| Pyramid | $\tfrac13A_{base}h$ | (faces) | $+$ base |

Cone derivation: $V = \tfrac13\pi r^2h$ ($r = 3$, $h = 4$: $V = 12\pi$; $l = 5$: CSA $= 15\pi$, TSA $= 24\pi$). Sphere $r = 3$: $V = 36\pi$, $A = 36\pi$ — equal numbers, different units (WAEC loves asking both).

Hemisphere trap: "bowl" (open) CSA $= 2\pi r^2$ only; "domed lid with base" TSA $= 3\pi r^2$. Read "open/closed."

Nigerian examples: (1) GeePee tank $r = 1$ m, $h = 2$ m: $V = 2\pi \approx 6.28$ m³ $= 6{,}280$ litres. (2) Paint: room walls lateral area vs floor tiles — CSA vs base.

Memory trick: "Pointy gets a THIRD (cone, pyramid). Ball is FOUR-thirds. Lids cost EXTRA ($+r$ term)." "Slant $l$ for cones (lateral), height $h$ for volume — never cross them."

JAMB trap warning: cone volume with $l$ given instead of $h$: compute $h = \sqrt{l^2-r^2}$ FIRST. And open vs closed: "open cylinder" TSA $= 2\pi rh+\pi r^2$ (one base); closed adds both. JAMB's closed-formula options trap open questions.

## 6. Concept 4 — Composite Shapes, Similar Solids, Frustums

Intuition: composites ADD/SUBTRACT whole shapes; similar solids SCALE by powers; frustums are BIG-minus-small.

Composite drill: trapezium + semicircle; L-shape = big rectangle minus missing rectangle; "shaded" = whole minus unshaded. Always sketch and label parts (WAEC M1 for decomposition).

Similar solids: linear $k = 2$: area $\times4$, volume $\times8$. Drill: two similar cylinders heights 3 and 6 ($k = 2$): small $V = 50$: big $= 400$. Reverse: volumes 27:64 → linear $3:4$.

Frustum (conical) derivation: big cone $(R,H)$ minus small $(r,h)$ with same apex: $V = \tfrac13\pi(R^2H-r^2h)$; with frustum height $h_f = H-h$ this becomes $V = \frac13\pi h_f(R^2+Rr+r^2)$. Bucket $R = 7$, $r = 4$, $h_f = 6$: $V = 2\pi(49+28+16) = 186\pi \approx 584.3$ cm³.

Similar-cone shortcut: if small cone is similar with linear ratio $k$ (small/big), small $V = k^3\times$ big — frustum $= (1-k^3)$ big.

Nigerian examples: (1) Concrete basin frustum — price by $V$. (2) Photo enlargement $k = 1.5$: frame (area) costs $\times2.25$, paint-mix (volume) $\times3.375$.

Memory trick: "Frustum = FULL minus TIP. Similar: LENGTH $k$, AREA $k^2$, VOLUME $k^3$ — powers match dimensions." "Shaded = Seen-minus-unseen."

JAMB trap warning: frustum height vs slant vs full-cone height — identify which $h$ the formula wants (vertical frustum height). And similar AREAS vs VOLUMES: JAMB gives area ratio $4:9$ (linear $2:3$) then asks volume ($8:27$) — square-root first, then cube.

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** Trapezium $a = 5$, $b = 9$, $h = 4$. $A = \tfrac12(5+9)(4)$ [M1]; $= 28$ units² [A1]. Wrong path: $5\times9\times4$ (no average, no half).

**Example 2 (easy):** Cylinder $r = 7$? take $r = 2$, $h = 5$: $V$, TSA. $V = \pi(4)(5) = 20\pi$ [M1][A1]; TSA $= 2\pi(2)(7) = 28\pi$ [A1]. Wrong path: $2\pi rh$ as TSA (lids forgotten).

**Example 3 (medium):** Sector $r = 7$, $\theta = 90°$: area, arc, perimeter, segment. Fraction $1/4$ [M1]; area $38.5$ [A1]; arc $11$ [M1]; perimeter $25$ [A1]; segment $38.5-24.5 = 14$ [M1][A1]. Wrong path: diameter $7$ as radius.

**Example 4 (medium):** Cone $r = 3$, $h = 4$: $l$, $V$, CSA, TSA. $l = 5$ [M1]; $V = 12\pi$ [A1]; CSA $= 15\pi$ [A1]; TSA $= 24\pi$ [A1]. Wrong path: $V = \pi r^2l$ (slant in volume).

**Example 5 (hard / WAEC essay):** Bucket frustum $R = 7$, $r = 4$, $h_f = 6$ cm. $V = \tfrac13\pi(6)(49+28+16)$ [M1][M1]; $= 186\pi$ [M1]; $\approx 584.3$ cm³ [A1]; litres $0.584$ [A1]. Wrong path: cylinder-average $\pi\bar r^2h$ (wrong model).

**Example 6 (hard / WAEC essay):** Similar cylinders heights 3 and 6; small $V = 50$ cm³; find big $V$ + big TSA if small TSA $= 40$. $k = 2$ [M1]; $V = 50\times8 = 400$ [M1][A1]; TSA $= 40\times4 = 160$ [A1]. Verify dimensions: $400/50 = 8 = 2^3$ ✓. Wrong path: $\times2$ for volume (linear applied to 3D).

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 100, "y": 200, "label": "trapezium a,b,h"},
  {"type": "arrow", "x": 350, "y": 200, "label": "(a+b)/2 x h"},
  {"type": "box", "x": 580, "y": 200, "label": "area 28"},
  {"type": "circle", "x": 850, "y": 200, "label": "sector 90deg=1/4"},
  {"type": "box", "x": 200, "y": 450, "label": "cone r=3 h=4"},
  {"type": "arrow", "x": 450, "y": 450, "label": "l=sqrt(9+16)=5"},
  {"type": "box", "x": 700, "y": 450, "label": "V=12pi CSA=15pi"}
]
```

*Caption — Plane-area pipeline (top) and cone pipeline (bottom). Students must write the fraction ($\theta/360$), the Pythagoras $l$-line, and units on every answer.*

```diagram
[
  {"type": "box", "x": 80, "y": 300, "label": "big cone R,H"},
  {"type": "arrow", "x": 300, "y": 300, "label": "minus tip r,h"},
  {"type": "box", "x": 520, "y": 300, "label": "frustum hf=H-h"},
  {"type": "arrow", "x": 700, "y": 300, "label": "1/3 pi hf(R2+Rr+r2)"},
  {"type": "box", "x": 890, "y": 300, "label": "186pi cm3"}
]
```

*Caption — Frustum as big-minus-small with the closed-form result. Mark $H,h,h_f$ distinctly — mixing them is the fatal error.*

```diagram
[
  {"type": "box", "x": 120, "y": 300, "label": "similar k=2"},
  {"type": "arrow", "x": 360, "y": 300, "label": "area x4"},
  {"type": "box", "x": 560, "y": 300, "label": "volume x8"},
  {"type": "arrow", "x": 720, "y": 300, "label": "check powers"},
  {"type": "box", "x": 890, "y": 300, "label": "50->400"}
]
```

*Caption — Similarity scaling ladder: linear, square, cube. What to label for full marks: the $k$ line, the power applied, and the units ($cm^2 \to cm^2$, $cm^3 \to cm^3$) — unit slips betray power slips.*

What to label for full marks: perpendicular-height squares, $r$ vs $d$ statement, $\theta/360$ fraction, $l$-derivation, open/closed note, units on every line.

## 9. Solved Demo Exam Room

**WAEC essay (timed 8 minutes):** *"A sector of radius 7 cm subtends $90°$ at the centre. Calculate (a) area (b) arc length (c) perimeter of the sector (d) area of the segment. Take $\pi = 22/7$."* Minute 0–1: fraction $1/4$, $r = 7$ stated [M1]. Minute 1–3: (a) $38.5$ cm² [A1]; (b) $11$ cm [M1][A1]. Minute 3–5: (c) $2(7)+11 = 25$ cm [M1][A1]. Minute 5–7: (d) triangle $24.5$, segment $14$ cm² [M1][A1]. Minute 7–8: units check (² for areas, plain for lengths). Wrong-path autopsy: $r = 3.5$ (halving radius as if diameter); perimeter $= 11$ (radii forgotten); segment $=$ sector (triangle kept). Speed shortcut: $22/7\times49 = 154$ memorised; quarter $= 38.5$ instantly.

**JAMB MCQ 1:** *"Cone $r = 3$, $h = 4$: volume? A) $12\pi$ B) $15\pi$ C) $36\pi$ D) $24\pi$."* Kill logic: B is CSA; C drops the third ($ \pi r^2h$); D doubles. Live: $\tfrac13(9)(4)\pi = 12\pi$ → A.

**JAMB MCQ 2:** *"Similar solids linear ratio 2:3. Volume ratio? A) 8:27 B) 4:9 C) 2:3 D) 6:9."* Kill logic: C repeats linear; B squares (area trap); D adds. Live: cube → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. Trapezium $5,9,4$: A) 28 B) 180 C) 14 D) 45 — **Answer A.** $\tfrac12(14)(4)$. B multiplies all.
2. Circle $d = 14$ area ($\pi = 22/7$): A) 154 B) 616 C) 44 D) 77 — **Answer A.** $r = 7$. B uses $d$ as $r$.
3. Sector $7$ cm, $90°$ area: A) 38.5 B) 154 C) 77 D) 11 — **Answer A.** Quarter of 154. D is arc.
4. Cone $3,4$ volume: A) $12\pi$ B) $15\pi$ C) $36\pi$ D) $24\pi$ — **Answer A.** Third. B is CSA.
5. Sphere $r = 3$ TSA: A) $36\pi$ B) $12\pi$ C) $108\pi$ D) $18\pi$ — **Answer A.** $4(9)\pi$.
6. Similar linear $2:3$ volume ratio: A) 8:27 B) 4:9 C) 2:3 D) 6:9 — **Answer A.** Cube.
7. Cylinder $r = 2,h = 5$ TSA: A) $28\pi$ B) $20\pi$ C) $40\pi$ D) $24\pi$ — **Answer A.** $2\pi(2)(7)$. B is volume.
8. Hemisphere $r$ TSA (with base): A) $3\pi r^2$ B) $2\pi r^2$ C) $4\pi r^2$ D) $\pi r^2$ — **Answer A.** $2\pi r^2+\pi r^2$. B is open bowl.
9. Slant $r = 3,h = 4$: A) 5 B) 7 C) $\sqrt7$ D) 4 — **Answer A.** 3-4-5.
10. Segment $=$ sector minus: A) triangle $\tfrac12r^2\sin\theta$ B) arc C) $2r$ D) chord — **Answer A.**

WAEC structured:

11. Sector $r = 7$ cm, $90°$: area, arc, perimeter, segment ($\pi = 22/7$). [6] — M1 fraction; A1 $38.5$; M1 arc; A1 $11$; A1 perimeter $25$; A1 segment $14$.
12. Cone $r = 3$, $h = 4$: $l$, $V$, CSA, TSA. [5] — M1 $l = 5$; A1 $12\pi$; A1 $15\pi$; A1 $24\pi$ (+units).
13. Bucket $R = 7$, $r = 4$, $h = 6$: volume in cm³ and litres. [5] — M1 formula; M1 substitution; A1 $186\pi$; A1 $584.3$ cm³; A1 $0.584$ L.
14. Similar cylinders heights 3, 6; small $V = 50$, small TSA $= 40$. Find big $V$, big TSA. [4] — M1 $k = 2$; A1 $400$; M1 area $\times4$; A1 $160$.
15. Land trapezium $20,30,15$ m + semicircle garage? Find total area. [4] — M1 trapezium $375$; M1 semicircle $\pi r^2/2$; A1 sum; A1 m² units.

Fill in the blank:

16. Open-cylinder TSA $= 2\pi rh + $ ____. — **Answer: $\pi r^2$ (one base)**.
17. Slant $l = \sqrt{r^2}$____. — **Answer: $+h^2$**.
18. Doubling edges multiplies volume by ____. — **Answer: $8$ ($2^3$)**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | Slant $=$ vertical height | $l = \sqrt{r^2+h^2} > h$ | 5 vs 4 |
| 2 | Diameter as radius | Halve first | $d = 14 \to r = 7$ |
| 3 | Volume in cm² | Cubic units | $584.3$ cm³ |
| 4 | Perimeter of sector $=$ arc | $+2r$ radii | $11+14 = 25$ |
| 5 | Segment $=$ sector | Minus triangle | $38.5-24.5 = 14$ |
| 6 | CSA $=$ TSA | TSA adds base(s) | $20\pi$ vs $28\pi$ |
| 7 | Linear scale for volume | Cube $k$ | $2 \to 8\times$ |
| 8 | Slant in volume formula | Height in volume | $\tfrac13\pi r^2h$ |
| 9 | Open = closed | Read the words | Bowl $2\pi r^2$ |

Revision checklist: [ ] Height perpendicular verified [ ] $r/d$ stated [ ] $\theta/360$ written [ ] $l$ derived, not assumed [ ] Open/closed noted [ ] Powers $k/k^2/k^3$ matched [ ] Decomposition sketched [ ] Units: plain/square/cubic.

Formula sheet box: trapezium $\tfrac12(a+b)h$ · sector $\frac{\theta}{360}\pi r^2$, arc $\frac{\theta}{360}2\pi r$ · segment $=$ sector $-\tfrac12r^2\sin\theta$ · cylinder $V = \pi r^2h$, TSA $= 2\pi r(h+r)$ · cone $V = \tfrac13\pi r^2h$, CSA $= \pi rl$ · sphere $V = \tfrac43\pi r^3$, $A = 4\pi r^2$ · frustum $V = \tfrac13\pi h(R^2+Rr+r^2)$ · similar $k,k^2,k^3$.

Next-topic bridge: → `mth-plane-geometry-circles.md` — sectors/segments ARE circle theorems in measure ($A = \tfrac12r^2\theta$ is the radian twin); chord lengths reuse the geometry you just banked.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. Trapezium $5,9,4$? — **$28$.**
2. Circle $d = 14$ area ($\pi = 22/7$)? — **$154$.**
3. Sector $7$ cm, $90°$? — **$38.5$.**
4. Arc above? — **$11$.**
5. Sector perimeter above? — **$25$.**
6. Segment above? — **$14$.**
7. Cone $r = 3$, $h = 4$: $l$? — **$5$.**
8. Cone volume above? — **$12\pi$.**
9. Cone CSA/TSA above? — **$15\pi$ / $24\pi$.**
10. Sphere $r = 3$: $V$ and $A$? — **$36\pi$, $36\pi$ (units differ!).**
11. Cylinder $r = 2$, $h = 5$: $V$? TSA? — **$20\pi$ / $28\pi$.**
12. Hemisphere closed TSA? — **$3\pi r^2$.**
13. Open-cylinder TSA? — **$2\pi rh+\pi r^2$.**
14. Similar linear $2:3$ → volume? — **$8:27$.**
15. Similar linear $2:3$ → area? — **$4:9$.**
16. Frustum $R = 7$, $r = 4$, $h = 6$? — **$186\pi \approx 584.3$ cm³.**
17. Slant vs height: which longer? — **Slant ($l = \sqrt{r^2+h^2}$).**
18. Heron 13-14-15? — **$84$.**
19. $\tfrac12ab\sin C$ ($5,6,30°$)? — **$7.5$.**
20. Annulus $R = 5$, $r = 3$? — **$16\pi$.**
21. Quadrant arc $r = 7$? — **$11$.**
22. Chord for $r,\theta$? — **$2r\sin(\theta/2)$.**
23. Doubling edges → volume? — **$8\times$.**
24. 13-14-15 semiperimeter? — **$21$.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. Compound: trapezium + semicircle (additive) with unit check.
2. Shaded = big − small (missing-square, hole-punch circle).
3. Water-tank litres ($1$ m³ $= 1000$ L) — GeePee conversions.
4. Paint (TSA) vs fill (V) — read which the question prices.
5. Open vs closed vs lidless box ($5$ faces: $2lw+2lh+wh$... verify per box).
6. Prism with trapezium cross-section ($A_{base}\times L$).
7. Pyramid with rectangular base ($\tfrac13\times$ base $\times h$).
8. Frustum of PYRAMID (big − small, same logic).
9. Similar CONES given CSA ratio → linear → volume.
10. Sector folded to cone (arc = circumference: $r_{sector}\theta = 2\pi r_{cone}$).
11. Clock-hand sweep areas (minute hand sector per 15 min = quadrant).
12. Earth-geometry belt (circumference difference for 1 m gap: $2\pi$ m extra rope).

## 14. Appendix C — Speed Sheet + Cross Links

- $154 = 22/7\times49$ and $44 = 2\times22/7\times7$ — memorise for $r = 7$ drills.
- $\theta/360$ first; perimeter $= 2r+$ arc; segment $=$ sector $−$ triangle.
- Cone: $l$ for lateral, $h$ for volume — derive, never assume.
- Similar: $k, k^2, k^3$ by dimension; frustum $=$ full $−$ tip.
- Units on every line; litres $=$ m³ $\times1000$.
- Cross links: sector angle → circle theorems; $\tfrac12ab\sin C$ → sine-rule area; $l$-derivation → Pythagoras; frustum → similar-triangles ratios.

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Sector folded to cone: sector radius $10$ cm, angle $216°$: find cone $r,h,V$. Arc $= \frac{216}{360}(20\pi) = 12\pi$ [M1]. $2\pi r = 12\pi \Rightarrow r = 6$ [M1]. $h = \sqrt{100-36} = 8$ [M1]. $V = \tfrac13\pi(36)(8) = 96\pi$ [A1][A1]. Lesson: arc becomes circumference.
2. Open box (lidless) $5\times4\times3$: outer paint area? Faces: base $20$ + sides $2(5\cdot3)+2(4\cdot3) = 30+24$ [M1][M1]. Total $74$ units² [A1]. With lid would be $94$ [A1-contrast]. Lesson: count faces from the words.
3. Pyramid, square base $6\times6$, height $4$: volume + slant edge. $V = \tfrac13(36)(4) = 48$ [M1][A1]. Half-diagonal $= 3\sqrt2$; edge $= \sqrt{16+18} = \sqrt{34}$ [M1][A1]. Slant HEIGHT (face) $= \sqrt{16+9} = 5$ [A1]. Lesson: edge vs face-slant differ.
4. Two similar bowls, linear ratio $3:4$, small holds $1.8$ L: big? $k = 4/3$ [M1]. Volume $\times k^3 = 64/27$ [M1]. $1.8\times64/27 = 4.266\ldots \approx 4.27$ L [A1][A1]. Lesson: capacity scales cubed.
5. Earth rope: $1$ m gap around equator ($R \approx 6400$ km): extra rope? $2\pi(R+1)-2\pi R = 2\pi$ [M1][A1]. $\approx 6.28$ m — independent of $R$! [A1][A1]. Lesson: differences cancel surprises; state units.

## 16. Exam-Day One-Page Recall

- Height perpendicular ($\perp$ square); $d \to r$ instantly; $\theta/360$ first.
- Sector $+2r$ for perimeter; segment $-$ triangle; cone $l$ vs $h$ split.
- Open/closed face-count; frustum $=$ full $-$ tip; similar $k,k^2,k^3$.
- Litres $=$ m³$\times1000$; units plain/square/cubic on every line.
- Sketch decomposition; verify by alternative route (Heron vs $\tfrac12bh$).

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) triangle/quadrilateral area (3) + (b) sector/segment (5) + (c) solid volume/surface (5) + (d) frustum/similar (4–5).
- JAMB pattern: cone-volume MCQ + similar-ratio MCQ + sector-fraction MCQ + open/closed MCQ.
- Marks hide in: $r$ vs $d$ statement (1), $\theta/360$ fraction (1), $l$-derivation (1), open/closed note (1), units per line (1–2).
- Time split (15 marks): plane 4 min, sector 4, solid 4, frustum 3.
- If units balloon: recheck $r/d$ and $l/h$ FIRST — 80% of "huge answer" errors live there.
- Final 10: (1) height $\perp$? (2) $r$ halved? (3) fraction written? (4) $l$ derived? (5) open/closed? (6) power $k^n$ matched? (7) tip subtracted? (8) litres converted? (9) units 1D/2D/3D? (10) answer sane (fence < paint < fill)?
