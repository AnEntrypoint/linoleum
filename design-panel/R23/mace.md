# Critic: Mace (anchor), round R23

Observed:
- site/index.html L73 (.bc-row z-index 1); L156-157 (import queue capped at 45%); L885 and L925 (removal statuses name the clip); L1675 (cut list drops entries under 0.005 s); L1756-1759 (export status, state.exportCuts); L1952 (cutNote card tag); L2386 and L2389 (More below cues).
- Fresh renders, m53-phone-23: phone-02, phone-08, phone-09, phone-12. m53-desktop-23: desktop-08, desktop-12.
- 10x crops of the row number at 0 s: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/mace-r23/desk08-num-10x.png and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/mace-r23/phone08-num-10x.png.
- /config/linoleum/AGENTS.md L95-96: no concurrent band. design-panel/evidence/ holds M37 to M50 only, no M51 folder.

Findings:
F1 [praise] R22 F3 (blocking) is resolved on the status line. phone-12 and desktop-12 read in full, two lines at 390, and the "by 0.00 s" entries are gone (L1675). The status names only the largest cut; other shortened scenes show "Cut S s at export" on their cards (L1952; desktop-12 Scene 3). No 390 render shows a card tag.
F2 [praise] R22 F4 is resolved. Undo and redo name the clip (phone-09, "Undid adding Overlay 2 clip 1 (kitchen.webm)."); removal names it at L885 and L925.
F3 [defect] R22 F1 and M51's "numbers not covered" claim are not met. At 0 s the playhead line still crosses the row number on both viewports (desk08-num-10x.png, phone08-num-10x.png). Non-blocking: the bar shows the same number.
F4 [defect] R22 F2 is open. At 390 the queue shows no file rows and no cue (phone-02); the names appear only in the status line.
F5 [claim] Item 7 recapture is not done: no 5 s uncovered capture and no differing Main source. M51's captures are not saved under evidence/.
F6 [claim] M51 gives 0.03 s as the largest cut, but phone-12 shows 0.05 s. AGENTS lacks the concurrent band (R21 request). F56 stays open with no owner ruling on carryOverrun.

Verdict: ACCEPT. No finding is a blocking defect, so R23 is quiet and is the first quiet round after R22. The R22 blocker is resolved on the status line; the card route at 390 needs its capture (requested change 1).

Requested change:
1. Capture the Scenes tab at 390 after an export and show the "Cut S s at export" tags.
2. Move the overlay row numbers clear of the 0 s playhead, or correct M51's claim.
3. Give the 390 import queue a scroll cue, or show its file rows.
4. Recapture item 7 at 5 s (uncovered) and with a Main source that differs from the overlay; save under design-panel/evidence/M51.
5. Add the concurrent band and the 0.05 s largest cut to AGENTS; record the owner ruling on carryOverrun.
