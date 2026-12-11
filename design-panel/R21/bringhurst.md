# Critic: Bringhurst (anchor), round R21

Observed:
- Renders m50 phone (phone-02, 05, 06, 08, 09, 12) and desktop (desktop-05, 06, 08, 09, 12), with both results JSON: zero overflow, zero under-44 targets, zero tiny text, no page errors.
- Export, ffprobe against the edit: phone 33.292 s against 33.352 s (-0.060 s); desktop 33.158 s against 33.192 s (-0.034 s).
- design-panel/evidence/M45/statusbar-waiting-360.png; site/index.html:65 (lanes fade), :111 (.trim-panel, no mask), :289 and :297 (undo and redo status), :881 (removal status).

Findings:
F1 [praise] R20 F1 holds. phone-12 and desktop-12 state the match, and both files are inside 0.1 s.
F2 [praise] R20 F4 and F6 hold. phone-05 reads "Find speech: 3 scenes split into 3 speech and 2 silence sections." on one line, and the active silence card is in view.
F3 [praise] Undo and redo now write status: phone-09 and desktop-09 read "Undid the last change.", so the stale copy line is gone. The removal line (index.html:881) is in code only; no render captures it.
F4 [claim] R20 F2 resolved on statusbar-waiting-360.png: four names fit in two lines. The m50 renders do not reach 360.
F5 [defect] R20 F3 open: phone-02, nature.webm's buttons are cut at the monitor edge (y 565) with no fade or cap. Non-blocking.
F6 [defect] R20 F5 open: phone-06, at 390 Trim shows only the In row; Out, Reset trim and Preview clip sit below the fold with no cue. Desktop-06 shows all three. Non-blocking.
F7 [defect] The R20 F7 fade (index.html:65) sits over the Overlay 2 label in phone-08, so the label and its chip row read faint and cut. The cue works, but it hides what it marks. Non-blocking.

Verdict: ACCEPT. No blocking item in R21. F5 to F7 are layout items carried from R18 through R20.

Requested change:
- F5: cap the expanded queue to the stack's visible height, or fade the stack's bottom edge as the lanes pane does.
- F6: give .trim-panel the same fade as .pane-lanes, or move Preview clip above the fold.
- F7: shorten the lanes fade to the area below the last chip row, or pad the pane so the Overlay 2 label clears the 28 px fade.
