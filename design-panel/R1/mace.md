# Mace critic, R1

## Anchor used
The Principles of Universal Design (Ronald Mace et al.): perceptible information, tolerance for error.

## Observed
- index.html:155-157: focus outline, reduced-motion and forced-colors rules.
- index.html:1706-1727: cards reorder by drag only.
- index.html:84: action gap 4 px.
- index.html:2072-2074: play button has glyph and aria-label.
- #levelMeter: title only.
- DESIGN-LOG "Measurement after M8": forced-colors not probed.

## Findings
- F1 [praise] Off and silence states carry text and a dashed border.
- F2 [defect] Scene reorder needs a pointer; arrows move selection only.
- F3 [defect] Active scene shows by border colour alone, which forced-colors overrides (CSS reading).
- F4 [defect] Action buttons sit 4 px apart; the 24 px spacing check fails.
- F5 [claim] Level meter has no text or role.
- F6 [praise] Play button changes glyph and label; reduced-motion removes transitions.

## Verdict: OBJECT

## Requested change
- F1: none.
- F2: add move-up and move-down buttons to each card.
- F3: add a text or outline marker to the active card that survives forced-colors.
- F4: raise the action gap to 24 px.
- F5: give #levelMeter role="meter" and a text value.
- F6: none.
