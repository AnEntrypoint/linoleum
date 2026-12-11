# Critic: Mace (anchor), round R22

Observed:
- site/index.html: .scroll-cue and .lanes-scroll L65-67; .import-queue max-height 45% L155; removal status L880; carryOverrun L1637; shortened.push L1669 (fires on any carry above zero); status append L1750.
- Renders m52-phone: phone-02, phone-06, phone-08, phone-09, phone-12 (results JSON). Renders m52-desktop: desktop-02, desktop-08, desktop-09, desktop-12.
- Evidence M50: 390 and 1280 partial-0s and partial-2s lanes and monitor PNGs.

Findings:
F1 [praise] Items 1, 3 and 4 hold: no fade; "More below" on the lanes (phone-08) and Trim (phone-06); each overlay row has its bar, tick and controls, and no Remove leaves the pane. Overlay 2 still sits below the fold at 390 (302 px of content in 213 px), so the cue is the only fix. The playhead at 0 s covers the row number (desktop-08).
F2 [defect] Item 2, non-blocking: the 45% cap holds (queue ends at 413 px, above the monitor at 565), but the file rows are hidden with no cue (phone-02, desktop-02).
F3 [defect] Item 6, BLOCKING: the phone-12 status cuts off at "edit length:...", so the shortened-scene list is unreadable at 390. L1669 adds "by 0.00 s" entries (desktop-12). Each run shortens 8 to 9 scenes, up to 0.87 s (M50). The no-absorb runs reached +0.293 s, against M43's closed F56 claim: the trim hides the stall, it does not close it.
F4 [claim] Item 5 holds for undo and redo (phone-09, desktop-09). Removal wording differs from Main's "from the stack" (L880). Non-blocking.
F5 [claim] Item 7: 0 s and 2 s both lie inside the covered 0 to 4 s, and the monitor frames cannot separate overlay from Main (same source). The uncovered side is not shown. Non-blocking.
F6 [claim] R21: F1, F2 and F6 resolved; F3 partly (cue only); F4 not re-measured (no 360 render); F5 is in DESIGN-LOG M49 but not AGENTS, which also says -0.067 where M50 gives -0.069.

Verdict: OBJECT. Blocking: F3 (item 6).

Requested change:
1. Filter shortened entries below 0.005 s, and show the full list at 390 (wrap or expand).
2. Owner ruling on carryOverrun, recorded in AGENTS with the per-run trim counts. Keep F56 reopened unless the stall is fixed and no-absorb runs stay inside 0.1 s.
3. Scroll cue on the import queue at 390 and 1280.
4. Recapture item 7 at 5 s (uncovered) and at 2 s with a Main source that differs from the overlay.
5. AGENTS: add the concurrent band and correct -0.067 to -0.069.
