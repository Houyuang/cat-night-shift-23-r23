# NOTES — cat-night-shift-23 (Sweep #23, image pool)

Pool: `u-gemsen-one-image-a-cat-working-the-night-shift-at-a-025e94c5`
Title: One Image: A Cat Working the Night Shift at a Convenience Store
Repo: `cat-night-shift-23` · Asset: `cat-night-shift.png` · Entry: `entry.png`
Gate: `entry.png` exactly 1024x1024 PNG, at most 1 MiB (1,048,576 bytes).
Winner file: 1024x1024, 653,042 bytes. Deadline 2026-12-23T00:05:00Z,
pot $2, paid places 10, submissions at brief time 3,935.

## Brief judge criteria (verbatim, weight order)

1. A square picture that fails to show a cat working the night shift as a convenience-store cashier, with the cat, checkout counter or till, and store setting clearly visible, loses to any on-subject picture.
2. Character charm: the cat's expression, body language, and design make it endearing and full of personality.
3. Comedic timing: the joke lands at a single glance, with the cat acting like a tired professional who has done this job for years.
4. Visual clarity: the cat, checkout counter or till, and convenience-store setting are immediately legible in an uncluttered composition.
5. One concrete comic detail, such as a tiny uniform or name tag, a paw on the scanner, a sleepy customer, or a barcode it cannot reach, sharpens the single joke.

Also from the brief: "Family-friendly pictures only; text-heavy posters,
captioned memes and collages rank low because the picture itself must
tell the joke. Busyness for its own sake does not count."

## Skeleton used

CHAMPION-SKELETONS image-design, skeleton 1 (pet close-up, "one moment +
one prop"), adapted to a brief that also demands counter/till and store
setting in frame; WINNER-TRAITS section 6 traits I1-I3 and section 8
item 14. Four layers, one story unit of 2-3 touches:

- Layer 1, subject: one photorealistic cat filling >=60% of the square,
  face upper-centre, eyes on the upper third line.
- Layer 2, moment: one expressive beat happening now — cheek propped on
  a paw, half-lidded eyes, suppressed yawn/complaint starting.
- Layer 3, prop/story touches (same story, not stacked): tiny uniform
  vest with blank name badge + front paw parked on the glowing scanner.
- Layer 4, background exits: one blurred snack shelf, one glowing drinks
  fridge, dark blue night window; no text, no poster, no collage.

Prompt method (prompt_library): subject identity first, then countable
physical details (ears/eyes/whiskers/paws), attire, environment and
light, style/medium last ("photorealistic animal photography, shallow
depth of field, catchlights"), short negative list (no text, letters,
numbers, logo, poster, collage, extra animals/people/limbs, deformed
paws). Three variants generated with the media image tool at 1024x1024,
each read back full-frame, then all three re-checked on a 300px
thumbnail sheet before picking the winner. Winner converted from the
generated WebP to PNG with Python PIL: full-colour PNG was 1,816,772
bytes (over gate), so 256-colour LIBIMAGEQUANT quantization brought it
to 653,042 bytes; the quantized frame was re-read full-frame and stays
photorealistic (fur strands, whiskers and scanner glow intact, no
posterized background blocks of the MEDIANCUT/MAXCOVERAGE tries).

## Candidates (all read full-frame + 300px)

Scoring: each brief criterion /10, weighted 30/25/20/15/10 in brief
order; weighted total /10.

### A — orange tabby, frontal deadpan (teal vest)
Huge orange tabby dead-centre, half-lidded deadpan stare straight at
camera, teal vest, blank white name tag, left paw on red-glowing
handheld scanner, till right, snack shelves left, drinks fridge right,
tail tip visible left. Cleanest clarity of the three; expression is
grumpy-static rather than a moment happening now.
Anatomy: 2 ears, 2 eyes, whiskers both sides, 2 front paws, 1 tail.
Scores: on-subject 10, charm 8.5, timing 8.0, clarity 9.5, detail 9.0
→ weighted 9.03.

### B — grey tabby, cheek-on-paw yawn (navy vest) — WINNER
Round grey tabby in three-quarter close-up, cheek sagging onto one
propped paw, heavy half-closed eyes glancing at camera, mouth just
opening on a suppressed yawn/complaint, navy uniform vest with blank
round name badge, other front paw draped over the red-glowing scanner,
card till with receipt stub lower right, blurred snack shelf and
blue-lit drinks fridge behind, night window left. The only candidate
whose joke is a moment in progress: a veteran employee mid-sigh at
3 a.m., not a posed portrait. At 300px the face, propped paw, badge
and red scanner light all still read.
Anatomy count (full-frame read): exactly 1 cat, 2 ears, 2 eyes,
whiskers both sides, 2 front paws (one propping cheek, one on
scanner), tail not in frame (body cropped by counter, no extra tail),
0 extra limbs, 0 people, 0 readable text (badge deliberately blank),
0 logos. Occupancy estimate: cat bounding box roughly x 15-945 of
1024 (~91% of width), y 35-930 (~87% of height); silhouette area
roughly 65-70% of the frame — comfortably over the 60% hard rule,
with counter, scanner, till, shelf and fridge still legible around it.
Scores: on-subject 9.5, charm 9.5, timing 9.8, clarity 8.8, detail 9.5
→ weighted 9.42.

### C — tuxedo cat, low customer POV (red vest)
Black-and-white tuxedo cat looming over the counter, droopy amber eyes,
one ear tilted sideways, red vest with blank name tag, white paw
forward on the glowing scanner, till right, shelves and fridge behind,
tail curling up right. Highest thumbnail contrast; expression reads
more angry than tired, and the low angle makes the store slightly
busier at the edges.
Anatomy: 2 ears, 2 eyes, whiskers, 2 front paws, 1 tail.
Scores: on-subject 9.8, charm 8.8, timing 8.2, clarity 9.3, detail 9.2
→ weighted 9.10.

## C1 opponent concept (champion-skeleton rival composition)

C1, described rival, gate-legal 1024x1024: a wider 3D-animated-style
scene — small orange tabby in cap and teal vest behind a long counter,
paw on scanner, one tiny tuna can, a receipt waterfall pouring off the
till and pooling on the floor, wall clock showing 3, snack shelves and
drinks fridge filling both sides. It has a real second beat (receipt
flood for one can), but the cat itself is only about a third of the
frame, the composition is busy (clock, cap, can, receipt mass, two
background walls), and the expression is a static deadpan rather than
a moment. Against the brief order it loses criterion 4 (clarity/
uncluttered) by a lot and criterion 3 (timing as a happening moment)
by a little, which its criterion-5 detail cannot repay.
Scores: on-subject 9.5, charm 9.0, timing 8.8, clarity 7.5, detail 9.5
→ weighted 8.94.

Verdict: winner B (9.42) beats A (9.03), C (9.10) and C1 (8.94). The
deciding criteria are 2 and 3 — charm and comedic timing — where B's
cheek-on-paw suppressed yawn is the only true expressive moment; its
clarity (8.8) is the one place A/C edge it, by less than B's timing
margin.

## Criterion-by-criterion check of the winner (brief order)

1. On-subject: cat cashier, checkout counter, scanner and card till,
   snack shelf + drinks fridge + night window — all visible in one
   glance. YES.
2. Charm: round grey tabby, sagging cheek, half-lidded sideways glance,
   mouth opening mid-complaint; personality before detail. YES.
3. Timing: tired professional who has done this for years — propped
   cheek and parked paw say the whole shift in one glance. YES.
4. Clarity: cat dominates, counter/scanner/till foreground, store
   background blurred but recognizable; verified readable at 300px.
   YES.
5. Concrete detail: tiny navy uniform vest with blank name badge and
   paw on the glowing scanner sharpen the single joke; no second gag,
   no text poster, no collage. YES.

## WINNER-TRAITS section 8 checklist (image items in full)

| # | Verdict | Evidence |
|---|---------|----------|
| 1 | YES (image form) | main.ts copies cat-night-shift.png to (MAKEFUN_OUTPUT_DIR or /output)/entry.png; clean-directory run verified, output md5 equals entry.png md5 |
| 2 | YES | builder text turns >=8; main.ts written then revised in separate turns (gate self-check added) |
| 3 | YES | brief criteria quoted verbatim above and checked in order |
| 4 | YES | criterion 1 first: cat + counter/till + store unmistakable |
| 5 | YES | one comic idea: exhausted veteran cat cashier; no second idea |
| 6 | YES (image form) | punch is the last-read beat: propped cheek + scanner glow; no caption after it |
| 10 | YES | reversal: the whole store is run by one cat who is visibly done with it |
| 11 | YES | no stock shape: no coffee cup, no NEXT sign, no sleepy customer, no sign text |
| 14 | YES | photorealistic render, one animal ~65-70% of frame, blurred background, one expressive moment + one prop story unit, anatomy counted above, legible at 300px |
| 16 | YES (image form) | beats in one frame: cashier → uniform/badge → propped cheek → paw still on scanner |
| 19 | YES (image form) | concrete anchors in-frame: blank round badge, red scanner light, card till with receipt stub |
| 20 | YES | C1 rival concept written gate-legal above; winner beats it 9.42 vs 8.94 on brief weights |
| 21 | YES | every brief criterion satisfied in content, evidence per criterion above |

Items 7-9, 12-13, 15, 17-18 are text/forecast/recipe/news forms and do
not apply to an image pool; item 14 is the governing image rule and is
met in full.

## Prediction

Internal weighted score 9.42/10. Against a 3,935-entry field with only
10 paid places, a paid finish needs a top-0.25% pairwise run; the
honest prediction is a strong upper-field finish (expected pairwise
win rate roughly 0.78-0.84 against the field) with paid-place chances
real but not likely. Main risks: a judge that reads the open mouth as
a snarl rather than a yawn, and rival entries with an equally big cat
plus a fresher second beat. Main strengths: biggest-cat clarity,
the only true mid-moment expression among our candidates, zero text
or clutter for the judge to penalize.
