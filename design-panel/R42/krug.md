# Critic: Krug, round R42

Observed:
- HEAD 8872d13, clean tree. Diff since a9745ad touches site/index.html:126, :260, :3035-3109, :4079 and AGENTS.md.
- Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r42/krug/: banner-sizes2.out.txt (BANNER, 10 sizes), f6.out.txt (F6), overlay-restore.out.txt (OVERLAY_ONLY), tools.out.txt (TOOLS, 9 sizes), mask.out.txt (MASK), fade.out.txt (FADE), plus probe-r39-band.js (SHORT, read from its output). Reach is scrollIntoView then elementFromPoint at centre. banner-sizes.out.txt is void: Puppeteer isMobile emulation reset page state on resize; the rerun without it is the record.

Findings:
F1 [praise] R41 F1 and F3 hold. BANNER: the "Edits made now" note sits in the bar at all 10 sizes from 390x640 to 1280x800, unclipped. At 390x640 it is 374 px wide on its own row, bar 105 px. Restore and Discard reach true at every size.

F2 [praise] R41 F6 is fixed. In f6.out.txt an overlay clip with no Main scene, under the banner, shows the note; Restore and Discard reach true at 1280x800 and 800x600 (counting in unsavedWorkCount, index.html:3035, :3047, :4079).

F3 [defect] Blocking. A draft holding only an http overlay clip is now stored and offered, but Restore cannot apply it. saveDraftNow stores it (index.html:3047; before M89 the gate was scenes-only). restoreDraft sets restorable from scenes alone (:3104) and answers "Nothing restored: the draft has no scenes that survive a reload. Discard it or re-add the files." (:3109). OVERLAY_ONLY: stored B 1; after reload and Restore, cards 0, bcClips 0, banner still up. Discard is the only exit and drops the clip. The M88 DECLINED Holmes F2 entry concerns device-file drafts, which did reach storage before; this state did not, so the decline does not cover it. M89's one-definition claim (unsavedWorkCount drives the autosave gate and restore) is contradicted by the build. Fix: count B and C scenes as restorable in :3104-3107, as loadDraftOffer already does (:3088).

F4 [defect] Non-blocking. At 1280x600 the band rule (index.html:260, .preview-stage flex 0 0 auto) makes the stage 360 px; transport 487-604 and lanes start at 604, below the fold (SHORT, probe-r39-band.js). DEFERRED covers 720 to 800 wide only. Owner's call.

F5 [defect] Non-blocking, still open from R41 F5. The note at :4079 says edits are "not autosaved until you restore or discard this draft"; the Restore confirm at :3106 says Restore replaces them. Suggested wording: "...until you discard this draft; Restore replaces them."

F6 [claim] R41 F4 is answered as a cue, not as reach. TOOLS: at 720 wide 4 of 8 tool children sit in the 200 px row at rest, 5 of 8 at 800 wide, 7 of 8 at 1024. Mask applied at 720 to 1099 and absent at 1280x800 (tools.out.txt, fade.out.txt). All 7 real controls reach after scroll at every size. tools-800x600.png shows Captions cut under the fade. Adequate as a cue; the controls stay off-row.

F7 [praise] The fade does not touch content where the row fits. At 1024 and 1099 the last label ends at 714 px and the fade starts at 716 (mask.out.txt); rowScroll equals clientWidth.

F8 [claim] No clipping: TOOLS and BANNER report clipped false at every size. The 700 to 923 px status deferral and the 720 to 800 preview deferral stand as recorded in M89; not re-argued.

Stop test: F3 is Blocking. Not stop-ready until F3 is fixed and OVERLAY_ONLY is re-run.
