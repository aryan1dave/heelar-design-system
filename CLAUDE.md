# Heelar — project conventions

## Casing — never all caps
Sentence case for everything user-facing: labels, eyebrows, buttons, nav,
section headers, status pills. Start with a capital letter; never use
ALL CAPS, and never use `text-transform: uppercase` in CSS. Eyebrows/kickers
read as sentence case with subtle letter-spacing (~.04em), not tracked caps.
Title case is reserved only for proper nouns / product names
(Heelar Bazaar, Creator Studio, the Five Pillars).

## Refund / reassurance blocks
Don't use the tinted-panel + colored-icon-disc pattern (reads as generic /
AI-generated). For money-reassurance (e.g. "a full refund is on its way"),
use a clean treatment: a hairline divider + a simple royale-green check +
plain text on the card's own surface. Amber stays for the warning framing
(eyebrow, border); the reassuring refund line itself uses the calm green check.

## Color
Use only design-system tokens (heelar-tokens.css). No red anywhere user-facing —
warm amber (`--amber` / `#B45309`) stands in for errors/destructive. Royale
green is the anchor; the four content accents (session green, course purple,
workshop orange, circle teal) + journey terracotta are exhaustive.
