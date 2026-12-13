# Critic: Krug, round R41

Observed:
- HEAD a9745ad, app served 200 at 127.0.0.1:8767. Probes in scratchpad r41/krug: lanes-clip.js and lanes-clip2.js (lanes-clip.out.txt; lanes-clip2 resets scrollLeft to 0 per size), banner-note.js (banner-note.out.txt), reach.js (reach-cap.json, reach-ov.json), remove-main.js (remove-main.out.txt), retry-overlay.js (retry-overlay.out.txt).
- Code: index.html:104-105 and :260 (band .lanes-tools nowrap, overflow-x auto, no fade or mask); :126 (.draft-note flex 1 1 100%); :3042, :3101, :4074; removeScene :1179-1191; copySceneToTrack :1140-1167.
- Evidence: design-panel/evidence/R40/s3-pending-and-confirm.txt, lanes-window.txt; harness probe-r41-lanes.js (visibility test uses innerWidth, not the row box).

Findings:
F1 [praise] R40 F4 main path holds. banner-note.out.txt: with the draft banner and scenes on screen, the note "Edits made now are not autosaved until you restore or discard this draft." shows at all eight sizes from 390x640 to 1280x800. Restore and Discard hit at centre after scrolling at every size. s3-pending-and-confirm.txt: the confirm names the 4 scenes on screen.

F2 [praise] No reach regression. reach-cap.json: 68 of 68 at 720x540 to 1280x923, 46 of 46 at 390 wide. reach-ov.json: 128 of 128 and 94 of 94 at the same sizes.

F3 [praise] The band lanes tools are one 57 px row (lanes-clip.out.txt, toolsH 57 at every band size). The phone restore note fits: 374 px wide, not clipped (banner-note.out.txt, 390x844). I did not re-measure the 158 px timeline window; lanes-window.txt is its probe.

F4 [defect] Non-blocking. The M88 claim that the four tool buttons are in the row (evidence README, lanes-window.txt) rests on a viewport test, not a row test. At rest (scroll 0), lanes-clip.out.txt shows 4 of 7 tools items inside the 200 px row at 720x540, 720x560, 720x600 and 720x701. CC (left 206) and Captions... (left 256) are off-row, and so is the captions status text. At 800x600, Captions... and the status text are off-row (5 of 7). The row has no cue (index.html:104-105, :260). Reach passes only because reach.js scrolls each control into view first. The row content is 486 px and the row is viewport width minus 520 px (720 gives 200, 1024 gives 504, 1099 gives 579), so below about 1006 px some tools start off-row.

F5 [defect] Non-blocking. The note at index.html:4074 says edits are "not autosaved until you restore or discard". Restore does not keep them: the confirm at :3101 says it replaces the scenes on screen. Read literally, the note implies Restore saves them. Suggested wording: "...until you discard this draft; Restore replaces them." The note also takes its own row at every width (:126), so the banner is 112 px tall from 720x540 to 1280x800 and the preview falls to 120 px at 720x540 (banner-note.out.txt).

F6 [defect] Non-blocking, code-read, not measured. This is a residual of R40 F4. The note (:4074) and the Restore confirm (:3101) count Main scenes only. removeScene (:1179-1191) leaves tracksBC alone, and the autosave gate (:3042) stops all saving under the banner. So overlay clips with zero Main scenes are unsaved and unannounced, and Restore replaces them with no confirm. remove-main.out.txt shows the note hidden at zero Main scenes (notes []). I could not stage overlay clips on screen under the banner: the copy-to-overlay click did not register in three attempts (retry-overlay.out.txt: Main stayed at 1). Fix: count clips on tracksBC in both places.

F7 [claim] DEFERRED and DECLINED items in M88 are unchanged and not re-argued. The status row below the fold at 540 to 600 is covered by R40 F7's deferral.

Stop test: no measured blocking defect at a9745ad. F6 is the one to measure before the owner treats R40 F4 as closed.
