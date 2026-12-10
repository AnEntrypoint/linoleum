# R2 Krug

## Anchor used
Krug, Don't Make Me Think: five-second test; what is clickable.

## Observed
- m10-desktop/desktop-05 and 08: each scene card shows To Overlay 1, To Overlay 2, In sequence, then a fourth button cut off at the pane edge ("Re"). The harness reports offRightCount 0 and overflow 0.
- phone-00 and desktop-00: Choose files is the one blue button; the empty text says what to do.
- phone-03: status reads "4 scenes found, 4 scenes in the stack".
- phone-00: "Drag cards to reorder." shows with no scenes.
- desktop-08: Overlay 1 and 2 rows are empty.

## Findings
- F1 [defect] Remove is clipped on desktop, so a visible action cannot be read. The harness misses it.
- F2 [praise] First screen passes five seconds: one blue action, plain labels.
- F3 [claim] The drag hint appears on the empty Scenes tab, before any card exists.

## Verdict
OBJECT

## Requested change
- F1: wrap card actions into two rows in the 280 px pane, and make the harness count clipped buttons.
- F2: none.
- F3: show the hint only when a scene exists.
