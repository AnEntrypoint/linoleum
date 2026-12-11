# Critic: Bringhurst (anchor), round R20

Observed:
- m49 phone renders (phone-02, 05, 05a, 06, 08, 12) and desktop renders (desktop-05, 08, 12), with both results JSON: zero overflow, zero under-44 targets, zero tiny text, no page errors.
- Export: phone "File is 0:33.31 long; the edit is 0:33.35, within 0.1 s" (ffprobe 33.308 s, -0.044 s); desktop "0:33.16 ... 0:33.19" (33.163 s, -0.030 s).
- Not-played probe on 324ff27 (probe-items-r19c.js overlay, 390, 360, 1280): every chip button inside the pane; r20-bringhurst/np-390/lanes.png.
- site/index.html:111 (trim-panel, no mask), :151 (queue-list mask), :65 (lanes fade).
- design-panel/evidence/M45/statusbar-waiting-360.png.

Findings:
F1 [praise] R19 F1 holds: export -0.044 s on phone and -0.030 s on desktop, inside 0.1 s, and the status line states the match.
F2 [claim] R19 F2 resolved on the M45 evidence: four names wrap to two lines at 360. The m49 renders reach only two names, so nothing new was captured for that. The not-played state is now captured (np-390): its Remove wraps to a second row and every button stays inside 390.
F3 [defect] R19 F3 open, non-blocking. With a second file queued, the expanded queue (phone-02) runs under the monitor; nature.webm's buttons are cut at y 565 and the queue's fade sits in the hidden part, so no cue shows.
F4 [praise] R19 F4 resolved: "3 speech and 2 silence sections." sits on one line at 390 (phone-05).
F5 [defect] R19 F5 open, non-blocking. At 390 Trim shows only the In row; Out, Reset trim and Preview clip sit below a hard edge with no cue (phone-06). Desktop-06 shows all three.
F6 [praise] R19 F6 holds: the active silence card and its note are in view (phone-05, desktop-05).
F7 [praise] R19 F7 holds: the lanes fade shows over Overlay 2 (phone-08), and the overlay status line "Copied to Overlay 2 as clip 1" appears.
F8 [claim] My R19 verdict called R19 quiet. It was not (four OBJECTs, M47), so that statement is withdrawn.

Verdict: ACCEPT. No blocking defect in R20. F3 and F5 are layout items carried since R18.

Requested change:
- F3: cap the expanded queue to the visible stack height, or give it a cue above the monitor.
- F5: give .trim-panel the same fade and scroll cue as .pane-lanes, or move Preview clip above the fold.
