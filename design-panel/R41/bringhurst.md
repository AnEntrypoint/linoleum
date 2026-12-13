# Critic: Bringhurst, round R41

Observed:
- HEAD a9745ad. Read-only: git diff c76c721 a9745ad -- site/index.html (lines 126, 260, 3101, 4074). No repository file changed.
- My probes, in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/bringhurst/: bh-lanes-tools.js (lanes-tools.json, 10 sizes 720 to 1280 wide); bh-pending.js (pending.json, draft bar with the pending note, 13 sizes 360 to 1280); bh-clip.js (clip.json, 17 sizes); bh-tl.js (timeline-labels.json); bh-lanes-shot.js (lanes-tools-720x701.png, lanes-tools-800x600.png); bh-lanes-pane.js (lanes-pane-720x701.png); bh-pending-shot.js (pending-720x560.png, pending-390x640.png, pending-shots.json).
- Reach is elementFromPoint at the centre after scrollIntoView. Rereads: design-panel/evidence/R40/lanes-window.txt, phone-note.txt, s3-pending-and-confirm.txt.

Findings:
F1 [praise] R40 F3's lanes window is closed. lanes-scroll is 158 px at 720 to 1024 wide, and the tools row is 57 px tall (lanes-tools.json, lanesScrollH, toolsH). lanes-pane-720x701.png shows the Main lane, the Overlay 1 row and the More below cue.

F2 [praise] No clipped label or horizontal overflow: clip.json lists only the sr-only "Filter scenes" label across 17 sizes, 360 to 1280 wide, with a pending draft. Reach passes: all 8 transport buttons and both draft-bar buttons hit at 13 sizes (pending.json, tbtnsBad empty). The pending note is accurate: 2 scenes stored against 4 on screen (s3-pending-and-confirm.txt).

F3 [defect] Non-blocking. M88's "four of four tool buttons in the row" tests the viewport (probe-r41-lanes.js: right <= innerWidth), not the tools box. At 720 to 760 wide, CC (left 446) and Captions… (left 496) lie outside the 200 to 240 px box at rest (lanes-tools.json, inBox false). At 720x701 the row shows only ZOOM, minus, 100% and plus (lanes-tools-720x701.png). Reach passes after the sideways scroll, but nothing cues the scroll; headless hides scrollbars, so a desktop scrollbar is unverified. Two caption controls are hidden at rest. Wrapping them costs tools height; an edge cue costs less. Owner's trade-off; record it.

F4 [defect] Non-blocking. The Main ruler collides at 720 wide. Its spans sit edge to edge (timeline-labels.json, 720x701: "0:00" 0 to 28, "0:04.0" 28 to 62, "0:08.0 total" 62 to 96 px in a 90 px row), "total" wraps and the row is 34 px tall. lanes-pane-720x701.png reads "0:00:04.00:00:08.0". At 800 the gaps are 23 px. This is not the DEFERRED 90 px width item, which covers width and zoom only, and it is not recorded. Precedent: hide the midpoint span under about 120 px, as the silence label hides under 56 px.

F5 [defect] Non-blocking. The pending note adds a row that M88 does not record. With the note and 4 scenes the draft bar is 112 px at every desktop size tested (pending.json bar h, 720 to 1280). R40's band-draft-scroll measured 61 px for the banner without scenes. At 720x560 the bar takes 112 of 560 px and the preview sits at its 120 px floor (pending-shots.json; pending-720x560.png). The note is legible and should stay; the height is an owner's call, to be logged.

F6 [praise] Phones with the pending note: the note is 374 px wide at 390 and 344 at 360, two lines, not clipped (pending.json noteEl, sh equals ch). pending-390x640.png shows the note, both buttons and the transport.

F7 [claim] The R40 DEFERRED items (first paint at 720, the 90 px timeline, the status row at 701 to 923 tall) are not re-argued. The AGENTS.md status clause matches index.html:259 and :260 (static at 700 or less; at 760 or less with a draft bar). R40 F1, F2, F5 and F7 were not re-measured beyond the reach and clip scans above.

Verdict: no blocking defect. F3 and F4 belong with the side-pane split for the owner.
