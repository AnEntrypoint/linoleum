# Critic: Holmes, round R47

Observed:
- HEAD 35d00d1, same-origin app at http://127.0.0.1:8767/site/index.html. Read R46/holmes.md, DESIGN-LOG M96, AGENTS.md and site/index.html (lines cited). Probe outputs are under /config/tmp/claude-1000/s/584290413727/scratchpad/r47/holmes/. No repository file changed.
- focus-r47.txt (probe-r47-focus.js, three-clip fixture): clip 2 down to the end focuses its bc-row; Enter there changes nothing; clip 2 up to the top focuses its bc-row.
- reach-notes.txt and reach-short-r47.txt (probe-holmes-reach.js, 24 size and pane checks from 360x640 to 1280x800 and 540 to 600 px heights): 0 unreachable controls, empty bc-row and scene-card overlap lists, notes fields reached.
- pane-r47.txt (probe-holmes-pane.js): .pane-scenes 420 px at 390x640, 390x701, 390x844, 360x800 and 360x640, overflowX 0.
- lanes-hit-r47.txt, seam-r47.txt, phone-draft-r47.txt, draftbar-r47.txt (R46 probes rerun): all pass at HEAD.
- cc-lane-r47.txt and cap-r46.json: scrollWidth Hello 37, World 42, cue border 1 px each side.
- real-drag-r47.txt (puppeteer mouse down, move, up): [["0","1"],["4","2"]] becomes [["0","2"],["4","1"]], status "Overlay 1 clip 2 — moved in the overlay order". syn-drag-r47.txt repeats it with DragEvents both ways. Puppeteer's dragAndDrop hung for 400 s, so it is not used.
- notes-flow2-r47.txt (Enter, Escape, blur, Undo, Redo on scene notes): each behaves as the Trim field promises.
- done-flag-r47.txt and done-flag2-r47.txt: the defect in F6.
- Screenshots: shot-720x540-scenes.png, shot-923x700-scenes.png, shot-390x844-trim.png, shot-360x640-trim.png.

Findings:
F1 [praise] R46 F1, F2 and F3 hold at HEAD. The seam sorts by start (index.html:3771-3782), the disabled-arrow rule is at index.html:75, and the focus rule is at index.html:1120-1122 with focus-r47.txt matching M96 at every step.
F2 [claim] R46 F4 is recorded (M96 correction 2), but the figure is per word. Hello needs a 39 px box (scrollWidth 37 plus 2 px border) and World 44 px. Restate it as 39 to 44 px. [claim], not blocking.
F3 [praise] R46 F5 holds: the draft span is unclipped at 360x640 (spanSH 90 equals spanCH 90) and both draft buttons reach at 320x568 to 390x844. R46 F6 is the M96 DEFERRED lane trade; 720x540 lanes-tools and bc controls reach.
F4 [praise] R46 F7 (live drag, open since R45) is now probed: a real pointer reorders and the status names the new position. Drag and buttons share the same moveSceneBC path.
F5 [praise] Notes stay out of export. They appear only in the Trim field, card marker, filter and snapshots (index.html:2614-2635, 3000, 3230, 3650, 3920), and no export path reads them.
F6 [defect] Blocking. Trim scene label, caption and notes inputs stay mounted, so after Enter the keydown sets dataset.done="1" (index.html:2579, 2606, 2633). The next blur consumes it and returns without committing (3910, 3915, 3920). Measured on notes: after Enter the marker reads "first"; after typing " second" and clicking away the field holds "first second", the marker still reads "first" and the status is unchanged; the third blur commits "first second third" (done-flag-r47.txt). Caption and label reproduce (done-flag2-r47.txt). Label and caption predate this build (583310c index.html:2596, 2601, 3881). Fix: make blur commit unconditionally (commits are idempotent), or clear the flag at the end of each keydown handler, and test Enter, edit, blur on all three fields.
F7 [defect] Non-blocking. The notes card marker reads only "notes" (index.html:3650, CSS line 118); the text is in title alone. Touch users and screen readers cannot read it from the card (shot-720x540-scenes.png). The Trim field shows it, so the gap is partial.
F8 [claim] M96 DEFERRED items are not re-argued. Notes add one card row and one Trim field; reach holds at every size tested.

Stop test: not quiet. F6 is blocking, so the R47 count does not stand and a fix plus re-run of the three-field flow is needed before R48.
