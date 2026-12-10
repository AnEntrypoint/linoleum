# Critic: Inclusion (Mace), R3

## Anchor used
The Principles of Universal Design, principles 2 and 7.

## Observed
- index.html:158: focus ring 2px #a9c4ff, shown on every Tab stop at 1280 and 390 px.
- index.html:33, 86, 155: 44 px targets.
- index.html:159-160: reduced-motion and forced-colors rules, confirmed by emulation.
- m12-phone/phone-05-stack-two-sources-speech.png.

## Findings
- F1 [praise] Focus visible on every stop, both sizes, under forced colours.
- F2 [praise] 44 px targets with 24 px spacing.
- F3 [praise] Colour has second channels: clip numbers, source names, the word "Silence".
- F4 [defect] phone-05: the Find speech status's last line is cut under the tab bar.
- F5 [defect] phone-05: the silence card's action row is cut at the stack edge.
- F6 [claim] Four Tab stops per card (F27): accepted.
- F7 [claim] Monitor below the stack (F38): accepted.

## Verdict
OBJECT (F4, F5).

## Requested change
- F1-F3, F6, F7: none.
- F4: keep the status clear of the tab bar.
- F5: scroll the card with block "end" or add padding.
