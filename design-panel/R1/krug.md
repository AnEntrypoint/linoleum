# Krug verdict, R1

## Anchor used
Don't Make Me Think (Krug): five-second test; no decoding before acting.

## Observed
- phone-00, desktop-00: "Choose files" is the one blue button.
- phone-05 (file queued): stack shows a sliver of card 1.
- Cards say "To B / To C / On / Remove" (index.html 1720-1726); lanes say "Overlay 1 / 2" (line 1789).
- Empty phone page repeats three hints; status says "Drop a video file".

## Findings
- F1 [praise] First action and the three import modes are obvious.
- F2 [defect] "To B/To C" versus "Overlay 1/2": two names for one thing.
- F3 [defect] "On" is a state worded as a button.
- F4 [defect] Queue squeezes the phone stack to a sliver.
- F5 [defect] Empty page repeats itself; "Drop" is moot on a phone.
- F6 [claim] F27 tab tax is real; F16 costs trust.

## Verdict
OBJECT

## Requested change
- F2: "To Overlay 1 / To Overlay 2".
- F3: "In sequence" / "Left out".
- F4: minimum stack height; queue scrolls.
- F5: one hint; status "Choose a file or paste a URL".
- F6: one tab stop per card.
