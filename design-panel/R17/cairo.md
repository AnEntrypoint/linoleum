# Critic: Cairo (anchor), round R17

Observed:
- site/index.html:99 (silence note), 139 (status clamp), 1854 (silence note text), 1963 ("N not played" span), 1980-1985 (overlay chips), 2171 (queue summary), 2276 (status line).
- phone-04, phone-05, phone-08, phone-12; desktop-05, desktop-08; design-panel/evidence/M38/lanes-duplicate-390.png, status-speech-390.png.
- phone-results.json and desktop-results.json (export lengths; pageErrors empty on both).

Findings:
F1 [praise] R16 F1 holds. Overlay 1's bar sits inside its row (lanes-duplicate-390, phone-08).
F2 [praise] R16 F2 holds. Find speech status is two lines at 390 (phone-05, status-speech-390) and one at 1280 (desktop-05).
F3 [praise] R16 F3 holds. "No speech detected here" is visible on each silence card (phone-05, line 1854), on a solid note (line 99).
F4 [defect] R16 F4 open. "1 not played" is still a plain span (line 1963); no chip is marked as the unplayed clip. Not blocking.
F5 [praise] R16 F5 partly resolved. The status names the waiting files (phone-04, line 2276); the folded summary still says "choose how to add". Not blocking.
F6 [claim] R16 F6 open. No partly covered capture at 0 s or 2 s.
F7 [defect] Export breaks the 0.1 s criterion on both fresh runs: phone 0:33.56 against 0:33.35 (ffprobe 33.562585, +0.213 s); desktop 0:33.39 against 0:33.19 (ffprobe 33.386714, +0.197 s). AGENTS.md:97 ("+0.01 to +0.10 s") and the M40 closure of F56 are stale. Reported; tolerance not reopened.
F8 [defect] R16 F8 open. phone-08: Overlay 2's chips are cut at the pane foot with no scroll cue. Not blocking.

Verdict: OBJECT. Blocking: F7 (the build fails its own export gate on two fresh runs, and the record still says F56 is closed).

Requested change:
1. Re-measure export on both viewports with the exact edit length; bring the surplus inside 0.1 s, or reopen F56 and correct AGENTS.md:97 and the M40 closure. The criterion stays the dispatcher's.
2. Link "N not played" to the clip it counts, or drop the count (line 1963).
3. Capture a partly covered clip at 0 s and 2 s.
4. Add a scroll cue or refit Overlay 2's chips at 390 (phone-08).
