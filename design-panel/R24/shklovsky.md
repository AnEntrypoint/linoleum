# Critic: Shklovsky (anchor), round R24

Observed:
- 390 renders: m55-phone-24/phone-02 (queue cue), phone-08 (chip rows, "More below"), phone-09 (undo), phone-12 and phone-12b (status, Scene 3 tag), phone-13 and phone-13b (removal). 360: m55-phone360-24/phone-12. 1280: m55-desktop-24/desktop-08, desktop-12. Results JSON: statusScrollW equals statusClientW at 390 (366), 360 (336) and 1280 (1256); ovf 0.
- /config/linoleum/site/index.html:77 (.bc-clip margin-left 8px), :149 (.status still two-line clamp), :296 (tag text), :1678 (cut floor 0.005), :1757 and :1761 (largest cut; "scene N" counts enabled scenes), :1955 (cutNote on each card), :2030-2042 (overlapsOnA), :2362 (card numbers count all scenes).
- AGENTS.md:95 ("by up to 0.03 s"). DESIGN-LOG M52. The brief is the R3 brief; the R23 verdict is the anchor.

Findings:
F1 [praise] R23 F1 and F2 hold: undo names the clip (phone-09); the lanes show "More below" (phone-08).
F2 [praise] R23 F3 is resolved: the status drops file names, and the full sentence fits two lines at 390 and 360 (phone-12, 360 phone-12; scroll equals client width).
F3 [praise] R23 F4 and F5 are resolved: each shortened card carries its own tag (phone-12b, desktop-12), and the chip number clears the playhead by 8 px (phone-08, desktop-08).
F4 [defect, non-blocking] Both phone cards read 0.08 s, but the status names scene 4 (:1757 compares unrounded values). The status counts enabled scenes and the cards count all, so a Leave out above the worst cut sends the reader to the wrong card.
F5 [claim] M52 gives the phone cut as -0.072 s from 33.325 against 33.35, which is -0.025 s. The status reads 33.33 against 33.35. AGENTS.md:95 still says "up to 0.03 s", which M52 corrected.
F6 [claim] Holds: the 5 s and 8 s overrules (overlapsOnA plays only over same-source Main scenes), the other-source overrule (all three sources are 640x360), and the concurrent-band deferral (AGENTS.md is 29993 of 30000 bytes). The cut-floor reason is wrong: the floor drops anything under 0.005 s, not only exact zeros.
F7 [claim] R23 F6 is partly open: item-7 captures sit under evidence/M50, not M51; no 8 s or two-clip render; the waiting line (:150) was not re-tested with a 41-character name.

Verdict: ACCEPT. No blocking item; R23's blocking F3 is resolved.

Requested change:
1. :1761 use the card's own index, and show the same precision on the card and the status.
2. Correct the M52 phone figure and AGENTS.md:95 to the measured 0.08 s and 0.09 s.
3. Correct the 0.005 s floor reason in M52.
4. File the item-7 captures under evidence/M51 or cite M50; re-test the waiting line with a 41-character name at 360.
