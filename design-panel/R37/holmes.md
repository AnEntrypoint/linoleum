# Critic: Holmes, round R37

Observed:
- HEAD ac57202, served at 127.0.0.1:8767. No repository file changed. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r37/holmes/.
- probe-r36-verify.js with fourscene-project.json (verify4.json): 22 SRT cases keptAll true and fitsHoriz true. Selection at 390x640, 390x701, 390x844 and 360x800: list 290 px at rest, 167 px with two selected, bar 184 px. 1024x768: 201 and 178. 1280x800: 250 and 227. All four selected actions reachable by elementFromPoint at six sizes.
- probe-r35-fix.js with fourscene-project.json (fix4.json): cardsAfterRestore 4, cardsAfterReload 0, bannerAfterReload true; selectReach1280 and selectReach1024 all four BUTTON, inPane.
- p-split.js with split-project.json (split.json): first half fadeOutSec 0 after the split; second half fadeInSec 0, fadeOutSec 1.5. Code: index.html:2917-2919.
- probe-r36-children.js (stdout): phone draft-warn 374x34 on its own row, not clipped; desktop warn 534 px inline.
- probe-r35-srt.js (stdout): all eight cases fitsFrame true.
- probe-r35-bannerscenes.js (bannerscenes.json): identical to design-panel/evidence/R36/bannerscenes.json at all seven sizes.
- bulkreach.js (bulkreach.json): at rest, 390x701 the first four bulk buttons are owned by tab-bar buttons; 390x844 and 360x800 by the status bar. Remove left-out is OFFVIEW at x426 at every size. At 360x800 Remove silence is OFFVIEW at x305 at rest and after scrollY 200 (bulkreach.json[2]).
- capprose.js (capprose.json) and capshot.js (cap-390x701-prose.png): 121-character prose caption at 390x701: overlay 144 px tall, stage 96 px, overlayTopInStage -54. Unspaced 120: 166 px tall. The top of the overlay sits over the ratio select and Download video (capshot topPointOwner topbar).
- probe-r36-capwrap.js (stdout): overlayFitsStage compares width only.
- pane-head.js (pane-head.json): first pane-head span 17 px tall at 390, 720, 1024 and 1280; filter input inside the head at all four.
- DESIGN-LOG.md:2573-2589 (M84; DEFERRED caption entry at 2589); index.html:114 (caption-overlay).

Findings:
F1 [praise] The four R36 blocking items hold on HEAD: SRT text kept at every size (verify4.json srt), selected list 290/167 px at 390 and 250/227 at 1280 (verify4.json selection), selected actions reachable (fix4.json), restore survives reload through the banner (fix4.json restoreThenReload).
F2 [praise] R36 F3 is fixed: splitSceneAtPlayhead sets s.fadeOutSec = 0 before sanitising (index.html:2919). split.json shows the first half at fadeOutSec 0. The M84 ADAPT is correct.
F3 [praise] The pane-label change that M84 left unmeasured holds: pane-head.json shows one line at four widths and no filter-input overflow.
F4 [defect] Non-blocking. The DEFERRED premise at DESIGN-LOG.md:2589, that prose captions are shorter, is contradicted by capprose.json. A 121-character prose caption at 390x701 is 144 px tall against a 96 px stage and is drawn over the controls above it (cap-390x701-prose.png). Its overflow is visible, not clipped. It fits at 390x844 (180 px stage). The R36 claim that the caption fits the stage rests on a width-only test (probe-r36-capwrap.js). The 96 px stage is M67's trade-off, so the owner decides; the DEFERRED wording should not stand as written.
F5 [claim] M84 correction (2) is accurate: Remove left-out is never reachable by a vertical scroll, and at 360x800 Remove silence needs a sideways scroll too (bulkreach.json). The rest owner at 390x701 differs by probe: bulkreach names tab buttons, while bannerscenes.json returns null for the same four controls. M84's 'covered at rest by the tab bar' rests on bulkreach. This is a harness classification question, not a product defect.
F6 [claim] Harness: probe-r36-verify.js and probe-r35-fix.js need four scene cards. On the one-scene split-project.json they throw at scrollIntoView, so R37 reruns used fourscene-project.json. Not a product defect.

Blocking: none on HEAD ac57202.
