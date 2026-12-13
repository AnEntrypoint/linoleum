# Critic: Mace, round R46

Observed:
- HEAD 583310c. Read-only probes against http://127.0.0.1:8767/site/index.html; outputs and scripts in /config/tmp/claude-1000/s/584290413727/scratchpad/r46/mace/ (desktop-band.txt, phone.txt, desktop-heights.txt, phone-tabs.txt, overlay-only.txt, covered-overlap-real.txt, focus.txt, bulk-rest.txt; PNGs 720x540-sel.png, 800x600-sel.png, 1099x540-sel.png, 1280x600-sel.png, 923x700-sel.png, 390x640-tracks.png, 390x640-scenes-sel.png).
- Source: site/index.html:22 (palette), :25 (font stack), :75 (disabled arrow rule), :119 (bulk label 12 px, padding 0 1px), :1170 (copy status), :3762 (not-played chip), :4142-4153 (bulk markup), :255 (phone pane-scenes min-height 420 px); AGENTS.md:113.

Findings:
F1 [praise] R45 F4 is fixed. probe-mace-r46.js (desktop-band.txt) at 13 desktop sizes from 720x540 to 1280x923: "Remove" text is 48 px in a 49 px client box, no scroll overflow, reach 4 of 4, selected bar 134 px. Phone widths 320 to 430 (phone.txt) show no overflow either.

F2 [praise] The M94 disabled-arrow and focus claims hold. Disabled arrows compute #8b93a3 on #171a21, 5.64:1 by my calculation (index.html:22, :75). After Enter on "Move overlay clip 2 up", focus lands on "Move overlay clip 1 down on Overlay 1", the moved clip, with a 2 px solid #a9c4ff outline (focus.txt, probe-mace-focus.js). The copy status at :1170 matches the chip at :3762.

F3 [praise] No visible overlaps and no covered controls. covered-overlap-real.txt (probe-mace-r46e2.js): nine sizes from 720x540 to 1280x800 and 320x568 to 390x844, two scenes selected, two overlay clips: zero hit-tested overlaps, zero controls unreachable after scroll-into-view. A first pass listed up to 13 pairs per size; each was a card button clipped by its scroll container, so they were discarded. The overlay-only state (overlay-only.txt) fits at 320 to 1280 wide.

F4 [claim] Non-blocking. The Remove fix has 1 px of slack: 48 px of text in a 49 px client box at 720 to 1099 wide, so the word sits 1 px inside the padding. This is measured only in this Linux renderer; the font stack at :25 resolves to -apple-system, Segoe UI or Roboto elsewhere, and a wider face would cross the border. 720x540-sel.png shows the word nearly touching the edge. Owner's call: measure on a second face, or widen the cells.

F5 [claim] Non-blocking doc drift. AGENTS.md:113 says that while a selection exists the bulk bar "shows only its actions". "Select scenes" (index.html:4142, aria-pressed) stays visible above "2 selected" (720x540-sel.png). The sentence needs the exception.

F6 [claim] Non-blocking. Starting a selection moves the list. The rest bulk bar is 161 px at every desktop size (three wrapped rows) and 134 px with two selected (desktop-band.txt). The scene list grows 51 px on selection: 335 to 386 at 720x540, 279 to 330 at 800x600, 250 to 301 at 1280x800 (desktop-heights.txt). Owner's call whether that jump matters.

F7 [claim] The deferred items hold at HEAD and are not re-argued. CC and Captions sit past the tools row edge at 720x540 and 800x600 (720x540-sel.png, 800x600-sel.png; M94 DEFERRED). At 390x640 the Tracks lanes start at y 582, below the first screen (phone-tabs.txt, 390x640-tracks.png; M93 item 6). At 720x540 the page is 954 px and the lanes sit below the fold (desktop-heights.txt; R45 F6).

F8 [claim] Non-blocking code note. The 320 px maximum of the phone clamp at :255 never applies, because min-height 420 px wins at every phone height from 568 to 932. phone-tabs.txt shows the scene pane at 420 px. Not a visual defect; the dead clamp can be removed when the file is next changed.

Stop test: no Blocking item at HEAD 583310c. If the owner takes F4 and F5 as non-blocking, R46 is quiet, and with R45 the count reaches 2 of 2.
