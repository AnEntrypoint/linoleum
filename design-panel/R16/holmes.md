# Critic: Holmes (anchor), round R16

Observed:
- Fresh renders, m39-phone and m39-desktop (15 of 15 states each): zero overflow, under-44, tiny text, input-under-16 and page errors. Export: phone file 33.370 s (status 0:33.37) against edit 0:33.35; desktop file 33.290 s (status 0:33.29) against edit 0:33.19.
- Screens: phone-05, phone-08, phone-12, desktop-05, desktop-08, desktop-12. Evidence: design-panel/evidence/M39/silnote-390.png, silnote-360.png; design-panel/evidence/M38/lanes-duplicate-390.png.
- /config/linoleum/site/index.html:1841 (silence title), :1854 (visible "No speech detected here"), :99 (.silence-note, 12 px, --sub), :1416 (scroll to first silence card), :63 (track-row, flex-shrink 0), :1662 (export status).
- /config/linoleum/DESIGN-LOG.md:1367 (viewport totals), :1497 (M37 heading), :1549 (M39 record).

Findings:
F1 [praise] R15 F1 holds: the Find speech status is two lines and unclipped at 390 (phone-05) and 360 (silnote-360.png).
F2 [praise] R15 F2 holds: Overlay 1 sits in its row at 390 and 1280 (phone-08, desktop-08, lanes-duplicate-390.png).
F3 [defect] R15 F3 open, non-blocking: desktop-12 reads "TRIM · SCENE 1 OF 10" with scene 1 scrolled out. M39 deferred it.
F4 [claim] R15 F4 partly resolved: line 1367 gives both totals and says the cause is not measured, but names no run that would show it. Step-12 labels match, yet the edits differ by 0.16 s.
F5 [defect] R15 F5 open, non-blocking: the M37 heading at line 1497 still says "different-source".
F6 [claim] Export: phone +0.02 s; desktop +0.10 s at display precision, on the 0.1 s criterion. Not shown broken, since the edit is rounded to 0.01 s.
F7 [praise] R15 F7 resolved: silence cards show "No speech detected here" in visible text (phone-05, desktop-05, silnote-360, silnote-390).
F8 [defect] New, non-blocking: the note (--sub, 12 px) sits on the hatch, about 4.3:1 from the CSS tokens. The design notes use 4.5:1 as the text bar.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Scroll the active card into view when export ends (desktop-12).
- Name the trim dump that would explain the 0.16 s gap between the two edit totals (line 1367).
- Rename the M37 heading to same-source (line 1497).
- Lift the silence note to 4.5:1, for example to --text or on a plain panel2 background.
