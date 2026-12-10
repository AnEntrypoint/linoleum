# Mace verdict, R2

## Anchor used
The Principles of Universal Design (Ronald Mace et al.).

## Observed
- HEAD 1e386ee; desktop-05 and desktop-08 (1280 x 800), phone-05 to phone-08 (390 x 844).
- index.html line 84: four-button actions row; line 43: pane overflow hidden.
- index.html lines 1764-1765: silence lane segments are a gradient with no text; line 159: forced-colors drops backgrounds.

## Findings
- F1 [defect] Desktop cards clip the fourth action: "Remove" reads "Re". The harness ovf 0 checks the page, not the card.
- F2 [defect] Under forced colours a silence lane segment shows no hatch and no text; only a tooltip names it.
- F3 [claim] The silence card keeps its dashed border and " · silence" label, so it passes.
- F4 [praise] Focus ring 2 px #a9c4ff on #171a21, line 157.
- F5 [praise] Lane clips carry numbers and cards carry source names beside colour.

## Verdict: OBJECT

## Requested change
- F1: wrap the actions row below the card width, and count clipped buttons in the desktop check.
- F2: give silence segments text or a border that survives forced colours.
- F3 to F5: none.
