---
topic_id: mth-permutation-combination-probability
title: Permutations, Combinations and Probability
level: SS2 › Statistics
prerequisites: [fractions-decimals, statistics-central-dispersion, basic-factorial]
learning_outcomes:
  - Evaluate nPr/nCr, handle repetitions and restrictions in arrangements
  - Distinguish independent vs mutually exclusive events; apply addition/multiplication laws
  - Solve with/without-replacement, at-least-one and conditional-style WAEC problems
---

# Permutations, Combinations and Probability

## 1. Hook — Why It Matters (WAEC 8–10 Marks + JAMB 3–4 Yearly)

Permutation/combination + probability supply WAEC's favourite "show working" section: arrangement with restrictions (3–4 marks), selection/committee (3 marks), with/without-replacement (4–5 marks), at-least-one (3 marks). JAMB asks 3–4 yearly. Examiner complaints: "permutation was used where combination was required," "probabilities exceeding 1 were stated without alarm," and "without-replacement denominators were not reduced." All three are trained out below.

Nigerian uses: (a) Betting — odds ARE probabilities ($2.0$ decimal $\approx 50\%$); accumulators multiply. (b) Lotto/Baba Ijebu — combinations count tickets; probability prices them. (c) Elections — committee selection from zones is nCr with quotas. (d) Queues — "at least one" counter open. (e) Exams — "pass at least 5 of 8" is binomial-style counting.

Target: nPr vs nCr chosen in 5 s, restricted arrangements in 2 min, any replacement problem with correct denominators, at-least-one via complement instantly.

## 2. Terminology Encyclopaedia — Every Term 3 Ways

| # | Term | 🧒 5-year-old analogy | 🎓 Formal definition | ✍️ Exam-ready 1-mark answer |
|---|---|---|---|---|
| 1 | Factorial $n!$ | Countdown product: 5×4×3×2×1 | $n! = n(n-1)\cdots1$; $0! = 1$ | $5! = 120$ |
| 2 | Permutation $^nP_r$ | Lining up for rice — ORDER matters (who is first!) | Ordered arrangements: $\frac{n!}{(n-r)!}$ | $^5P_3 = 60$; seats, prizes, codes |
| 3 | Combination $^nC_r$ | Packing lunchbox — only WHAT is inside | Unordered selections: $\frac{n!}{r!(n-r)!}$ | $^5C_3 = 10$; committees, teams |
| 4 | Repetition adjustment | Twins swapping don't make a new queue | Divide by repeats: $\frac{n!}{a!b!\ldots}$ | LETTER: $6!/2! = 360$? E×2? L-E-T-T-E-R: T×2,E×2: $6!/(2!2!) = 180$ |
| 5 | Restriction (together/apart) | Glue twins / build a fence | Together: bundle as one ($! \times$ internal); apart: total minus together | AB together in 4: $2\times3! = 12$ of $24$ |
| 6 | Sample space $S$ | All possible market outcomes | Set of all outcomes; $P(E) = n(E)/n(S)$ | Die: $\{1\ldots6\}$, $n(S) = 6$ |
| 7 | Independent events | My luck doesn't touch yours | $P(A\cap B) = P(A)P(B)$ (AND multiplies) | Two coins: $P(HH) = 1/4$ |
| 8 | Mutually exclusive | One chair, one sitter — can't both | $P(A\cup B) = P(A)+P(B)$ (OR adds); $P(A\cap B) = 0$ | Die: $P(1\text{ or }6) = 1/3$ |
| 9 | Complement | Everyone EXCEPT them | $P(\text{not }E) = 1-P(E)$; at-least-one $= 1-P(\text{none})$ | At least one head in 2 tosses: $3/4$ |
| 10 | With replacement | Borrow the cup and RETURN it | Denominator constant each draw | $P(R,R) = (3/7)^2$ from 3R-4B |
| 11 | Without replacement | Eat the meat — pot reduces | Denominator drops: $\frac{3}{7}\times\frac{2}{6}$ | Hypergeometric logic |
| 12 | Conditional $P(A\|B)$ | Given that NEPA brought light… (reduced world) | $P(A\|B) = P(A\cap B)/P(B)$ | "Given first is red…" shrinks $S$ |

Memory anchor: "ORDER matters → Permute (Prizes, Positions, Passwords). ORDER useless → Combine (Committees, Cards, hands of meat). AND → MULTIPLY (Along, chained). OR (exclusive) → ADD. AT-LEAST-ONE → ONE-minus-NONE."

## 3. Concept 1 — nPr vs nCr and Factorial Surgery

Intuition: ask "does swapping two change the story?" Prizes/positions/passwords — yes (P). Teams/committees/meat-portions — no (C).

Formulas derived from counting: $^nP_r = n(n-1)\cdots(n-r+1) = \frac{n!}{(n-r)!}$ (fill $r$ ordered slots). $^nC_r = {^nP_r}/{r!} = \frac{n!}{r!(n-r)!}$ (divide out the $r!$ internal orders).

Surgery drill: $\frac{8!}{5!} = 8\times7\times6 = 336$ (cancel, don't expand). $^8P_3 = 8\times7\times6 = 336$ — same. $^8C_3 = 336/6 = 56$. Key identity: $^nC_r = {^nC_{n-r}}$ (choosing 3 of 8 = leaving 5): $^8C_5 = 56$ — use the SMALLER $r$.

Worked committee: 3 from 8: $^8C_3 = 56$. Worked seats: 3 prizes among 8: $^8P_3 = 336$. Ratio $6 = 3!$ — always: $P = r!\times C$.

Repetitions: MISSISSIPPI-style: "LETTER" ($L,E,T,T,E,R$): $\frac{6!}{2!2!} = 180$. Formula: divide by EACH repeat's factorial.

Nigerian examples: (1) Class prefect + assistant + timekeeper from 20: $^{20}P_3 = 6840$ (offices distinct). (2) 3-man delegation from 20: $^{20}C_3 = 1140$. (3) "MAMA" arrangements: $4!/2! = 12$.

Memory trick: "P for Positions (1st, 2nd, 3rd). C for Crews (no ranks). Cancel factorials BEFORE multiplying — slash the common tail."

JAMB trap warning: "committee with a chairman" = $C$ then choose chairman ($^{n}C_r \times r$) — NOT $^nP_r$ directly? Actually equivalent: $^nP_r$ for ranked… For "3-man committee with one designated head": choose 3 ($^nC_3$) × choose head (3) $= 3{^nC_3}$. JAMB offers $^nC_3$ alone (forgets head) and $^nP_3$ (overcounts: $P$ ranks all three). Compute: $3{^nC_3} = 3\times56 = 168$ vs $^nP_3 = 336$ — differ! Because head-only ranking: $r$ choices, not $r!$. Read the ranking carefully.

## 4. Concept 2 — Restricted Arrangements (Together, Apart, Fixed, Circular)

Intuition: TOGETHER = glue into a super-item (then multiply by internal orders); APART = total minus together (or gap-filling); FIXED = pin it, arrange the rest.

Together: A,B together among 4 people: bundle $(AB)$: items $= 3$: $3! = 6$; internal $2! = 2$: total $12$. Check: total $24$, together $12$, apart $12$ (symmetric for pairs — verify!).

Apart: A,B separated: $24-12 = 12$. Gap method: arrange others ($2! = 2$), gaps $= 3$ ($\sqcup X\sqcup Y\sqcup$): choose 2 gaps ($^3P_2 = 6$): $2\times6 = 12$ ✓.

Fixed ends: "starts with A": pin A first: arrange rest $3! = 6$. Vowel/consonant quotas: count vowels, arrange vowels × arrange consonants × merge positions ($^nC$).

Circular: $(n-1)!$ (rotations identical): 5 around a table: $24$. With "A,B together" circular: bundle: $3!$ circle? Standard: $(3-1)! = 2!\times2! = 4$.

Nigerian examples: (1) Family photo: father-mother together of 5: $2\times4! = 48$. (2) Danfo queue: driver fixed first: arrange rest. (3) Elders around a talking-drum circle: $(n-1)!$.

Memory trick: "TOGETHER: TIE ($1$ bundle) then TIMES internal. APART: ALL-minus-together. CIRCLE: minus-ONE ($n-1$!)."

JAMB trap warning: "A and B together" internal $2!$ forgotten (answers $6$ vs $12$ — JAMB lists both). And circular vs linear: JAMB's "round table" with $(n!)$ option traps; rotations don't create new seatings.

## 5. Concept 3 — Probability Laws: AND/OR, Independent/Exclusive

Intuition: AND chains multiply (both must happen — narrowing); OR alternatives add (either qualifies — widening, if exclusive).

Independent AND: two coins HH: $\tfrac12\times\tfrac12 = \tfrac14$. Die + coin (6 and H): $\tfrac16\times\tfrac12 = \tfrac1{12}$.

Mutually exclusive OR: die $1$ or $6$: $\tfrac16+\tfrac16 = \tfrac13$. General addition: $P(A\cup B) = P(A)+P(B)-P(A\cap B)$ — subtract overlap when NOT exclusive. Cards: $P(\text{red or king}) = \tfrac12+\tfrac4{52}-\tfrac2{52} = \tfrac{28}{52} = \tfrac7{13}$.

NOT exclusive trap: $P(\text{even or }>4)$ on die: evens $\{2,4,6\}$, $>4$ $\{5,6\}$: overlap $\{6\}$: $\tfrac36+\tfrac26-\tfrac16 = \tfrac46 = \tfrac23$. Listing $\{2,4,5,6\}$ confirms $4/6$ ✓ — list to verify!

Complement power: "at least one six in 2 rolls": $1-(5/6)^2 = 1-25/36 = 11/36$. "At least one head in 3 tosses": $1-1/8 = 7/8$.

Nigerian examples: (1) Betting: home-win AND over-2.5-goals at $0.5$, $0.6$: $0.30$ combined (independent-ish). (2) Baba Ijebu: "3 or 7" on two dice: count pairs ($2+6 = 8$ of $36$? pairs summing 3: 2; summing 7: 6; total $8/36 = 2/9$).

Memory trick: "AND = MULTIPLY (narrowing). OR-exclusive = ADD. OVERLAP? SUBTRACT it once. AT-LEAST-ONE = 1 − NONE."

JAMB trap warning: adding independent probabilities for AND ($P(HH) = 1/2+1/2 = 1$ — absurd, probabilities can't exceed 1!). Sanity: any computed $P > 1$ or $< 0$ is AUTOMATICALLY wrong — recheck operation. JAMB plants $>1$ options to catch adders.

## 6. Concept 4 — With/Without Replacement, Trees, Conditional Framing

Intuition: WITH replacement the pot refills (same fractions); WITHOUT, every draw eats (denominators AND numerators of drawn colour drop).

Bag 3R, 4B (7 total). With replacement: $P(R,R) = \tfrac37\times\tfrac37 = \tfrac9{49}$; $P(R,B) = \tfrac37\times\tfrac47 = \tfrac{12}{49}$ (order matters: $R$ then $B$).

Without: $P(R,R) = \tfrac37\times\tfrac26 = \tfrac6{42} = \tfrac17$. $P(R,B) = \tfrac37\times\tfrac46 = \tfrac{12}{42} = \tfrac27$. $P(\text{one each, any order}) = \tfrac27+\tfrac27 = \tfrac47$? Compute $B$ then $R$: $\tfrac47\times\tfrac36 = \tfrac{12}{42} = \tfrac27$: sum $\tfrac47$ ✓. Or $^3C_1{^4C_1}/{^7C_2} = 12/21 = 4/7$ ✓ — two routes agree.

Tree discipline: branch labels multiply along paths, add across target paths. "At least one red" without (2 draws): $1-P(BB) = 1-(\tfrac47\times\tfrac36) = 1-\tfrac27 = \tfrac57$.

Conditional framing: "given first is red, $P(\text{second red})$" $= 2/6$ (new pot 2R-4B). "Given at least one head in 2 tosses, $P(\text{both})$": reduced $S = \{HH,HT,TH\}$: $1/3$.

Nigerian examples: (1) Ayo game seeds drawn without replacement — pot shrinks. (2) CV screening: "given shortlisted…" — denominator is the shortlist, not all applicants.

Memory trick: "WITH = same fractions again. WITHOUT = minus-ONE from pot AND colour. GIVEN = shrink the WORLD first, then compute."

JAMB trap warning: without-replacement second denominator unchanged ($7$ again — the classic). And "one red one blue" order-free needs BOTH orders ($RB+BR$) — single-order answers are exactly half (JAMB lists them).

## 7. Six Worked Examples With Full Marking

**Example 1 (easy):** $^5P_3$, $^5C_3$. $P = 5\times4\times3 = 60$ [M1][A1]; $C = 60/6 = 10$ [M1][A1]. Wrong path: swapping formulas. Shortcut: $C = {^5C_2} = 10$ (smaller $r$).

**Example 2 (easy):** Die: $P(\text{even})$, $P(1\text{ or }6)$. Evens 3/6 $= 1/2$ [A1]; $1/6+1/6 = 1/3$ [A1]. Wrong path: $P(1\text{ or }6) = 1/6\times1/6$ (AND for OR).

**Example 3 (medium):** "LETTER" arrangements. $6!$ [M1]; divide $2!2!$ [M1]; $= 180$ [A1]. Wrong path: $6! = 720$ (ignores repeats).

**Example 4 (medium):** Bag 3R-4B, two draws WITHOUT: $P(RR)$, $P(\text{one each})$. $RR = \tfrac37\times\tfrac26 = \tfrac17$ [M1][A1]; $RB+BR = \tfrac27+\tfrac27 = \tfrac47$ [M1][A1]. Wrong path: denominator $7$ twice.

**Example 5 (hard / WAEC essay):** A,B together among 4 + committee cross-check: arrangements $12$ (bundle $3!\times2!$) [M1][M1][A1]; "at least one red in 2 draws without": $1-\tfrac47\times\tfrac36 = \tfrac57$ [M1][A1]. Wrong path: apart $= 24-6$ (forgot internal).

**Example 6 (hard / WAEC essay):** Cards: $P(\text{red or king})$. $P(R) = 1/2$ [M1]; $P(K) = 4/52$ [M1]; overlap $2/52$ [M1]; $= 1/2+1/13-1/26 = 7/13$ [A1][A1]. Wrong path: $1/2+4/52 = 15/26$ (double-counts red kings).

## 8. Diagrams

```diagram
[
  {"type": "box", "x": 80, "y": 200, "label": "order? prizes?"},
  {"type": "arrow", "x": 300, "y": 200, "label": "YES -> nPr"},
  {"type": "box", "x": 500, "y": 200, "label": "n!/(n-r)!"},
  {"type": "arrow", "x": 680, "y": 200, "label": "NO -> nCr"},
  {"type": "box", "x": 870, "y": 200, "label": "n!/r!(n-r)!"},
  {"type": "box", "x": 200, "y": 430, "label": "bag 3R4B tree"},
  {"type": "arrow", "x": 500, "y": 430, "label": "x along, + across"},
  {"type": "box", "x": 780, "y": 430, "label": "RR=1/7 one-each=4/7"}
]
```

*Caption — Choice flowchart (top) and probability tree (bottom). Students must write the order-test question and label every branch with its (shrinking) fraction.*

```diagram
[
  {"type": "box", "x": 100, "y": 300, "label": "bundle (AB) + 2 others"},
  {"type": "arrow", "x": 400, "y": 300, "label": "3! x 2!"},
  {"type": "box", "x": 640, "y": 300, "label": "12 together"},
  {"type": "arrow", "x": 800, "y": 300, "label": "24-12"},
  {"type": "box", "x": 930, "y": 300, "label": "12 apart"}
]
```

*Caption — Together/apart via bundling with complement check. Internal $2!$ must appear — its absence is the marker's first deduction.*

```diagram
[
  {"type": "box", "x": 120, "y": 300, "label": "at-least-one red?"},
  {"type": "arrow", "x": 380, "y": 300, "label": "1 - P(none)"},
  {"type": "box", "x": 600, "y": 300, "label": "1 - P(BB)"},
  {"type": "arrow", "x": 760, "y": 300, "label": "1-2/7"},
  {"type": "box", "x": 900, "y": 300, "label": "5/7"}
]
```

*Caption — Complement shortcut for at-least-one. What to label for full marks: the complement sentence, the none-path product with shrinking denominators, and the sanity check ($0 \le P \le 1$).*

What to label for full marks: order-test verdict, bundle box + internal factor, tree branches with updated fractions, complement line, sanity ($P \le 1$).

## 9. Solved Demo Exam Room

**WAEC essay (timed 9 minutes):** *"A bag contains 3 red and 4 blue balls. Two are drawn without replacement. Find (a) both red (b) one each (c) at least one red."* Minute 0–1: total $7$, state "denominators shrink" [M1]. Minute 1–3: (a) $\tfrac37\times\tfrac26 = \tfrac17$ [M1][A1]. Minute 3–5: (b) $RB+BR = \tfrac27+\tfrac27 = \tfrac47$ [M1][M1][A1]. Minute 5–7: (c) $1-P(BB) = 1-\tfrac27 = \tfrac57$ [M1][A1]. Minute 7–9: sanity all in $[0,1]$, sum of all cases ($RR+BB+\text{mixed} = 1/7+2/7+4/7 = 1$ ✓). Wrong-path autopsy: $7$ reused (with-replacement thinking); single order for (b) ($\tfrac27$ — half marks); direct counting for (c) (slower, error-prone). Speed shortcut: complement for (c) always.

**JAMB MCQ 1:** *"$^5C_3 =$ A) 10 B) 60 C) 20 D) 15."* Kill logic: B is $^5P_3$ (order trap); D is $^6C_2$-style arithmetic slip; C doubles. Live: $60/6 = 10$ → A.

**JAMB MCQ 2:** *"$P(HH)$ two coins: A) 1/4 B) 1/2 C) 1 D) 3/4."* Kill logic: C adds ($1/2+1/2$ — exceeds-1 alarm!); B is single coin; D is at-least-one. Live: AND multiplies → A.

## 10. Practice Set — 18 Questions

JAMB MCQs:

1. $^5P_3$: A) 60 B) 10 C) 20 D) 15 — **Answer A.** $5\times4\times3$. B is $C$.
2. $^5C_3$: A) 10 B) 60 C) 20 D) 30 — **Answer A.** $60/6$.
3. $P(HH)$: A) 1/4 B) 1/2 C) 1 D) 3/4 — **Answer A.** AND multiplies. C violates $P\le1$.
4. Die $1$ or $6$: A) 1/3 B) 1/36 C) 1/6 D) 1/2 — **Answer A.** OR adds (exclusive).
5. "LETTER": A) 180 B) 720 C) 360 D) 90 — **Answer A.** $720/4$. B ignores repeats.
6. $P(RR)$ with replacement (3R-4B): A) 9/49 B) 1/7 C) 6/42 D) 3/7 — **Answer A.** Same fractions. B is without.
7. $P(RR)$ without: A) 1/7 B) 9/49 C) 3/7 D) 2/7 — **Answer A.** $\tfrac37\times\tfrac26$.
8. At least one head (2 tosses): A) 3/4 B) 1/4 C) 1/2 D) 1 — **Answer A.** $1-1/4$.
9. $0!$ : A) 1 B) 0 C) undefined D) −1 — **Answer A.** Definition.
10. 5 round table: A) 24 B) 120 C) 60 D) 20 — **Answer A.** $(5-1)!$. B is linear.

WAEC structured:

11. Bag 3R-4B, two without replacement: $P(RR)$, $P(\text{one each})$, $P(\text{at least one R})$. [6] — M1 totals; M1 $RR$; A1 $1/7$; M1 both orders; A1 $4/7$; A1 $5/7$ via complement.
12. "LETTER" arrangements + A,B-together count among 4. [5] — M1 $6!$; M1 divide repeats; A1 $180$; M1 bundle; A1 $12$.
13. Cards $P(\text{red or king})$. [4] — M1 each term; M1 overlap; A1 $7/13$; A1 verification by listing (28/52).
14. Committee: 3 from 8; with designated head. [4] — M1 $^8C_3$; A1 $56$; M1 $\times3$; A1 $168$ (explain why $\ne {^8P_3}$).
15. Prove $P>1$ impossible: if a student gets $5/4$, diagnose. [3] — M1 probability bounds; M1 likely AND-added error; A1 corrected operation.

Fill in the blank:

16. $^nC_r = {^nC_{____}}$. — **Answer: $n-r$**.
17. $P(\text{at least one}) = 1 - P($____$)$. — **Answer: none**.
18. Circular arrangements of $n$: ____. — **Answer: $(n-1)!$**.

## 11. Misconception Clinic, Checklist, Formula Sheet, Bridge

| # | Wrong thinking | Correct thinking | Example |
|---|---|---|---|
| 1 | P when C needed | Order test first | Committee $= C$ |
| 2 | Together without internal | $\times$ internal $!$ | $3!\times2! = 12$ |
| 3 | Linear for round table | $(n-1)!$ | $24$ not $120$ |
| 4 | AND adds ($P = 1$) | AND multiplies | $1/4$, never $1$ |
| 5 | Denominator fixed without | Shrink both | $3/7\times2/6$ |
| 6 | One order for mixed | Both orders | $2/7+2/7$ |
| 7 | $P > 1$ accepted | Alarm: recheck | Bounds $[0,1]$ |
| 8 | Overlap ignored in OR | Subtract $P(A\cap B)$ | $7/13$ not $15/26$ |
| 9 | Direct at-least-one slog | Complement $1-P(\text{none})$ | $5/7$ fast |

Revision checklist: [ ] Order test asked [ ] Internal factorials [ ] Circular $(n-1)!$ [ ] AND×/OR+ chosen [ ] Overlap subtracted [ ] Denominators shrink [ ] Both orders for mixed [ ] Complement for at-least-one [ ] $P$ in $[0,1]$ sanity.

Formula sheet box: $^nP_r = \frac{n!}{(n-r)!}$ · $^nC_r = \frac{n!}{r!(n-r)!}$ · repeats $\frac{n!}{a!b!}$ · together: bundle $\times$ internal · $P = n(E)/n(S)$ · AND $P(A)P(B)$ (indep.) · OR $P(A)+P(B)-P(A\cap B)$ · complement $1-P$ · without: shrink pot.

Next-topic bridge: → `mth-statistics-central-dispersion.md` — probability needs data sense (relative frequency $\to$ probability); expected value $= \sum xP(x)$ merges averages with chance, and "at least one" logic returns in cumulative frequency.

## 12. Appendix A — Rapid-Fire Drill (24 in 10 Minutes)

1. $^5P_3$? — **$60$.**
2. $^5C_3$? — **$10$.**
3. $^8C_5$ shortcut? — **$^8C_3 = 56$.**
4. $8!/5!$? — **$336$.**
5. $0!$? — **$1$.**
6. "LETTER" arrangements? — **$180$.**
7. "MAMA" arrangements? — **$12$.**
8. A,B together of 4? — **$12$.**
9. A,B apart of 4? — **$12$.**
10. 5 round table? — **$24$.**
11. $P(HH)$? — **$1/4$.**
12. Die $1$ or $6$? — **$1/3$.**
13. $P(RR)$ with replacement (3R-4B)? — **$9/49$.**
14. $P(RR)$ without? — **$1/7$.**
15. $P(\text{one each})$ without? — **$4/7$.**
16. At least one head (2 tosses)? — **$3/4$.**
17. At least one red (2 draws, no replacement)? — **$5/7$.**
18. Cards $P(\text{red or king})$? — **$7/13$.**
19. $^nC_r$ formula? — **$n!/(r!(n-r)!)$.**
20. $P$ bounds? — **$0\le P\le1$.**
21. $^8C_3$ with designated head? — **$168$ ($\ne{^8P_3} = 336$).**
22. Circular $(n-1)!$ for 6? — **$120$.**
23. $P(\text{not }E)$? — **$1-P(E)$.**
24. Independent AND vs exclusive OR? — **Multiply vs add.**

## 13. Appendix B — Variant Bank (12 Twists Examiners Reuse)

1. "At most one" ($= $ none $+$ exactly one) — complement of at-least-two.
2. Three-draw without replacement (denominators $7,6,5$).
3. Conditional "given first is red" (shrink world to 2R-4B).
4. Committee with quotas ("at least 2 women of 5 from 4W-3M" — cases $2W1M + 3W$).
5. Arrangements with VOWELS together (bundle vowels: $2!\times$? internal orders).
6. Digits without repetition ("how many 3-digit numbers from 1–5?" — $^5P_3 = 60$).
7. Repeated digits allowed ($5^3 = 125$).
8. Dice sums (pairs counting for 9: $4+5,5+4,6+3,3+6 = 4/36$).
9. "Both defective" factory batches (hypergeometric without replacement).
10. Expected value ($\sum xP(x)$) as extension.
11. Odds ↔ probability ($3/1$ odds $\Rightarrow P = 1/4$).
12. "Given at least one head (2 tosses), $P(\text{both})$" — $1/3$ (reduced $S$).

## 14. Appendix C — Speed Sheet + Cross Links

- Order test first (prizes→P, crews→C); $P = r!\times C$.
- Together: bundle × internal; apart: total − together; circle: $(n-1)!$.
- AND×, OR-add (exclusive), overlap−, at-least-one $= 1−$none.
- Without: shrink pot + colour; both orders for mixed.
- Sanity $P\le1$; tree branches labelled with updated fractions.
- Cross links: counting → binomial coefficients (further maths); relative frequency → probability (statistics); expected value → mean; tree logic → conditional probability chains.

## 15. Appendix D — 5 Challenge Problems (WAEC Essay Level)

1. Committee quotas: 4W-3M, choose 5 with at least 2W. Cases: $2W3M$: $^4C_2{^3C_3} = 6$ [M1]. $3W2M$: $4\times3 = 12$ [M1]. $4W1M$: $1\times3 = 3$ [M1]. Total $21$ [A1]. Check vs $^7C_5 = 21$ — equals?! $^7C_5 = 21$: at-least-2W here is ALL ($3M$ max means $\ge2W$ always) [A1-insight]. Lesson: sanity-check against total.
2. Three draws without replacement (3R-4B): $P(RRR)$. $\tfrac37\times\tfrac26\times\tfrac15 = \tfrac6{210} = \tfrac1{35}$ [M1][M1][A1]. Check $< P(RR) = 1/7$ ✓ (longer chains shrink) [A1]. Lesson: denominators $7,6,5$.
3. Dice: $P(\text{sum }9)$ two dice. Pairs: $(3,6),(4,5),(5,4),(6,3) = 4$ [M1][M1]. $4/36 = 1/9$ [A1]. Verify symmetry with sum $5$ ($1,4/2,3/3,2/4,1 = 4/36$ ✓ mirror) [A1]. Lesson: list ordered pairs; dice are ordered.
4. Odds $3/1$ → probability; then accumulator of two $50\%$ legs. $P = 1/(3+1) = 1/4$ [M1][A1]. Accumulator: $0.5\times0.5 = 0.25$ (decimal odds $4.0$) [M1][A1]. Lesson: odds $a/b \Rightarrow P = b/(a+b)$; legs multiply.
5. Factory: 5% defective, sample 3 without replacement (large batch): $P(\text{all good})$. $\approx 0.95^3 = 0.857$ [M1][A1]. Exact hypergeometric $\approx$ same (large $N$) [M1]. $P(\text{at least one bad}) = 1-0.857 = 0.143$ [A1]. Lesson: large-batch ≈ with-replacement.

## 16. Exam-Day One-Page Recall

- Order test (prizes→P, crews→C); $P = r!C$; repeats divide.
- Together bundle×internal; apart total−together; circular $(n-1)!$.
- AND× / OR-add-exclusive / overlap− / complement for at-least-one.
- Without: shrink pot+colour; mixed needs both orders; tree labelled.
- Sanity $0\le P\le1$; list small spaces to verify ($\{HH,HT,TH,TT\}$).

## 17. Paper-Pattern Map + Final 10 Checks

- WAEC Q-pattern: (a) $nPr/nCr$ evaluate (2) + (b) restricted arrangement (4) + (c) replacement problem (5) + (d) at-least-one (3).
- JAMB pattern: $P$-vs-$C$ MCQ + repeated-letters MCQ + coin/die MCQ + weekday-style? no — tree-shrink MCQ.
- Marks hide in: order-test sentence (1), bundle+internal (1–2), tree branches (2), complement line (1), sanity $P\le1$ (1).
- Time split (13 marks): counting 3 min, restrictions 4, replacement 4, at-least-one 2.
- If counting explodes: list the space for $n\le8$ outcomes — brute force verifies formulas.
- Final 10: (1) order tested? (2) internal factorials? (3) circular $-1$? (4) AND×/OR+? (5) overlap subtracted? (6) denominators shrink? (7) both orders (mixed)? (8) complement used? (9) $P$ in $[0,1]$? (10) committee-head counted?
