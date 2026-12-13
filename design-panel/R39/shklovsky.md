# Critic: Shklovsky, round R39

Observed:
- HEAD 5ad4dcd; only design-panel/R39/ untracked; server 200. Probe output in /config/tmp/claude-1000/s/584290413727/scratchpad/r39/shklovsky/.
- transport.json (probe-r39-transport.js, new, read-only): 18 desktop sizes from 720x540 to 1280x800 and 3 phone sizes, empty and with scenes. Reach is elementFromPoint at the centre, tried at scroll 0, max and centred.
- grid.json (probe-r39-grid.js): lanes height, transport-lanes overlap and Fullscreen cover at 720, 760, 800, 900, 1024 wide and 640 to 800 tall.
- shots.json and PNGs (probe-r39-shots.js, probe-r39-png.js): scenes-760x600, scenes-720x560, banner-720x560, banner-390x640, empty-720x701, empty-760x680.
- cap500.json and cap500-720x560.png (probe-r39-cap500.js): 500-character caption at five sizes.
- fit.txt (probe-r37-fit.js), cap.txt (probe-r37-cap.js), warn.txt (probe-r37-transport-warn.js), restore.txt (probe-r38-restore.js): all reproduce R38 evidence.
- Code: index.html:207 grid rows, :214 240 px side panes at 720 to 1099, :260 fixed 660 px workspace only at max-height 700, :104 lanes-tools, :4141 to :4152 transport.

Findings:
F1 [praise] Selection holds: fit.txt has reach 4/4 and no label overflow at all eight sizes; two-selected list 217 px at 390 wide, 247 px at 800 by 600.
F2 [praise] Restore guard holds: restore.txt before has banner true and 0 cards; after, banner true with the "Nothing restored" status.
F3 [claim] Caption clamp works at 500 characters: cap500.json shows clipping at all five sizes with the box at 80 to 100 px, and cap500-720x560.png shows an ellipsis. At 720 by 800 about 80 of 420 px of text shows. Export shows all lines. M86 records this trade; not re-argued.
F4 [defect] Blocking. The 660 px rule stops at 700 (index.html:260). At 701 px tall the lanes row falls from 240 to 17 px at 720 wide and to 17 px at 760 (grid.json); it is 73 px at 800 and 129 px at 900. The 44 px timeline is clipped, and empty-720x701.png shows no track. M86's "240 px minimum lanes row" holds only at 700 and below.
F5 [defect] Blocking. M86 DEFERRED calls the 760 by 600 Fullscreen overlap "3 px". The build disagrees. The side panes are 240 px wide at 720 to 1099 (index.html:214), so the transport wraps to 285 px and runs 55 px into the lanes row at 640 to 700 tall (grid.json, transportOverLanesBy 55). At 760 the whole Fullscreen button is under the lanes-tools group: fullscreenCoveredBy 44 at 640, 680 and 700 (grid.json), and an 88 by 44 overlap at 600 (shots.json). transport.json reports it covered at every scroll position, and empty-760x680.png shows no Fullscreen. At 720 the bottom halves of Loop and Fullscreen are covered (scenes-720x560.png; overlaps 54 by 20 and 88 by 20). Their centres sit 1 px above the overlap, so the centre probe reads them as reachable.
F6 [claim] The fix holds at 800 wide and above. transport.json shows 7 of 7 reachable at 800 by 540 to 720 and at 1024 and 1280 (no overlap in shots.json for 800 by 600). The "clear from 720 to 1099" claim holds only from 800 up; F4 and F5 cover 720 to 760.
F7 [defect] Non-blocking. With no scenes and a draft banner at 720 by 560, the empty hint runs up under the draft bar and Choose files sits across the stage's lower edge (banner-720x560.png). Prev and Next are disabled in that state (transport.json, empty 720 by 540 to 650, the unreached buttons are the disabled ones), so R38 F7's open question is answered: a visual overlap only.
F8 [claim] Deferred phone items are not re-argued. Fullscreen under the tab bar at 390 by 640 with a draft is still there (banner-390x640.png; warn.txt 6 of 7). With scenes restored and no banner, 390 wide reaches 7 of 7 (transport.json).
