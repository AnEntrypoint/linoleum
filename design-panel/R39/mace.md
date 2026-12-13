# Critic: Mace, round R39

Observed:
- HEAD 5ad4dcd. App at http://127.0.0.1:8767/site/index.html. No repository file changed. Reach is elementFromPoint at each centre.
- Re-run probes at HEAD, outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r39/mace/rerun-*.txt: probe-r38-short.js (rerun-short.txt), probe-r37-fit.js (rerun-fit.txt; fit-small.txt at 320x568, 360x640, 375x667), probe-r37-cap.js (rerun-cap.txt), probe-r38-restore.js (rerun-restore.txt), probe-r37-parse.js (rerun-parse.txt), probe-r37-transport-warn.js and probe-r38-transport-desk.js (rerun-transport-phone.txt, rerun-transport-desk.txt), probe-r36-verify.js (rerun-verify.txt).
- New probes: probe-mace-r39-cue.js (cue-metrics.txt; real cue.srt with CC on), probe-mace-r39-empty.js (empty-metrics.txt), probe-mace-r39-hint.js (hint-metrics.txt). PNGs in /config/tmp/claude-1000/s/584290413727/scratchpad/r39/mace: cue-720x800.png, cue-800x600.png, cue-1280x800.png, empty-draft-720x560.png.
- Code: site/index.html:115 (caption clamp), 214 (side panes), 257-260 (stage caps, short-desktop workspace); AGENTS.md:116; DESIGN-LOG M86.

Findings:
F1 [praise] M86 ADAPT items hold at HEAD: selected reach 4/4 at every size, no label overflow from 320 to 1280 px (fit, fit-small); transport 7/7 at 800x600, 800x540 and 720x560 with no draft (short); restore keeps the banner and says why (restore); cues cut by code point (parse).

F2 [claim] R38 F3 (desktop preview caps) stays KEPT as M86 records. Build matches: index.html:257 caps 150 px with no width gate. Not re-argued.

F3 [defect] Non-blocking. AGENTS.md:116 says the 96 px stage applies "under 719 px wide with a draft bar". index.html:259 applies 96 px to every phone at max-height 760 px with no draft. Measured: stage 96 px at 390x701 on a fresh load (rerun-cap.txt). Fix the sentence or the rule.

F4 [defect] Non-blocking. On short desktop windows the status line is below the fold. Status top is 769 at 800x600 and 800x540 (short), and 882 at 720x560 and 760x600 with a draft (empty-metrics). cue-metrics: statusInViewport false at 800x600 and 800x540. cue-800x600.png shows no status line. It is visible at 1024x768 and 1280x800. Actions and import messages now need a scroll to read. M86 records the scroll, not this loss.

F5 [defect] Non-blocking. The preview picture is 200 px wide at 720 px and 213 px at 800 px (cue-metrics: picture 200x113 and 213x120), because the 240 and 280 px side panes take the width (index.html:214). At 800x600 the SRT box (230x96) covers 80 percent of the picture height and is wider than the picture (cue-800x600.png). DESIGN-LOG records the panes but not the picture width. Owner's call.

F6 [defect] Non-blocking. Empty stage with a draft bar at 720x560: the hint top (254) is under the bar's bottom edge (292), so its first line (278 to 297) straddles that edge. Choose files (383 to 427) overlaps Play (421 to 465) by 6 px (hint-metrics, empty-draft-720x560.png). The DEFERRED item is answered in part: Prev and Next are disabled, and their centres hit empty-hint, so no action is lost (empty-metrics). At 800x600 the hint stays inside the stage.

F7 [claim] The per-scene caption sits under the SRT box at 720x800 (cue-720x800.png). This is the DEFERRED lift case (index.html:4246), now seen on screen. Not new.

F8 [claim] Other DEFERRED items re-measured and unchanged: phone draft transport (rerun-transport-phone), phone caption 10 px above the stage (rerun-cap), 760x600 Fullscreen under the lanes tools (rerun-short). Not re-argued.

Stop test: no new blocking item at HEAD. F3 of R38 is answered by M86's KEPT. F3 to F6 are new non-blocking items for the owner.
