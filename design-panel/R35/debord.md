# Critic: Debord, round R35

Observed:
- Build HEAD fe3777e, clean tree; the 8767 server serves the same file. Read-only probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r35/debord/: probe-r33-layout.js (layout-*.json), probe-r34-select.js (select-*.json, finger-style taps), probe-r34-bulk.js (bulk-*.json; its ElementHandle taps on phones did not select), probe-r35-group.js and group2 (group-*.json, group2-*.json: two selected, rects and per-button hit tests), probe-r34-hit4.js (hit4-restored-draft.json), probe-caption-tokens.js and probe-caption-box.js (caption-tokens.json, caption-box.json). probe-r34-caption.js fails at HEAD because it does not extract captionTokens; a harness gap.
- Screenshots: /config/tmp/claude-1000/s/584290413727/scratchpad/r35/debord/group-1280x800.png and bulk-390x640.png.
- Code: site/index.html:50 (.pane overflow hidden), 53, 117 (.bulk-selected nowrap), 237 and 253 (bulk wrap; pane-scenes clamp), 2958-2973 (sceneCardKeydown), 3400 and 3427-3441 (captions), 4094 (Select scenes title).

Findings:
F1 [praise] R34 F1 holds. caption-tokens.json: unspaced, CJK, URL and English 120-character texts keep every character (allCharsKept true) at 1280x720, 720x1280 and 390x96.

F2 [defect] Blocking. Phone 390x640 has no usable scene list. Bulk bar is 61 px at rest (bulk-390x640.json), but the list is 90 px (base list.h), about a third of one 254 px card. With two selected the list is 16 px (group2-390x640.json listH) because the wrapped group takes 161 px of a 220 px pane (index.html:253). M82's 114 px counts the 24 px "More below" cue; the list alone is 90 px. At 390x844 the selected list is 90 px (group2-390x844.json).

F3 [praise] Phone selection works. group-390x844.json and group-390x640.json: all four selected actions sit inside the pane and hit themselves. select-390x844.json: bulkBarH 161, afterDelete 2; select-1280x800.json: afterDelete 2.

F4 [defect] Non-blocking, now reproduced (M82 deferred it as not reproduced). index.html:2973 calls selectOnly on Enter whatever state.selectMode says. bulk-1280x800.json afterEnterOnCard3: selectedCards 1, count null, status "Scene 3 selected". The title at index.html:4094 promises "touch and keyboard".

F5 [defect] Blocking; a regression from the R34 fix. On desktop with two selected, .bulk-selected is nowrap (index.html:117): the group is 574 px inside a 280 px pane at 1280, or 240 px at 1024 and 1099, and .pane clips it (index.html:50). group-1280x800.json: "Leave selected out" runs past the pane edge; "Remove selected" (343-466) and "Clear selection" (472-582) lie outside it, and their centres hit preview-stage or VIDEO. The same holds in group-1024x768.json and group-1099x800.json; group-1280x800.png shows "Leave selec" cut. Delete still removes (select-1280x800.json), but the pointer route to Remove selected and Clear selection is gone at every desktop width. M82's "at every width" does not say so. Escape was not measured.

F6 [claim] M82's hit claims hold. hit4-restored-draft.json: no covered transport with the restored stack at 1280x800, 1280x720, 1024x768, 1000x800 or 768x1024; draft bar clear at 390x701, 720, 761 and 844. Still covered: 390x640 with a draft (tab bar) and 800x600 with a draft (status), both DEFERRED in M82 and not re-argued here.

F7 [defect] Non-blocking. index.html:3441 stops shrinking at the 10 px floor, so the 42% cap fails at 390x96: three lines give a 47 px box, 49% of the frame (caption-box.json, box.pctOfFrame 49).

F8 [praise] R34 F8 holds: #8b93a3 on #1e222b is 5.16:1 (index.html:22 values; index.html:246 uses --sub). At 1280x800 the transport is 680 px with no overflow (layout-1280x800.json).

F9 [claim] Unchanged and DEFERRED in M82: the status line sits at y 802 in a 640 px viewport (layout-390x640.json status.y). Not re-argued.

Stop-test read: F2 and F5 are blocking at HEAD fe3777e. The R34 blocking items are not all closed, and F5 is a new regression.
