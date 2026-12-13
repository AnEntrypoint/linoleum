# Critic: Cairo, round R40

Observed:
- HEAD c76c721; app at http://127.0.0.1:8767/site/index.html. No repository file changed. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/cairo/.
- transport.txt (probe-cairo-r39-transport.js, R39 probe re-run): 760x600 Fullscreen rect 547 to 591, clearPct 100, centreHit true; fullscreenAfterScroll centreHit true.
- band.txt (probe-r39-band.js, 15 sizes, no draft): lanes 240 px at every band size; all seven transport controls hit.
- sweep-A/B/C.json (probe-cairo-r40-sweep.js, 22 sizes, no draft): rest and after-scroll hit per control, sibling overlaps, clipped controls, visible lanes and timeline heights.
- tabs.json (probe-tabs.js, phone tabs); clip.json (probe-clip.js); kids.json and overflow-style.json (overrun checks); draft-short.txt (probe-r40-draft-short.js, device-file draft at 720x540, 800x540, 720x580, 1280x540).
- fit.txt, banner.txt, restore.txt, parse.txt, srt.txt, verify.json, twarn.txt, bscroll.txt, cap.txt, s1.txt, s2.txt, boot.txt: unchanged harness probes, all exit 0.
- Code: site/index.html:56, :104-107, :214, :256-259, :4145-4157.

Findings:
F1 [praise] R39 F4 is fixed. transport.txt: at 760x600 Fullscreen is 547 to 591, clear 100 percent, centre hit and hit after scroll. At 720x560, 740x600, 760x600 and 800x600 all seven transport controls are clear 100 percent. At 720x540 Loop and Fullscreen (506 to 550) have their centres (528) in the viewport and hit (clear 80 percent; the lower 10 px is below the fold). The M86 cover is gone.

F2 [praise] Label fit and the selected group hold. fit.txt: fitOverflow empty at all eight sizes, reach 4 of 4. sweep-*.json: no clipped control at any of 22 sizes, statusClip false. restore.txt: Restore with no scenes keeps the banner and adds 0 cards. s1.txt: after a device-file scene is added, the stored draft still has 2 scenes. s2.txt: Restore brings back 2 scenes (Krug F6 closed).

F3 [defect] Non-blocking. The editing surface is below the fold in the band. band.txt: lanes top at 584 for 720 wide, 540 to 700 tall. sweep-A.json: visible timeline 0 px at 720x600 and 800x600, 17 px at 800x700. Every control is still reachable after scroll, so this is not a reach failure. R39 F5 stays open: M87's DEFERRED item covers only the status row. The owner should record it or change the layout.

F4 [claim] Non-blocking. At 720 wide the timeline-labels row runs 6 px past its column (clip.json: scrollWidth 96, clientWidth 90; kids.json: the "0:08.0 total" span). overflow-style.json shows the span ends at 434, inside lanes-scroll (overflow auto, right edge 440), so it is not clipped. Clear at 800x600 and 1099x700.

F5 [claim] Non-blocking. While the restore banner is up, new edits are not autosaved (M87 records this). Nothing in the UI says so: s1.txt shows 4 cards, a stored draft of 2 scenes, and the status "kitchen.webm: 4 scenes found, 4 scenes in the stack". A status note would close the gap.

F6 [praise] Phone reach holds with no draft. tabs.json: the Scenes, Trim and Tracks tabs at 390x640, 390x701, 390x844 and 360x800 have every visible control hit after scroll. sweep-C.json shows no sibling overlaps (the only overlapping pairs are children inside .monitor). Controls in hidden tabs have zero rects (diag-phone.json) and are not counted.

F7 [claim] Recorded phone items reproduce and are not re-argued. twarn.txt: at 390x640 with a device-file draft, Fullscreen is blocked by tab-main (M85 DEFERRED). cap.txt: at 390x701 the caption box is 100 px on a 96 px stage (aboveStageBy 10; M85 DEFERRED). bscroll.txt and draft-short.txt: 7 of 7 with the device-file draft at 540 to 800 px tall and 720 to 1280 px wide.

Stop test: no finding of mine is Blocking.
