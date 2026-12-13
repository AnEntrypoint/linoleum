# Critic: Holmes, round R46

Observed:
- HEAD 583310c, http://127.0.0.1:8767/site/index.html. Read R45/holmes.md, DESIGN-LOG M94 and corrections, AGENTS.md, index.html:75, 119, 1089-1103, 1170, 3737, 3741-3746. Probes are read-only; output in r46/holmes/.
- seam-r46.json (probe-seam-r45.js, reversed fixture): at 1280x800, 1099x700, 923x700, 800x600, 720x540 and 720x600 each clip's centre hits itself. Phone rows read "other" because that probe does not open the Tracks tab.
- reach-mixed.json (probe-reach-r45.js): 0 of 9 targets fail at 800x600, 720x540, 923x700, 1280x800.
- bc-reach.txt (probe-bc-reach.js): 0 of 19 overlay, lanes-tools and CC targets fail at 720x540, 800x600, 923x700, 1099x540, 1280x800, 390x844 and 360x640 (Tracks tab); .bc-row sw equals cw.
- probe-lanes-hit.js (inline output): after scrolling, all five lanes-tools controls hit themselves at 720x540 to 1024x768.
- r46.txt (probe-r46.js): disabled arrow rgb(139,147,163) on rgb(23,26,33), about 7.2:1 (computed here); enabled rgb(232,234,237). Enter on "clip 2 up" leaves focus on "clip 1 down"; a second Enter on it leaves focus on "clip 2 up".
- r46c.txt: selected bulk buttons sw equals cw at seven sizes. fit.txt (probe-r37-fit.js): fitOverflow empty at 390, 360, 720x800, 800x600, 1024x768, 1280x800.
- band.txt (probe-r39-band.js): transport reach at 720x540 to 1280x600; lanes start at 584 px at 720x540 (below the fold, existing DEFERRED).
- cap-r46.json (probe-cap-r45.js): cue boxes 11 px at 720x540, 21 px at 800x600, 37 px at 923x700 (scrollW 42 for "World"), 59 px at 1099x700.
- cc-lane-923x700.png (probe-cc-lane.js): labels read "He..." and "W...".
- banner.txt and banner-run.txt (probe-r39-banner.js): Restore and Discard reach at 720x560 to 800x600. phone-draft.txt (probe-phone-draft.js): both buttons reach at 320x568 to 390x844.
- draftbar-360x640.png (probe-draftbar.js): note in an 85 px column, five lines, unclipped (spanSH 90 equals spanCH 90).
- Not probed: a live-pointer drag reorder (open from R45).
- My run overwrote the scratch fixture r45/holmes/fx-mixed.json with "{}" (argument error), so no mixed-fixture seam row. No repository file changed.

Findings:
F1 [praise] R45 F1 (seam after reorder) holds: index.html:3737 sorts spans by start; seam-r46.json matches in both orders.
F2 [praise] R45 F2 and F4 hold: reach-mixed and bc-reach show no failures; bulk Remove fits (r46c.txt, fit.txt). M94 ADAPTs are measured.
F3 [praise] The disabled-arrow rule (index.html:75) and focus after a move (r46.txt) match M94. No new defect at 540 to 600 px or 700 to 923 px.
F4 [claim] The caption record is wrong. M94 correction (2) says a cue under about 30 px shows a fragment, but a 37 px cue at 923x700 still shows "He..." and "W..." (cc-lane-923x700.png). A full word needs about 42 px. Correct the DEFERRED line. Not blocking.
F5 [claim] The phone draft note at 360x640 and 375x667 sits in an 85 px and 100 px column, five lines, unclipped and reachable (draftbar-360x640.png). Cramped, not a defect.
F6 [claim] At 720x540 the overlay lane is 90 px inside a 200 px lane column; two clips stack 218 px of controls in the lanes scroller. This is the existing M91 lane-column trade; reach passes after scroll.
F7 [claim] A live-pointer drag reorder is unprobed. The drop path calls moveSceneBC (index.html:1089-1103), which refuses foreign or cross-track ids. Not blocking.

Blocking: none. The round is quiet on this lens; with R45 quiet, the stop-test count reaches 2 of 2 once F4 is recorded as a correction.
