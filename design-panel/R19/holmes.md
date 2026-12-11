# Critic: Holmes (anchor), round R19

Observed:
- Fresh renders m48-phone-20261211160905 and m48-desktop-20261211160905: 15 states each, zero overflow, under-44, tiny text, input-under-16 and page errors. Screens phone-05, phone-08, phone-12; desktop-05, desktop-08, desktop-12. ffprobe: phone 33.298 s against edit 33.352; desktop 33.136 s against 33.192.
- Probe on this build (local http, scratchpad r0/r19-holmes): overlay-390/lanes.png, overlay-1280/lanes.png, overlay-390c (chip rectangles), waiting-360 (statusbar).
- site/index.html:71-72 (.bc-note, .bc-clip), :1435 (scrollIntoView), :2019 (not played); AGENTS.md:96.

Findings:
F1 [praise] R18 F1 holds: export lands at -0.054 s (phone) and -0.056 s (desktop) by ffprobe, inside 0.1 s.
F2 [praise] R18 F2 resolved: AGENTS.md:96 now cites the M46 twenty-run range.
F3 [praise] R18 F4 holds: the 390 lanes fade shows (phone-08, data-more 1); four waiting names fit in two lines at 360 (336 of 336 px).
F4 [praise] R18 F6 resolved: after Find speech the first silence card (Scene 7) is active and in view at both sizes (phone-05, desktop-05).
F5 [defect] R18 F5 open: desktop-12 reads "TRIM · SCENE 1 OF 10" while the stack shows scenes 3 and 4. Export end has no scroll.
F6 [defect] R18 F7 partly resolved: "not played" is one line (chip 17 px tall), but the row overflows. Remove ends at 405 px in a 390 px pane (scrollWidth 406, overflow-x hidden), so 15 px cannot be reached, and Leave out wraps to two lines.
F7 [defect] Open: the status still reads "nature.webm: added as one scene" after overlay copies (phone-08, desktop-08). Overlay 2 chips sit below the fold at 390 (fade only).
F8 [defect] Open: phone-05 leaves "sections." alone on line 2 of the Find speech status.

Verdict: ACCEPT. Blocking items: none. F6 is new and sits in the unplaced-clip state only; its visible 40 px still tap, so it is non-blocking.

Requested change:
- .bc-clip (site/index.html:72): let the chip wrap, so Remove stays inside 390 px, or move "not played" onto the track label line.
- Scroll the active card into view at export end (desktop-12), or name it in the status.
- Make the overlay copy and remove status say what changed.
- Reword the Find speech status so "sections." does not stand alone at 390.
