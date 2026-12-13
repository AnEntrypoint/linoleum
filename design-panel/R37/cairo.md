# Critic: Cairo, round R37

Observed:
- HEAD ac57202; tree clean apart from untracked design-panel/R37/. App at http://127.0.0.1:8767/site/index.html. Outputs: /config/tmp/claude-1000/s/584290413727/scratchpad/r37/cairo/.
- probe-r35-fix.js (fix.json): restoreThenReload cardsAfterRestore 2, cardsAfterReload 0, bannerAfterReload true.
- probe-r37-sel.js (sel.json): two-selected list 167 (390x701), 167 (360x800), 178 (1024x768), 16 (800x600), 227 (1280x800); bulk 184 everywhere; hitCenters ok 4 of 4 at every size; cardInfo.fully 0.
- probe-r37-sweep.js, probe-r37-sweep2.js (sweep.json, sweep2.json, sweep3.json): pane 240 px wide at 720 to 1024. Rest list 16 px at 720, 800 and 900 by 600 (first card 8 px visible); 33 px at 1024x600; 81 px at 800x700; 100 px at 1280x650; 107 px at 1366x657. Selected button scrollWidth/clientWidth: "Leave selected out" 122/107, "Remove selected" 111/107 at 720 to 1024. PNGs: sweep2.json.1024x700.png, sel-800x600.png.
- probe-r37-srt-export.js (srt-export.json): canvases 1280x720, 1280x960, 1280x1280, 1280x2276 (canvasW fixed at index.html:2022-2026): keptAll and inside true for all eight cue kinds; box at most 42% of height. probe-r37-srt.js: 320x240 and 426x240 overflow the top, but export never makes those canvases; not raised.
- probe-r37-split.js: runs the live splitSceneAtPlayhead (index.html:2901-2925) on a 4 s scene with 1.5 s fades.
- probe-r36-capwrap.js (CAP): overlay 195 px wide at 390, 340 at 1280; overflow-wrap:anywhere at index.html:114.
- probe-r37-head.js (head.json): pane label and filter fit at 720, 800, 1024.

Findings:
F1 [praise] Restore then reload holds (fix.json). The scenes return on a second Restore, as M84 correction (5) records.
F2 [praise] Split fade fixed (R36 F6): first part fadeOutSec 0 and level 1.0 at 1.5 s and 1.9 s; second part starts at level 1 (probe-r37-split.js; index.html:2919).
F3 [praise] SRT text is no longer lost (R36 F4): every srt-export.json case keeps all characters, and drawCaptionOnCanvas (index.html:3460-3480) has no cap or ellipsis path. M84 correction (3) is now true.
F4 [praise] Preview caption wraps (R36 F5 width): 195 and 340 px, inside the stage. Height stays DEFERRED.
F5 [praise] Selection grid: two-selected bar 184 px at every size (R36 measured 211). Reach is 4 of 4 at all six sizes, including 800x600.
F6 [defect] Blocking. The scene list collapses at 720 to 1024 px wide and 600 px high: 16 px at rest and with two selected (sweep.json; sel-800x600.png). M84's DEFERRED entry says the 16 px was "measured before the grid"; the rest state is unchanged by the grid (bulk 161 px), so that reason no longer holds. It is the collapse Mace raised as blocking. At 700 px high the list is 81 px at rest and 58 selected. It needs a height rule or a DESIGN-LOG decision, not a deferral.
F7 [defect] Non-blocking. In the 240 px pane, selected labels clip: "Leave selected out" needs 122 px in a 107 px button, "Remove selected" 111 px. The PNG shows "Leave selected ou" (sweep2.json.1024x700.png). Reach passes because the centre is hit, so M84's reach evidence cannot see this. Fix: let labels wrap (buttons are already 36 px minimum) or widen the pane in this band. Nothing clips at 1280x650 or 1366x657.
F8 [claim] No list shows a full 254 px card at any size (sel.json cardInfo.fully 0). The list scrolls, so this is intent, not a defect; the owner should state the intended view.
F9 [claim] The preview caption overlay is 166 px tall against the 96 px phone stage (capwrap). M84 DEFERRED stands; not re-argued.
F10 [claim] probe-r36-children.js was not re-run (it needs device-file fixtures). The phone warning rules in index.html are unchanged from the R36 measurement.
