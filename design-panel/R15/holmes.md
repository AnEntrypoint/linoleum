# Critic: Holmes (anchor), round R15

Observed:
- /config/linoleum/site/index.html:94 (silence label container query), :1415 (scroll to first silence card after Find speech), :1902 (silence title).
- Fresh renders: phone-results.json and desktop-results.json (15 of 15 states each; zero overflow, under-44, tiny text, inputs under 16 px, page errors). Screens: phone-05, phone-08, phone-12; desktop-05, desktop-08, desktop-12.
- evidence/M38: status-speech-390.png, status-speech-360.png, lanes-duplicate-390.png, lanes-duplicate-1280.png.
- /config/linoleum/DESIGN-LOG.md:1367 (viewport total gap, "not measured"), :1497 (M37 heading), :1539 (owner entry).

Findings:
F1 [praise] R14 F6 resolved: the Find speech status fits in two lines at 390 and 360 (status-speech-390.png, status-speech-360.png).
F2 [praise] R14 duplicate lane resolved: Overlay 1 sits inside its row (lanes-duplicate-390.png). R14 F1, F2, F8 hold: chip numbers clear the playhead (phone-08), silence labels hide under 56 px.
F3 [defect] R14 F3 still open: desktop-12 reads "Trim, scene 1 of 10" with scene 1 scrolled out. M38's reason (line 1415, after Find speech) does not cover this export state. Non-blocking.
F4 [claim] R14 F4 still open: DESIGN-LOG.md:1367 says the 0.16 s viewport gap is "not measured".
F5 [defect] R14 F5 partly done: the owner entry exists (:1539), but the M37 heading (:1497) still says "different-source".
F6 [claim] Export: phone 33.44 s against 33.35 (+0.09), desktop 33.26 against 33.19 (+0.07). Inside 0.1 s; phone margin 0.01 s. No run breaks it.
F7 [defect] New: the silence explanation is now only a title, so touch shows "2 silence sections" (phone-05) with no meaning on screen. Non-blocking.

Verdict: ACCEPT. No blocking defect.

Requested change:
- Keep the active scene's card in view after export (desktop-12).
- Log why the viewport totals differ, or the run that would show it (F4).
- Rename the M37 heading to same-source (F5).
- Give silence a visible definition on touch (F7).
