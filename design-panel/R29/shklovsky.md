# Critic: Shklovsky, round R29

Observed:
- site/index.html:159 (More above cue), 3027 (data-above), 2881 (More below cue), 156-158 (queue cap and cue rule), 213 and 223 (filter width), 65 (lanes-scroll overflow), 70 (track-label alignment), 303 and 343 (exportCuts cleared only on a Main change), 1893-1895 (tie phrase), 2618 (overlay label "silent").
- m71-phone/phone-02b-queue-scrolled.png and m71-phone360/phone-02b-queue-scrolled.png: More above cue, last row whole.
- m71-phone/phone-02-import-second-dropped-while-modal-open.png: rest state, More below cue over the first row.
- m71-probe/w390-tracks-lanes.png, w360-tracks-lanes.png; m71-phone/phone-08-overlay-tracks-b-c.png; m71-phone360/phone-08-overlay-tracks-b-c.png: "silent" cut at the lanes edge.
- m71-desktop/desktop-08-overlay-tracks-b-c.png: "silent" whole at 1280 px; filter placeholder reads "Filter scene".
- m71 results JSON (desktop, phone, phone360): 12-export-done status "within 0.1 s"; 12c and 12y n:0; 13 ERROR at .cut-note.
- m70-phone-load/phone-12h-tagged-card.png; m70-phone-load and m66-desktop-load results (12c to 13x).

Findings:
F1 [praise] The More above cue (index.html:159, 3027) works. At scroll end it shows at 390 and 360 px, and the last file row with its buttons is whole (results 02x moreAttr "1"). At rest there is no top cue.

F2 [defect] Blocking. The M59 "silent" label is cut at both phone widths. M59 places Overlay 1 at 659 to 701 px "inside the first lanes window (584 to 693)", but its own bottom edge is 8 px past the window, and index.html:65 clips the window. In w390-tracks-lanes.png, w360-tracks-lanes.png and both phone-08 renders, "Overlay 1" is whole and "silent" is half-cut. At 1280 px it reads whole. The word M59 added is the part that disappears. Fix: give the label room inside the window, or put "silent" beside the name.

F3 [claim] The tie phrase (index.html:1893-1895) is correct in code for one, two and three-plus ties. No render of 0177315 shows a tie: all three m71 runs shortened no scene. The probe-tie28 output that M59 cites is not in evidence, so the two-line fit at 360 px is unverified.

F4 [claim] No cut tag is rendered on 0177315. All three m71 runs end in ERROR at .cut-note with n:0. The 360 px tag path is still OPEN (m70-phone360-load: n:0). The tags seen (m70-phone-load/phone-12h-tagged-card.png, m66-desktop-load) predate M59. In the phone PNG the card is a strip about 35 px high, and queue text sits under its top edge. Re-render before this counts as measured.

F5 [praise] Tags survive the edits that should keep them. index.html:303 and 343 clear exportCuts only when Main scenes or order change. m70-phone-load results 12d to 12f keep n:2 through card click, undo and redo; m66-desktop-load keeps n:4 through overlay Remove (12y). Earlier build, same path.

F6 [defect] Non-blocking. At rest on 390 px the More below cue (index.html:156-158, 2881) cuts the bottom edge of kitchen.webm's buttons (phone-02; results 02x: firstRowTop 432, cueTop 503, rowsUnderCue 2). This is the R28 deferred item, and the render shows it is visible.

F7 [defect] Non-blocking. The desktop filter box (index.html:213, 118 px) clips its placeholder to "Filter scene" at 1280 px. The 140 px width (index.html:223) applies only under 719 px. R28 F9 holds at 390 and 360: "Filter scenes" reads whole in both phone-02 renders.

F8 [claim] The phone edit is 33.75 s at 390 and 360 px (12-export-done status), against 33.19 s on desktop. The R28 F5 shift reproduces and its cause is still unnamed.

Verdict: Not quiet. F2 is Blocking.
Requested: (1) make "silent" whole at 390 and 360 px and re-render both phone-08 captures; (2) rerun the tag steps at 360 px with a shortened edit, and capture one tie status; (3) widen the desktop filter or shorten its placeholder.
