# Critic: Cairo, round R35

Observed:
- HEAD fe3777e; git status shows only design-panel/R35/ untracked. The harness at 127.0.0.1:8767 serves the same tree.
- Probes (outputs in scratchpad r35/cairo): srt-unit.js to srt-units.json (spies on fillText and fillRect over index.html functions); draft-restore.js to draft-restore.json; bulk-rest.js to bulk-rest.json; select-extra.js (copy of probe-r34-select.js) to select-390x844.json and select-1280x800.json; probe-r34-hit4.js to hit4-restored-and-draft.json.
- Code: index.html:3400-3426 (captionTokens, wrapCaptionLines), 3427-3453 (drawSceneCaption), 3454-3475 (drawCaptionOnCanvas, used by export at 2177), 3024-3029 and 3086-3090 (draft), 2916-2919 (split), 237 (.bulk-bar), 113 (.caption-overlay).

Findings:
F1 [praise] The scene-caption fix holds. srt-units.json scene rows: 1280x720 prose is 3 lines, bottom 677 of 720; 720x1280 prose is 7 lines, bottom 1203 of 1280; 120-character unspaced, CJK and URL captions keep every character inside the canvas.

F2 [defect] Blocking. The SRT/VTT burn-in path was not fixed, although M82 records captions as fixed. drawCaptionOnCanvas (3454-3475) still wraps on spaces only and never shrinks. A 120-character unspaced, CJK or URL cue is one line 2220 to 6960 px wide on a 720 or 1280 px frame (srt-units.json, textInsideCanvas false). A 200-character prose cue at 720x1280 loses words to an ellipsis (allCharsKept false). The preview overlay (113, no overflow-wrap) would not break an unspaced cue either (code-read). Fix: route it through captionTokens with the same font fit as drawSceneCaption.

F3 [defect] Blocking. Restore then reload loses the scenes. draft-restore.json A_restoreThenReload: after Restore the draft key is gone and 2 cards show; after reload there are 0 cards and no banner. restoreDraft clears the draft (3089) and sets draftSuppressed (3090); scheduleDraftSave consumes that flag (3026) and nothing re-stores the restored state. Only a later edit saves (B_restoreEditThenReload: afterEdit draftKey true, afterReload banner true). M82's DEFERRED item covers edits under the banner, not this. Fix: save the state once the draft is applied.

F4 [defect] Non-blocking. The phone bulk bar at rest scrolls sideways with no cue. bulk-rest.json at 390 wide (844, 761, 720, 701, 640 tall): barScrollW 552 against barClientW 390, and Remove silence and Remove left-out sit outside the bar. The only cues are the vertical More below elements (4004, 4116, 4167, 4170). M82 wrapped the selected group but not the rest row.

F5 [praise] Selection cost is fixed. select-1280x800.json bulkBarH 111 with two selected (R34: 311); select-390x844.json 161. Delete takes 4 scenes to 2 at both sizes. Both heights were read before Delete.

F6 [praise] Restored-stack hit tests hold at desktop widths. hit4-restored-and-draft.json shows no covered control at 1280x800, 1280x720, 1024x768, 1000x800 or 768x1024. Its draft-bar rows match M82's DEFERRED list.

F7 [defect] Non-blocking. At rest with scenes, the tab bar covers four bulk buttons at 390x701 and 390x761 (hit4-restored-and-draft.json, restored rows: Select scenes under .on, three others under BUTTON). M82's DECLINED item covers the sticky status at rest, not the tab bar at these heights. This needs an owner call and a DESIGN-LOG line.

F8 [defect] Non-blocking, code-read. Split (2916-2919) keeps the fade-out on the first part at the new cut, and neither part passes sanitizeSceneExtras after trimOut changes (2917). M82 says every trim write is clamped. scheduleSceneGain clamps at runtime (1340-1341), so audio is correct, but the stored fades break the half-trim rule.

Not re-argued: R34 F5 (gain at speed) and F6 (draft confirm), both DEFERRED or function-level in M82.
