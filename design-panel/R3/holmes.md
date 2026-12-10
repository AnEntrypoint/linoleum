## Anchor used

Mismatch (Kat Holmes).

## Observed

- phone-05 (390 px): the Find speech status is cut by the tab bar.
- index.html:185, 1999: import glosses render only as title attributes.
- index.html:2043: the network note is a title attribute.
- index.html:1729: toggle text flips; accessible name does not.

## Findings

- F1 [defect] The phone status line hides its silence gloss.
- F2 [defect] Import modes are explained only on hover.
- F3 [defect] Find speech's network load shows only on hover.
- F4 [claim] Overlay 1 and 2 are explained only on the Tracks tab.
- F5 [claim] Toggle text and accessible name disagree on state.
- F6 [praise] Empty-state copy, the live status and per-card names carry the flow.

## Verdict: OBJECT

F1 to F3 hide explanations from touch users.

## Requested change

- F1: give the status line its own row so the sentence shows at 390 px.
- F2: render each mode's desc under its button.
- F3: say "needs network" in the visible label or status.
- F4: define overlays in visible text on the Scenes tab.
- F5: keep the visible label fixed; let aria-pressed carry state.
- F6: none.
