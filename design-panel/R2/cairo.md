## Anchor used
How Charts Lie (Cairo): every printed figure traceable to its source.

## Observed
- m9/m10 phone JSON: stack 276 to 360 px; no targets under 44 px, no overflow, no page errors.
- index.html:47 (32vh) and :152 (22vh) give 84 px, matching the delta.
- desktop-08 PNG: Overlay 1 and 2 lanes empty; phone step 08 segBC 0.
- Desktop export: 34.44 s (ffprobe); UI reads "0:33.3 total".
- desktop-08 Main lane: clips 7, 9, 11 unnumbered.

## Findings
- F1 [praise] M10 stack and target figures reproduce.
- F2 [defect] Step 08 "overlay-tracks-b-c" shows no overlay clip.
- F3 [defect] Export is 1.1 s longer than the timeline total, unexplained.
- F4 [praise] Ellipsis claim holds; remaining "..." are JS (index.html:514, 644, 1462, 1463).
- F5 [defect] Clip numbers 7, 9, 11 not printed.

## Verdict
OBJECT

## Requested change
- F1: none.
- F2: Re-shoot step 08 with a placed B and C clip.
- F3: Record export length against timeline total, or fix the gap.
- F4: none.
- F5: Print every clip number.
