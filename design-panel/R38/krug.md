# Critic: Krug, round R38

Observed:
- HEAD 01f39b6, tree clean; app served at http://127.0.0.1:8767/site/index.html (200). Probe outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r38/krug/.
- R37 harness probes at HEAD: probe-r37-transport-warn.js (transport-warn.txt), probe-r37-cap.js (caption.txt), probe-r36-verify.js (verify.json), probe-r37-parse.js (parse.txt). probe-r37-fit.js failed on split-project.json (one scene), so it ran on two-scene-project.json (fit.txt).
- Own read-only probes: probe-krug-phone.js (phone-draft.txt, phone-390x640-draft.png, caption-390x701.png), probe-krug-scroll.js (scroll-640.txt), probe-krug-labels.js (labels.txt), probe-krug-head.js (head.txt), probe-krug-restore.js (restore.txt).
- Code: index.html:51-52 (pane-head gap, label nowrap), :54 (.stack-list flex 1 0 200px), :115 (caption overlay), :119 (selected-button wrap), :126 (draft-warn), :240 (bulk button min-height 44; line 118 is now .label-input), :2919-2921 (split fades), :3100-3103 (restoreDraft status), :3373 (cue-clip status), :4061 (draft-warn title).

Findings:
F1 [praise] R37 F1 and F5 hold. The warning is one row at all seven phone sizes (transport-warn.txt: warnH 17, barH 70). The pane label is one line (labelH 17) at 390 to 1280, with an 8 px gap to the filter at 720 and 1024 (head.txt).
F2 [praise] R37 F4 and F6 hold. fit.txt has no label or button overflow at eight sizes and reach is 4 of 4 everywhere; with two selected the list is 200 px at every phone size. verify.json: all 21 SRT entries keptAll true.
F3 [claim] R37 F3 is corrected at HEAD: no 36 px selected-button rule remains (index.html:240 sets 44 px). Accepts M85 correction 1.
F4 [claim] R37 F2 at 390 by 640 is the DEFERRED case in M85 and is not re-argued. Measured: Mute and Loop hit themselves, but Fullscreen's centre (y 622) lies under the tab bar (top 583) and hits the Scenes tab (phone-draft.txt). After a 40 px page scroll it hits itself (scroll-640.txt). It is reachable, so not blocking.
F5 [defect] Non-blocking. On a device-file-only draft, Restore draft removes the banner, restores 0 scenes and reports "Draft restored: 0 scenes restored" as a status (restore.txt). The banner returns on reload. The button promises a restore that brings nothing back, and the status reads as success (index.html:3100). Hide Restore when nothing is restorable, or reword the status. Not in DESIGN-LOG.
F6 [defect] Non-blocking. At phone widths the draft-bar text is clipped: scrollWidth 281 against clientWidth 115 at 390 and 85 at 360, so the "from ... AM" timestamp is hidden (labels.txt; phone-390x640-draft.png). The timestamp is the only way to tell drafts apart. M82 and M83 record "text truncates" but not the loss of the time.
F7 [defect] Non-blocking. The reason for the warning is only a title tooltip (index.html:4061). Touch devices do not show title tooltips, so a phone user sees "4 device-file scenes could not be saved." with no reason or next step. The reason is only in Help (index.html:4083). M85 recorded the tooltip choice but not this touch consequence.
F8 [claim] The caption box still sits 10 px above the 96 px stage at 390 by 701 (caption.txt aboveStageBy 10; caption-390x701.png). This is the DEFERRED entry in M85, consistent with the record.
F9 [claim] R37 F7 holds in code. index.html:2919 gives the second half fadeInSec 0 and keeps its fade-out through the spread; :2921 clears the first half's fade-out. Cue truncation is counted (parse.txt: long 1 clipped; mixed 2 cues, 1 clipped) and reported at :3373.

Stop test: no blocking item from R37 remains open at HEAD. F5 to F7 are new, non-blocking defects.
