# Critic: Mace (anchor), round R19

Observed:
- Fresh renders m48 (stamp 20261211160905): phone-05, phone-08, phone-12 (390 x 844); desktop-05, desktop-08, desktop-12 (1280 x 800); phone-results.json, desktop-results.json.
- design-panel/evidence/M45: lanes-overlay-390.png, lanes-overlay-1280.png, statusbar-waiting-360.png (committed).
- Live probe, probe-items.js overlay mode on site/index.html at 390 x 844 (scratchpad harness probe-r19-overflow.js): Remove of the unplaced clip ends at x 405 on a 390 viewport; pane scrollWidth 406, clientWidth 390; lanes scrollH 288, clientH 237, last chip bottom 758, pane bottom 717.
- site/index.html:65 (lanes fade, vertical only), :70 (.bc-clips wraps items, not the clip's own buttons), :71 (.bc-note nowrap), :1435 (scroll to active card), :1696 (export status), :1889 (silence note), :1999 and :2019 ("not played").
- AGENTS.md:96: post-absorb band -0.061 to -0.022 s (DESIGN-LOG M46).

Findings:
F1 [praise] R18 F4 resolved. phone-05 and desktop-05 show Scene 7 (silence) as the active card, in view, with "No speech detected here" visible. The Find speech status is two lines, unclipped.
F2 [praise] Export criterion holds. phone-12 file 0:33.30 against edit 0:33.35; desktop-12 0:33.14 against 0:33.19; the status says "within 0.1 s". AGENTS:96 carries the post-absorb band.
F3 [praise] R18 F5 wrap resolved. statusbar-waiting-360.png shows four names in two unclipped lines; lanes-overlay-390.png shows "1 not played" on one line.
F4 [defect, blocking] The "not played" chip overflows the 390 pane. The unplaced clip's Remove ends 15 px off-screen with no cue (the fade at :65 is vertical only). The clip is one inline-flex item with no internal wrap, so the row cannot wrap. No fresh render covers this state, and M45/M46 verified only the label.
F5 [claim] R18 F3 still open: the Overlay 2 chip row sits below the fold at 390 (phone-08; probe bottom 758 against pane 717). Deferred in M46 with the fade as the only cue. Acceptable as a deferral.
F6 [claim] R18 requested a concurrent R17-style pair as a stress case. M46 records only sequential runs; this is not recorded.

Verdict: OBJECT. Blocking: F4.

Requested change:
- Let the clip's controls wrap inside the chip (flex-wrap on .bc-clip), or leave "not played" to the track label alone. Re-measure Remove right edge <= viewport at 390 and 360 with an unplaced clip, and add that capture to evidence.
- Record one concurrent desktop+phone export pair on this build, or mark it deferred.
