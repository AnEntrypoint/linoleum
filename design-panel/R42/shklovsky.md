# Critic: Shklovsky, round R42

Observed:
- HEAD 8872d13, tree clean. Probe outputs and PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r42/shklovsky.
- Window: index.html:260 gives the band lanes row minmax(300px,1fr): 218 px with clips, 242 px without (probe-r42-noclip.txt). The "More below" cue (index.html:68-69) takes 24 px once content overflows.
- Two Overlay 1 clips and one Overlay 2 copy (probe-shk-lanes4.txt, probe-r42-noclip.txt): Overlay 2 is 0 of 44 px visible at all 13 sizes, 720x560 to 1280x800. Overlay 1 is 502 px tall at 720 (lane pane 200 px wide) and 172 px at 900 and wider. first-full-720x600.png, first-full-1280x800.png.
- No clips: Overlay 2 at 148 px and Captions at 201 px, inside the window, as M89 says (probe-r42-noclip.txt).
- Reach after scrollIntoView: tool buttons 4 of 4, clip buttons 12 of 12 (probe-shk-lanes4.txt).
- Clean first view (probe-shk-clean.txt): at 720x600 CC is at 206 to 250 (not fully shown) and Captions at 256 to 346 (hidden) in a 200 px row (scrollWidth 486). The fade is index.html:260.
- Phone Tracks with two clips (probe-shk-phone.txt): window 155 px, Overlay 2 0 of 44 at all four sizes. Without clips, 19 of 44 (probe-r42-phone-noclip.txt).
- Segments (probe-r42-geo2.txt, probe-r42-style.txt, probe-r42-fixcheck.txt): clip 2 has style left 50%, width 50%, and its tick at 285 to 570 px, but its .seg-bc sits at offsetLeft 570. Adding ".timeline .seg-bc{position:absolute !important}" moves it to 285. Cause: index.html:84 (.timeline .seg, position:relative) outranks index.html:93 (.seg-bc, position:absolute), so later overlay segments sit in flow and are shifted by their own left percent. first-full-1280x800.png shows clip 2 only as a "2" label at the lane edge.
- probe-r41-s3.txt: restore confirm names "4 items"; dismiss keeps 4 cards and the banner; accept gives 2 cards and clears it.
- probe-r41-note.js errored at this HEAD, so the M89 note sizes were not re-run.

Findings:
F1 [praise] R41 F1 holds: one tools row at 720 to 1099, window 218 px (R41: 158), Main and Overlay 1 fully visible at 720.
F2 [defect] Blocking. R41 F2 is not closed in the state it named. With two Overlay 1 clips, Overlay 2 and Captions are 0 of 44 px visible at every size from 720 to 1280; the 200 px lane column wraps each clip's buttons. M89's claim that Overlay 2 and captions start inside the window at 720 by 800 holds only with no clips. Reach passes, so this is first-view discovery, not a cover. Correct M89 or record a DEFERRED reason.
F3 [defect] Blocking. Overlay segments after the first are drawn in the wrong place: clip 2 sits at 570 to 855 px in a 570 px lane while its tick shows 285 to 570. AGENTS.md says the lane matches playback (overlapsOnA), which is false from the second segment on. Overlay 2 shares the rule; phones are CSS-derived, not measured.
F4 [defect] Non-blocking. At 720 to 800 the CC and Captions controls sit outside the visible row, and the 28 px fade covers the right part of "Zoom timeline in". Reach passes; discovery is by fade alone.
F5 [defect] Non-blocking. Phone Tracks: window 155 px, Overlay 2 0 of 44 with clips. M89 does not touch phones and DEFERRED does not record it, though R41 F2 named phones.
F6 [claim] The cue's 24 px cuts the window exactly when content overflows (242 to 218 px).
F7 [praise] R41 F4 holds (probe-r41-s3.txt; the confirm now counts "items").
F8 [claim] R41 F5 DEFERRED entries are not re-argued; phone status and side-pane widths were not re-measured.

Stop test: F2 and F3 are blocking, so the round is not quiet.
