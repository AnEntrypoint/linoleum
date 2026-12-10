# Bringhurst critic, R1

## Anchor used
The Elements of Typographic Style (Bringhurst): figures, rag, type serving the words.

## Observed
- CSS font sizes: 12, 14, 16 px only.
- Phone tab "Scenes 2 +1" (index.html:1978); pane head "SCENES (2/2)" (phone-03).
- Timeline "0:00" start, "0:16.0 total" end (desktop-03; index.html:1767).
- Pane-foot hint (index.html:2060) breaks "← →" and "set in" from their words (desktop-03).
- Status strings use "...".
- Trim nudges use true minus "−0.1 s", tabular figures.

## Findings
- F1 [praise]: three-step type scale holds.
- F2 [defect]: counts and times each use two forms.
- F3 [defect]: hint splits "← →" and "set in / or out" across lines.
- F4 [defect]: "..." where "…" belongs.
- F5 [praise]: true minus and tabular figures in trim values.
- F6 [claim]: "Remove" label appears to touch its button edge (desktop-03), judged by eye.

## Verdict
OBJECT

## Requested change
- F1: none.
- F2: one count form, one time precision.
- F3: no-break spaces in "← →", "I / O" and "set in or out".
- F4: use "…".
- F5: none.
- F6: more button padding at 1280 px.
