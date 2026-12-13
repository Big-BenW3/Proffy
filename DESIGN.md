# Design

<!-- impeccable:design-schema 1 -->

## World

Sky Lemon classroom: airy sky-tinted ground, lemon highlighter accents, ink outlines. Baloo 2 display + Nunito body. Chibi chunky Proffy everywhere-buddy. Double-bezel cards, pill CTAs with nested icon dots. 3D depth field (orbs + warp starfield) on hero only.

## Tokens

- ink #1F2937, cream #FFF9F0, lemon #FDE047, sky #E0F2FE
- --ease-out cubic-bezier(0.23,1,0.32,1); UI ≤250ms; press scale(.97) 100-160ms; stagger 30-80ms
- transform/opacity only; hover gated (hover:hover)+(pointer:fine); reduced-motion gentler

## Surfaces

- Landing (Persuade): one-viewport hero, centered headline with box-decoration-clone highlight, Start/LogIn pills, 4 clay+sticker corners; sandbox stage; 7 subject bezels; footer.
- Onboarding (Operate): full-screen fun 5 steps, progress dots, roast slider capped 3 for 16-17, wardrobe spin to first lesson.
- Learn (Operate/Read): mini mascot + unified cream board (KaTeX $$, Rough.js underlines) + speech bubble + JAMB/WAEC toggle + Be Nice + Funny/Too harsh + mastery chips.
- Dashboard (Operate): 7 cards with locked/learning/shaky/solid chips + SM-2 lines.

## Provenance

- Screenshots: .impeccable/review/desktop.png, mobile.png (Playwright, reduced-motion)
- Detector: clean [] on page/globals/mascot + full repo
- Tests: 21 passed desktop+mobile+screenshots; turn API, distress→empathetic, roast off verified
