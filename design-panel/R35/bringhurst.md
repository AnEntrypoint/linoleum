# Critic: Bringhurst, round R35

Observed:
- Build at HEAD fe3777e. git status is clean apart from design-panel/R35/, so the harness (serving the working tree) measured HEAD.
- Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r35/bringhurst/: probe-hit.js gives r35-hit.json ("bar" = scenes present with draft bar; "nobar" = empty stage after Discard). probe-phone-select.js gives r35-phone-select.json. probe-lanes.js gives r35-lanes-scenes.json. probe-bulk.js gives r35-bulk-clip.json. probe-bulk-phone.js gives r35-bulk-phone.json. Harness probe-r34-units3.js ran on site/index.html (stdout).
- Renders in the same directory: bar-720x800.png, scenes-bar-720x800.png, phonebar-390x701.png, select-1280x800-two.png.
- Code: site/index.html:50 (.pane overflow hidden), :117 (.bulk-selected nowrap at desktop widths), :205 and :212 (240/280 px side panes at 720 to 1099).

Findings:
F1 [praise] R34 F1 holds at HEAD for scenes present with the draft bar showing. All 9 transport buttons hit at 720, 740, 760, 800x800, 860, 1000, 1024, 1099, 1280x720, 1280x800 and 1440x900 (r35-hit.json, bar entries). R34's hit-bands2.json missed 2 to 9 buttons at 1000 to 1240.

F2 [defect] Blocking. Desktop selection actions are clipped. With two scenes selected the bulk bar is 279 px wide, and "Leave selected out" (x 203 to 337), "Remove selected" (343 to 466) and "Clear selection" (472 to 582) run past it (r35-bulk-clip.json, 1280x800.two.clippedButtons). The same holds at 1100x800, 1440x900 and 720x800 (r35-bulk-phone.json). Cause: index.html:117 keeps .bulk-selected nowrap outside the 719 px query, and :50 hides overflow. select-1280x800-two.png shows "Leave selec" cut at the pane edge, with no Remove or Clear. M82 says the bar "shows only its selection actions, at every width" and measures height only (111 px). Delete still works (select-after-fix.json), but the visible remove and clear controls cannot be reached by mouse.

F3 [defect] Blocking. M82 says the phone transport is clear "at 390 by 701 ... with the draft bar showing." That was measured on the empty stage (hit-probe-restored-and-draft.json has only covered_emptyWithBanner). With scenes present, Fullscreen sits under the tab bar at rest (r35-phone-select.json, 390x701.rest: "Fullscreen preview <- tab-main"; phonebar-390x701.png). It is reachable after scrollIntoView (9/9). Aristotle's phone draft-bar objection was blocking, and this is the same case in the state a user meets.

F4 [defect] Non-blocking. The draft bar takes its height from the lanes, which the record does not mention. At 720x800 with scenes the lanes are 116 px without the bar and 11 px with it (r35-lanes-scenes.json). At 1280x800 they drop from 336 to 275 px, the bar's 61 px. scenes-bar-720x800.png shows no usable timeline at 720 to 760 while the bar shows.

F5 [claim] Non-blocking. At 800x600 the lanes are 2 px without the bar and 1 px with it (r35-lanes-scenes.json). The DEFERRED item covers only the transport under the status line; the record should also say the timeline is absent at 800 by 600.

F6 [praise] The 720 to 1099 side-pane change fixes R34 F2. The middle column is 200 px at 720 (R34 measured 120 px), and the transport is fully reachable with the bar at 720 to 760 (r35-hit.json). Phone: at 390 by 844 with two selected the bulk bar wraps to 161 px with nothing clipped (r35-bulk-phone.json); at rest it is 61 px (phone-stack-390.json).

F7 [praise] The caption and fade fixes hold. probe-r34-units3.js on site/index.html gives allCharsKept true for prose120, longWord120, cjk120 and url120 at 1280x720 and 720x1280, and 1 s fades after a 2 s trim.

F8 [claim] The DEFERRED items reproduce at HEAD and are not re-argued: 390x640 with scenes and a bar (3 covered, 1 offscreen), and 800x600 with a bar (2 covered by the status line, 2 cut at the viewport bottom).

Verdict: NOT YET. Blocking: F2, F3.
