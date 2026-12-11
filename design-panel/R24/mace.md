# Critic: Mace (anchor), round R24

Observed:
- m55-phone-24: phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b. m55-phone360-24: phone-02, phone-12. m55-desktop-24: desktop-08, desktop-12.
- Crops: scratchpad r0/r24crops/phone08-row-5x.png, desk08-row-8x.png, phone02-cue-2x.png.
- site/index.html L77 (.bc-clip margin-left 8px); L156-158 (queue cue); L1678 (cut floor 0.005); L1757-1762 (largest cut, exportCuts); L2030-2042 (overlapsOnA); L2413-2419 (syncScrollCues).
- AGENTS.md is 29993 bytes. ffprobe: kitchen, street and nature are 640x360.

Findings:
F1 [praise] R23 F1 and F2 hold. phone-12 and desktop-12 status read in full at 390 and 360. phone-13 names the removed clip. phone-13b has no stale cut tags.
F2 [praise] R23 F3 is resolved. The row number clears the 0 s playhead by 6 css px at 390 and at 1280 (crops).
F3 [praise] R23 F4 is accepted as ADAPT. The sticky "More below" cue shows at 390 and 360 with two files waiting.
F4 [defect, non-blocking] The cue does not hide what sits under it. At 390, mode-button outlines show beneath the cue text. At 360, the "Add all as" row is cut in half under the cue.
F5 [defect, non-blocking] phone-12b tags scene 3 "Shortened 0.08 s", and the status names scene 4 at 0.08 s. The comparison uses unrounded values, so the display cannot show which is larger.
F6 [claim] The R23 F5 overrule holds: the three assets are 640x360, and overlapsOnA draws only same-source Main spans.
F7 [claim] The cut-floor overrule holds, but M52's "drops only exact zeros" is wrong. L1678 drops differences under 0.005 s.
F8 [claim] The concurrent-band deferral rests on a measured 29993 bytes, but the 30000-byte limit has no source in the repo. carryOverrun stays with the owner.

Verdict: ACCEPT. No blocking defect, so R24 is quiet. It is the first of the two quiet rounds R25 must match.

Requested change:
1. Keep the queue cue from overlaying rows (F4).
2. Show the tie or three decimals in the status (F5).
3. Correct the "exact zeros" wording (F7) and name the byte-limit source (F8).
