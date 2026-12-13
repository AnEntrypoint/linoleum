# Critic: Krug, round R36

Observed:
- HEAD 1862dc3, tree clean. Judged on the build at http://127.0.0.1:8767/site/index.html. Probes: probe-r35-fix.js (fix.json), probe-r35-bannerscenes.js (bannerscenes.json), probe-r35-srt.js (stdout), probe-r36-sel.js (sel.json), probe-r36-phone.js (probe2.json), probe-r36-skip.js (probe4.json), probe-r36-restore.js (probe5.json). Outputs and PNGs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r36/krug/. Reach is elementFromPoint at the element centre; "centre-offscreen" means the centre is below the viewport. probe-r34-select.js was not rerun (it failed in the harness in R35).
- index.html:3091-3101 restoreDraft (saveDraftNow at :3095); :4061-4065 draft-bar markup; :237 bulk-bar; :257 phone draft-bar CSS (nowrap, span ellipsis).
- PNGs: r36/krug/banner-390x844.png, sel-390x844-top.png, banner-skip-390x844.png, restore-skip-390x844.png.

Findings:
F1 [praise] R35 F4 closed. sel.json: at 1280x800, 1600x900, 1920x1080 and 1024x768 the four selection actions hit-test to themselves (1280x800 Remove selected at y 280-324). fix.json selectReach1280 and selectReach1024 agree.
F2 [praise] Enter toggles in Select mode (fix.json keyboardSelectMode: "2 scenes selected"). restoreDraft now saves at once (index.html:3095). SRT units (probe-r35-srt.js): 8 of 8 cases fit the frame at both sizes, two lines each.
F3 [praise] Transport clear with scenes and a draft bar: bannerscenes.json restCovered lists only bulk buttons at 390x701 to 390x844 and 360x800.
F4 [defect] Non-blocking. Phone selection row is unreachable at the top of the page, and M83 neither fixed nor DECLINED it. sel.json and probe2.json: at 390x844 Enable and Leave sit under the tab bar (y 808-852), Remove and Clear are below the viewport (858-902). At 390x701, 390x640 and 360x800 all four are offscreen or covered. After a 200 px scroll all four hit-test to themselves at every size. This is R35 F5. M83's DECLINED entry covers only the generic bulk buttons, so this row needs its own line.
F5 [defect] Non-blocking, but the strongest item here. On phones the draft bar hides the data-loss warning before restore. The banner text is "... 2 device-file scenes could not be saved ..." (probe4.json). At 390x844 the text span is 115 px wide and at 360x800 85 px, both clipped; at 1280x800 it is 876 px and not clipped. The ellipsis comes from index.html:257, added in R35. A user chooses Restore or Discard without seeing that scenes will be lost. The warning does reappear after restore in the status line (probe5.json; restore-skip-390x844.png), where it clamps at "do not survive a...". It is recovered after the decision, not before it.
F6 [claim] Restore keeps the data but not the view. fix.json restoreThenReload: cardsAfterRestore 2, cardsAfterReload 0, bannerAfterReload true, savedKey 2. M83's "Restore still works" is true for the stored draft. Cairo's complaint (restored scenes gone after reload) is now a banner the user must click again. Non-blocking; an owner call.
F7 [claim] R35 F7 is not dispositioned in M83. sel.json restBulk is 161 px at 1280x800 and 1024x768 with nothing selected. M83 records only the selected heights (211 and 261), "recorded for the next round". Carried.
F8 [defect] Non-blocking. The M83 evidence names (fix.json, fix2.json, reach.json, bannerscenes2.json, probe-r34-select.js) do not exist under design-panel/evidence/R35/, which holds fix-behaviour.json, banner-with-scenes-hit.json and phone-reach-701-to-360.json. The README maps them, but the record should cite files on disk.
F9 [claim] Carried without re-argument: R35 F6 (Trim fold order, DEFERRED) and R35 F9 (M81/M82 items).

Verdict: none of my findings is Blocking. F4 is the item to put to the owner first, with F5 as the one a user would feel.
