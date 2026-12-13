# Critic: Krug, round R40

Observed:
- HEAD c76c721, tree clean, app at http://127.0.0.1:8767/site/index.html. Probe outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/krug/: reach.js (reach-eight.json, reach-overlay.json), layout.js (layout.json), tc.js (tc.json), krug-r40-draft.js (krug-r40-draft.json), k3.js (k3.json), k4.js (k4.json), urlprobe.js (urlprobe.json), labels-ov2.js (labels-ov2.json), screenshots r40-*.png. Harness probes: dbg-s2.js (S2 line in run output), probe-r39-band.js (band-nodraft.out.txt), probe-r39-band-draft-scroll.js (band-draft-scroll.out.txt), probe-r39-banner.js (banner.out.txt), probe-r38-restore.js (restore-note.out.txt).
- Code: index.html:256-260 (band rules; contain:size at :260), :3035-3062 (scheduleDraftSave, saveDraftNow, gate at :3042), :3097-3115 (restoreDraft), :3244-3280 (applyProjectData), :4069-4077 (draft bar).

Findings:
F1 [praise] R39 F6 fix holds. krug-r40-draft.json A_afterAdd: device-file Split with the banner up gives 4 cards; A_storedAfterAdd keeps the offered draft at 2 scenes. dbg-s2.js devOnlyAfter: restore gives 2 cards.

F2 [praise] R39 F7 fix holds. k3.json (device-only draft, 4 device cards on screen): afterRestore keeps 4 cards and shows the "Nothing restored" note in the banner.

F3 [praise] Band rules hold. band-nodraft.out.txt: lanes 240 px at all 14 band sizes (1024x768 is outside the band, 304 px), and every transport control hit at all 15 sizes. layout.json: no overlapping blocks at desktop band sizes. reach-eight.json and reach-overlay.json: 116 to 128 controls per desktop size and 94 at phone sizes, all hit at centre after scrolling, none clipped or covered (720x540 to 1280x800, 390x844, 390x640). labels-ov2.json: no overlay button wraps at 720 to 1280 or at 390.

F4 [defect] Blocking. Work added while the draft banner is up is never autosaved and is lost on reload, with no signal. urlprobe.json: with the banner up, a URL import (As is) shows 1 card; storedAfterImport still holds the old 2 scenes; after reload the banner offers the old draft and 0 cards are shown. The gate at :3042 returns silently and the banner (:4069-4073) says nothing. M87 records the trade-off, but the user is not told, and the result is the silent loss that F6 blocked in R39. Fix: say in the banner that new work is unsaved until Restore or Discard, or save new work under its own key.

F5 [defect] Restore replaces the scenes on screen without naming them. krug-r40-draft.json B: cards 4 to 2, status "Draft restored: 2 scenes restored, 4 device-file scenes could not be saved", which reads as if the four were never there. Ctrl+Z recovers them (k4.json afterUndo: 4 cards), but the undo status reads "Undid removing Main scene 1". Non-blocking. Fix: report how many on-screen scenes Restore replaced.

F6 [defect] Phone with a draft, scroll top: the sticky status bar covers the bottom 3 px of Fullscreen at 390x844 (tc.json: Fullscreen 684 to 728, statusTop 725; the bottom probe hits .statusbar; r40-390x844D.png). Centre reach passes. Non-blocking.

F7 [claim] DEFERRED items are unchanged and not re-argued: the status row sits below the fold at 540 to 600 (layout.json: 800x600 statusbar 806 to 876; 720x540 824 to 894), and the phone draft date is ellipsed (layout.json 390x844D: 281 px of text in 115 px). r40-720x540D.png and r40-800x600D.png show the draft bar wrapping cleanly with the transport reachable.

Stop test: F4 blocks. F5 and F6 do not.
