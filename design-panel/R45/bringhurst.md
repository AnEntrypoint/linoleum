# Critic: Bringhurst, round R45

Observed:
- HEAD dcf32c8. Probe outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r45/bringhurst/: seam-head.txt and seam720-head.txt (harness probe-r45-seam.js and probe-r45-seam720.js, unmodified); fs-head.txt (fs-states.js, font sizes in selected state); ovA.txt and ovB.txt (bh-overflow.js on full.json, reach, overlaps, leaf overflow, desktop and phone sizes); ovl-head.txt with ovl-720x540.png, ovl-800x600.png, ovl-1024x768.png (ovl.js, hit tests at control centres); ccf-head.txt with ccf-720x540.png (ccfull.js, cue widths and labels); bulk-head.txt (bulkwrap.js, line tops and overflow); fonts-head.txt (fonts.js, form controls and small text).

Findings:
F1 [praise] The R44 blocking seam item is fixed. seam-head.txt: after Move overlay clip 2 up at 1280x800, domTimeOrder true, a point 5 px inside the first clip's right edge hits it (0), and 5 px inside the second clip's left edge hits it (1). seam720-head.txt gives the same at 720x540. index.html:3735 sorts the spans by start.

F2 [praise] R44 F5 is fixed. fs-head.txt: the four selected bulk buttons are 12px at 1280x800, 720x540 and 390x640, and the selected-state scan finds no visible text under 12px (R44 measured four at 11px).

F3 [praise] Reach holds. ovA.txt: 0 of 47 buttons unreached at 720x540, 720x600, 800x600, 1024x768, 1100x850, 1280x700, 1280x800, 1280x923 and 1600x900. ovB.txt: 0 of 35 at 320x568, 360x640, 375x667, 390x640, 390x700, 390x760 and 390x844. Leaf overflow is limited to the cue labels in F6 and an sr-only span.

F4 [defect] Non-blocking. At rest the lanes tools row spills under the Trim pane, which is more than the DEFERRED "outside the row" case. ovl-head.txt: at 800x600 the Captions button centre hits INPUT.trim-input, and Clear captions (rect 687, 114 px wide) also hits INPUT.trim-input. At 1024x768 the Clear captions centre hits SECTION.pane-trim. ovl-800x600.png shows Captions cut to "CA"; ovl-1024x768.png shows "Clear c" cut. Reach passes after the row scrolls, so the DEFERRED class stands, but the fade note does not describe controls hidden under another pane.

F5 [defect] Non-blocking. bulk-head.txt: the selected "Remove" button at 720x540 has scrollWidth minus clientWidth of 3 px, so its label overruns the box. "Leave out" wraps to two lines at 1280x800 and 720x540 while its neighbours stay on one line.

F6 [defect] Non-blocking, and the record is wrong. ccf-head.txt: at 720x540 the cue segments are 28 px wide and show "F..." and "S..." (ccf-720x540.png). M93's DEFERRED text says a cue under about 30 px shows no label. The R44 F6 one-letter labels are still present; the owner's call on cue sizing stands, but the M93 threshold needs correcting.

F7 [claim] At 720x540 the lanes-tools CC and Captions buttons overlap the Trim caption field by 6 px (ovA.txt overlaps). They sit below the fold at rest (rect top 591 against a 540 px viewport), so this shows only after the page scrolls. Cosmetic.

F8 [claim] The 700 to 923 px band is clean: ovA.txt shows 0 overlaps and 0 unreached at 1280x700, 1280x923, 1100x850 and 1024x768. The phone tab-bar overlaps in ovB.txt (filter input, transport at 320x568) match the M93 correction 6 DEFERRED rows.

F9 [claim] fonts-head.txt: no visible input, select or textarea is under 16px at 1280x800, 390x640 or 360x640, so focusing a field on iOS does not zoom. No visible leaf text is under 12px.

Verdict: no blocking item from the typography and label-fit lens at HEAD dcf32c8. The R44 blocking seam item is fixed and measured at both sizes. F4, F5 and F6 are non-blocking; F6 needs the M93 threshold corrected.
