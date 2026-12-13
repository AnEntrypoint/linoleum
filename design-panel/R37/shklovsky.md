# Critic: Shklovsky, round R37

Observed:
- HEAD ac57202. Source: site/index.html:56 (.preview-stage, no overflow clip), :114 (.caption-overlay), :3335 (parseCaptions, body.slice(0, 500)), :3357-3360 (importCaptionFile status), :3460-3488 (drawCaptionOnCanvas).
- verify-head.json (probe-r36-verify.js, run at HEAD): srt keptAll in 21 of 21 cases; list rest/two-selected 290/167 (390x640), 201/178 (1024x768), 250/227 (1280x800); reach 4 of 4 by elementFromPoint at all six sizes.
- srt-extents.json (probe-shk-r37-srt.js): draw cases keptAll and inside the canvas at 1280x720, 720x1280, 1280x2276; parse.prose600 keptChars 500, lossChars 100, endsWithEllipsis false, skipped 0.
- sel-4scenes-A.json and sel-4scenes-B.json (probe-sel-4scenes-r37.js, four scenes split from kitchen.webm): 800x600 list 16 at rest and selected, paneScrollH 408 against 212, transport {ok 6, covered 1} selected; 1024x768 list 178, bulk 184, Leave and Remove flagged clip; 390x640 list 167.
- rest-4scenes.json (probe-shk-r37-rest.js): 800x600 list 16 at rest, pane 351.
- banner-4scenes.json (probe-shk-r37-banner.js; device-file scenes, reload, no Restore): covered transport at rest, 390x640 Mute on Trim tab, Loop on Tracks tab, Fullscreen centre below 640; 390x701 Fullscreen on Scenes tab; 800x600 Mute on status-waiting, Loop and Fullscreen off-viewport.
- wheel-390x640-4scenes.json (probe-shk-r37-wheel.js): scrollIntoView taps move the document to scrollY 481 (transport tops -63); wheel up returns it to 181 (Prev top 237).
- capwrap.txt (probe-r36-capwrap.js): caption 166 px tall at 390x701, stage 96.
All scratch outputs: /config/tmp/claude-1000/s/584290413727/scratchpad/r37/shklovsky/.

Findings:
F1 [praise] R36 F3 holds for cues up to 500 characters: verify-head.json srt 21 of 21 keptAll; srt-extents.json draw keeps every character inside the canvas for cjk30, unspaced500 and url at all three sizes. 
F2 [defect] Non-blocking. Cues over 500 characters are cut silently at index.html:3335. srt-extents.json parse.prose600 keeps 500 of 600 characters with no ellipsis and no count. That breaks the rule R36 F3 set (ellipsis on every cut) and the M84 "every character kept" wording, which was measured only to 500. Fix: an ellipsis at the cut and a truncated-cue count in the status at :3357-3360.
F3 [claim] R36 F5 closed at 1024x768: list 16 became 178 with two selected (sel-4scenes-A.json), bulk 184. The phone list 167 and desktop 227 hold (sel-4scenes-B.json, verify-head.json). Reach 4 of 4.
F4 [defect] Non-blocking. The M84 DEFERRED entry for the 800x600 selected bar gives the reason "predates the grid". The grid did not change it: 16 px at rest (rest-4scenes.json) and 16 px with two selected, pane 408 against 212 (sel-4scenes-A.json). The reason is false, so the owner should decide the item again.
F5 [defect] Non-blocking. "Leave selected out" and "Remove selected" overflow their boxes (scrollWidth above clientWidth) at 1024x768 and 800x600 with four scenes (sel-4scenes-A.json, clip flags); none at 1280x800 or 390x640.
F6 [defect] Non-blocking. When the draft bar offers device-file scenes, transport is covered at rest (banner-4scenes.json before): at 390x640 Mute and Loop sit under the tab bar and Fullscreen is below the fold; at 390x701 Fullscreen sits under the tab bar; at 800x600 Mute sits under the status line and Loop and Fullscreen are off-viewport. Prev, Next and the frame buttons are reachable in all three. R36's banner measurements (bannerscenes.json) use four cards at 390x701 and above and cover bulk controls only, so this state is not measured.
F7 [claim] The 390x640 two-selected transport "off" count (sel-4scenes-B.json) comes from the probe's own scrollIntoView taps, not the layout: wheel-390x640-4scenes.json shows wheel-up restores it. I did not count it. The R36 harness taps the same way, so its transport figures should be read with that in mind.
F8 [claim] The preview caption deferral holds: capwrap.txt gives 166 px height against a 96 px stage at 390x701, and .preview-stage (:56) has no overflow clip, so the text spills rather than clips. Not re-argued.

No finding from this lens is blocking.
