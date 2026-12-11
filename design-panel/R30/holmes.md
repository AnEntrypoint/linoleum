# Critic: Holmes, round R30

Observed:
- site/index.html:1893-1895 (tie names: up to three scene numbers, then a count), :149 (.status, two-line clamp), :70 (.track-label, padding removed), :213 (filter input 140 px).
- Renders: scratchpad/r0/m73-phone360-load/phone-results.json and scratchpad/r0/m74-phone-load/phone-results.json (results: 12-export-done.m.statusText, 12c, 12y, 13x, 12h-tagged-card; pageErrors []). Screens: m73-phone360-load/phone-12-export-done.png, m74-phone-load/phone-12-export-done.png, m73-phone360-load/phone-12h-tagged-card.png, m74-phone-load/phone-12h-tagged-card.png, m75-desktop-filter/w1280-queue-end.png, design-panel/evidence/M60/w390-tracks-lanes-label-fixed.png, m72-both360/w360-tracks-lanes.png, m72-both390/w390-queue-end.png, m73-phone360-load/phone-02b-queue-scrolled.png.
- Tie-fit check: scratchpad/r30/tiecheck2.cjs (the .status rule from index.html:148-149, headless Chromium, 336 px and 366 px content widths). Its ties use the M60 probe's names: harness/probe-tie29.js (nums = 3 + 2i).

Findings:
F1 [praise] The desktop filter placeholder reads "Filter scenes…" whole at 1280 px (m75-desktop-filter/w1280-queue-end.png). R29 F6 is fixed.
F2 [praise] Overlay 1's "silent" line sits inside the lanes window at 390 and 360 px (evidence/M60/w390-tracks-lanes-label-fixed.png; m72-both360/w360-tracks-lanes.png). R29 F7 is fixed.
F3 [praise] The loaded phone runs now measure the cut tags, and R28 F2 is closed by measurement. At 360 px (m73 results): 12c 7, 12y 7, 13x 7, card 12h, pageErrors empty. At 390 px (m74): 8 at each step. The export statuses are "7 shortened ... on scene 4" and "8 shortened ... on scenes 5 and 6", and both are two lines in the render (m73 and m74 phone-12-export-done.png).
F4 [defect] Blocking. The R29 F4 fix is partial. index.html:1894 names up to three tied scenes with no width check. A three-way tie that contains a two-digit scene number needs three lines at 336 px. "scenes 10, 11 and 12" and "scenes 9, 10 and 11" each measured scrollHeight 50 against clientHeight 34, so the third line is clipped (tiecheck2.cjs, 336 px). "scenes 3, 5 and 7" fits, and every three-name case fits at 366 px. The M60 probe used only single-digit names for two and three ties, so it missed this. A stack of ten or more scenes makes it reachable: the m73 edit already has ten scenes. Requested: name at most two scenes and otherwise give the count, or shorten the lead sentence. Re-measure with two-digit names at 336 px.
F5 [claim] The first planned-cut card brought into view sits under the stack's top edge, so its time label is cut at both widths (m73 and m74 phone-12h-tagged-card.png). This is a scroll position. Non-blocking.
F6 [claim] R29 F8 (the "More below" cue over the first row's button edges at rest) is listed DEFERRED in DESIGN-LOG.md M60 and was not re-rendered this round. Non-blocking.

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: cap three-name ties at 336 px for two-digit scene numbers, then re-measure with a probe that uses names 9 to 12.
