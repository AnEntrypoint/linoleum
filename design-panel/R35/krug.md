# Critic: Krug, round R35

Observed:
- HEAD fe3777e, tree clean; the harness serves it. Probe outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r35/krug/: hit4.json (probe-r34-hit4.js, 13 sizes); geo.json (geo.js, modelled on probe-r34-phone.js); trimpos.json (trimpos.js); CAP (caption-r35.js, 20 cases); units3 (probe-r34-units3.js); sel.json and selhit.json (sel.js, selhit.js); selx.json (selx.js, 1280 to 1920). probe-r34-select.js failed inside the harness (an Emulation parameter), not in the app.
- PNGs: r35/krug/trim-844-top.png, sel-1280.png, d1280.png, banner-390.png.
- index.html:3400-3443 captionTokens and the caption size loop; :3899, :3904 fade labels; :254-257 status and preview rules; :3836-3872 trim panel order.

Findings:
F1 [praise] R34 F6 is closed. captionTokens breaks over-wide words at character boundaries (:3408). CAP: prose, unspaced, CJK and URL 120-character captions at five sizes fit the width and the 42 percent height cap and keep every character.
F2 [praise] R34 F7 is closed. geo.json: at 390x720 Fullscreen sits at y 530-574 and hit-tests to itself; the status is at 601-663. Also clear at 725, 740 and 760.
F3 [praise] R34 F8 is closed. shots.json reads "0.0 s" (:3899, :3904).
F4 [defect] Blocking. With two scenes selected on desktop, the selection row overflows the 280 px scene pane (selx.json: paneRight 280; the group spans x 8-582). At 1280x800 "Remove selected" (x 343-466) hit-tests to preview-stage and "Clear selection" (472-582) to VIDEO. The same holds at 1600x900 and 1920x1080; at 1024x768 three of the selection buttons are covered (selhit.json). sel-1280.png shows "Leave selec" cut at the pane edge. M82 measured this state's height and Delete by keyboard, not whether the buttons can be pressed. Fix: the group wraps inside the pane at every width, as it already does on phones.
F5 [defect] Non-blocking. Phone at rest with two selected (selhit.json, 390x844): the selection row starts at y 711 and its buttons sit at 769-869, behind the sticky status (725-787) and the tab bar. At 390x640 they are offscreen. M82's DECLINED item (Mace F3) measured the generic bulk buttons after a 200 px scroll, not the selection row M82 added.
F6 [defect] Non-blocking. M82 DEFERRED Krug F9 as "not measured". Measured now (trimpos.json): on the phone Trim tab the trim strip sits at y 1181-1227 at 844 (337 px below the fold) and 1097-1143 at 720; the In and Out buttons start at 1241. Label, caption and waveform come first (:3836-3840). At 844 the In readout (716-785) runs under the sticky status; trim-844-top.png shows "In point" cut at the status line. "Not measured" is not a reason.
F7 [claim] Non-blocking. On desktop with no selection the bulk bar is 161 px tall at 1280x800 (sel.json, "1280 rest"); M82 reports only the 111 px selected figure. Five always-visible actions take over a quarter of the scene pane before anything is selected.
F8 [praise] The phone bulk row is confirmed: 61 px at rest, 161 px with two selected (sel.json, 390).
F9 [claim] Carried, not re-argued: the idle meter (M81); the preview meter zero (M81 OVERRULE); the phone and 800x600 draft-bar cases (M82 DEFERRED); the bulk bar's rest position (M82 DECLINED). F5 extends that DECLINED item only to the selection row.

Verdict: F4 blocks the stop test. F5 and F6 go to the owner's record.
