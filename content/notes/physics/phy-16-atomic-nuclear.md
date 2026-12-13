---
topic_id: phy-16-atomic-nuclear
title: Atomic Structure and Nuclear Physics
formulas:
  - "E = hf = hc/\\lambda"
  - "1eV = 1.6\\times10^{-19}J, E(eV) = 1240/\\lambda(nm)"
  - "E = \\Delta m c^2"
  - "N = N_0(1/2)^{t/T_{1/2}}"
objectives:
  - Describe Bohr atom, energy levels and photoelectric effect
  - Compute photon energy and threshold frequency
  - Distinguish fission/fusion, alpha/beta/gamma
  - Apply half-life and safety (tracers, shielding)
---

## Detailed Notes (580 words)

**Atom.** Nucleus (protons + neutrons, $\approx10^{-14}\,m$) + electrons ($\approx10^{-10}\,m$). $Z$ protons, $A=Z+N$ nucleons: $^{A}_{Z}X$ (e.g. $^{14}_{6}C$). Isotopes same $Z$ different $N$ (chemical same). Bohr: electrons in shells $K,L,M$ ($2,8,18$), jump emits/absorbs $hf=E_2-E_1$. Line spectra fingerprint.

**Photoelectric.** Light photons $E=hf$ knock electrons iff $f>f_0$ (threshold, work function $\phi=hf_0$). $KE_{max}=hf-\phi$; number (not energy) ∝ intensity. Stopping $eV_s=KE_{max}$. Proves particle nature; wave theory fails cutoff/instant emission. Uses: solar cells, photocells, camera exposure.

**X-rays.** Fast electrons hit metal: $eV=hf_{max}$ (Duane-Hunt $\lambda_{min}=hc/eV$). Properties: high $f$, ionise, penetrate (bones vs flesh radiograph), no charge. $E\approx keV$.

**Radioactivity.** Unstable nuclei decay random+spontaneous: $\alpha$ ($^{4}_{2}He$, low penetration paper, high ionisation), $\beta$ (electron, $n\to p$, foil, medium), $\gamma$ (EM, lead/concrete, low ionisation, $c$). Decay conserves $A$, $Z$ ($\alpha$: $A-4$, $Z-2$; $\beta$: $A$ same, $Z+1$). Half-life $T_{1/2}$ time half decays: $N=N_0(1/2)^{t/T}$; quarter after $2T$, etc. Detectors: GM tube, cloud chamber, photographic film.

**Fission/fusion.** Fission heavy splits (U-235 + n → fragments + 2-3n + $\approx200\,MeV$), chain reaction controlled by moderator (slow) + control rods (absorb) in reactor; bomb uncontrolled. Fusion light joins (H→He in sun, $T\sim10^{7}K$, mass loss $E=\Delta mc^{2}$, $c=3e8$). Binding energy per nucleon peaks Fe-56. Uses: power, tracers (I-131 thyroid, Co-60 cancer), dating (C-14), smoke detectors (Am-241 $\alpha$). Safety: shielding, distance, time, inverse-square.

**Spectra and laser extras.** Emission bright lines on dark (hot gas), absorption dark on bright continuum (cool gas front, Fraunhofer Sun). Laser monochromatic coherent amplified stimulated emission — uses eye surgery, fibre comms, barcode. De Broglie $\lambda=h/mv$ wave-particle duality; electron microscope shorter $\lambda$ higher resolution. Uncertainty and quantum numbers occasionally asked conceptually.

**Binding and mass defect calc.** Mass defect $\Delta m=Zm_p+Nm_n-M_{nucleus}$; $1\,u=1.66e{-27}\,kg=931\,MeV$. Binding $=\Delta mc^{2}$; per nucleon = binding/$A$ peaks ~8.8 MeV Fe-56. Fission/fusion release because products more bound (higher per nucleon). $^{235}U$ fission $\approx200\,MeV$ per event ($3.2e{-11}\,J$) — 1 g/day ~1 MW. Show steps: $\Delta m$ in $u$ ×931 = MeV, ×$1.6e{-13}$ = joules.

**Safety and uses list.** Tracers: $^{131}I$ thyroid (gamma detected), $^{32}P$ fertiliser uptake; sterilise food/medical with gamma; $^{14}C$ dating ($T_{1/2}=5730\,y$) ratio to stable $^{12}C$; $^{241}Am$ smoke detector ionises air, smoke stops current triggers alarm. Shield $\alpha$ paper/glove, $\beta$ 5 mm Al + distance, $\gamma$ thick lead + remote handling. ALARA time/distance/shielding.

**Decay series check.** Alpha A-4 Z-2; beta A same Z+1; gamma no change; neutron emission A-1 Z same. 238U to 206Pb loses 8 alpha (32 mass) +6 beta (fix Z). Carbon dating alive ratio constant, dead decays; potassium-argon rocks millions years. Iodine tracer 8-day half short safe.

### Worked Example

Co-60 $T_{1/2}=5\,yrs$, $80\,g$ now $15\,yrs$. Left?
- $n=15/5=3$ halves [1]
- $N=80\times(1/2)^{3}=10\,g$ [3]
- Decay $70\,g$, activity $1/8$ [1]. Photon $500\,nm$: $E=1240/500=2.48\,eV=3.97e{-19}J$.

### JAMB Speed Tricks + Unit Traps
- After $n$ halves: $(1/2)^{n}$: 1,2,3 → 1/2,1/4,1/8 memorise.
- $\alpha$ stops paper, $\beta$ aluminium, $\gamma$ lead — order question instant.
- $E=hf$: $f$ in Hz, $h=6.63e{-34}$. $nm\to m$ ×1e-9.
- $1u=931\,MeV$ for mass defect shortcut.
- Trap: $\beta$ electron from nucleus, not shell; mass number unchanged.

```diagram
{"title": "Decay penetration + half-life", "canvas": {"width": 1000, "height": 600}, "primitives": [{"type": "box", "x": 100, "y": 200, "w": 80, "h": 200, "label": "source"}, {"type": "arrow", "from": [180, 250], "to": [350, 250], "label": "alpha stopped paper"}, {"type": "arrow", "from": [180, 350], "to": [550, 350], "label": "beta stopped Al, gamma through"}]}
```

## Quiz
**JAMB MCQ**
1. $^{14}_{6}C$ neutrons: A. 6 B. 8 C. 14 D. 20 — Answer: B.
2. Photoelectric threshold depends on: A. intensity B. frequency/work function C. time D. voltage — Answer: B.
3. Most penetrating: A. α B. β C. γ D. proton — Answer: C.
4. $T_{1/2}=10\,d$, $80\,g$ after $20\,d$: A. $40\,g$ B. $20\,g$ C. $60\,g$ D. $10\,g$ — Answer: B.
5. Fission fuel: A. H-2 B. U-235 C. He-4 D. Fe-56 — Answer: B.
6. $E$ of $f=1e15\,Hz$ ($h=6.6e{-34}$): A. $6.6e{-19}J$ B. $6.6e{-49}J$ C. $1.5e48J$ D. $1e15J$ — Answer: A.
**WAEC Step Check**
1. Write decay $^{238}_{92}U\to^{234}_{90}Th+?$ Identify. Marking: $\alpha$ $^{4}_{2}He$ [2], $A$/$Z$ balanced [2].
2. $30\,g$ → $7.5\,g$ in $40\,d$. Find $T_{1/2}$. Marking: ratio 1/4 = 2 halves [2], $T=20\,d$ [2].
**Fill Blank**
- Energy of 1 atomic mass unit ≈ ______ MeV. Answer: 931.
