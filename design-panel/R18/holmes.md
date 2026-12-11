# Critic: Holmes (anchor), round R18

Observed:
- Fresh renders m46-phone-20261211153921 and m46-desktop-20261211153921, run one after the other: 15 states each, zero overflow, under-44, tiny text, input-under-16 and page errors. Screens: phone-05, phone-08, phone-12; desktop-05, desktop-08, desktop-12. ffprobe: phone 33.3105 s against edit 0:33.35; desktop 33.1434 s against 0:33.19.
- M45 probes: m46-overlay-390-20261211142904/lanes.png, m46-overlay-1280-20261211142904/lanes.png, m46-waiting-360-20261211142904/statusbar.png.
- site/index.html:65 and :2334 (lanes data-more), :144 (two-line waiting clamp), :1435 (only scrollIntoView, after Find speech), :1999 and :2019 (not played).
- DESIGN-LOG.md:1681 (M37 heading), :1367 (cause "not measured"); AGENTS.md:96 (export range). design-panel/evidence/M45 does not exist.

Findings:
F1 [praise] R17 F4 resolved on measured runs: export lands at -0.042 s (phone) and -0.049 s (desktop). Both inside 0.1 s. Runs were sequential, so R17's concurrent condition is not reproduced.
F2 [claim] AGENTS.md:96 gives the twenty-run range (-0.073 to +0.021 s) as the current export. That set (M43) predates M44, which changed exportVideo's deadline logic.
F3 [praise] R17 F1, F2, F5, F7, F8 hold or are fixed: status two lines (phone-05); Overlay 1 in its row (phone-08, desktop-08); AGENTS:96 cites measured range; M37 heading renamed; :1367 says "not measured".
F4 [praise] M45: lanes fade at 390 only (phone-08, lanes.png); four waiting names wrap in two lines at 360; Find speech brings the active Trim card into view (desktop-05, phone-05).
F5 [defect] R17 F6 open: desktop-12 reads "TRIM · SCENE 1 OF 10" with scene 1 scrolled out. Export end has no scroll.
F6 [defect] Find speech now leaves silence cards off-screen (scenes 7 and 9, phone-05, desktop-05). M12 required the first silence card in view; M45 traded it away.
F7 [defect] At 390 the "not played" chip wraps to two lines and Remove touches the pane edge (overlay-390 lanes.png).

Verdict: ACCEPT. The two R17 blockers (F4 export, F5 record) are resolved. F2, F5, F6 and F7 are non-blocking.

Requested change:
- Attribute the -0.073 to +0.021 s range to the M43 build in AGENTS.md:96, or run ten sequential exports per viewport on this build and record them.
- Scroll the active card into view at export end (desktop-12).
- Bring the first silence card into view after Find speech, or name it in the status line.
- Keep the "not played" chip on one line at 390.
