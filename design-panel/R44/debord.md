# Critic: Debord, round R44

Observed:
- HEAD fbf355e, served app http://127.0.0.1:8767/site/index.html, read-only puppeteer probes. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r44/debord/: geo.txt (probe-r43-geo.js), short.txt (probe-debord-short.js), fit.txt (probe-debord-fit.js), seam.txt (probe-debord-seam.js), phone-tracks.txt (probe-debord-phone-tracks.js), ov.txt with ov-800x600.png and ov-720x540.png (probe-debord-ov.js), r44.txt (probe-r44.js), cap.txt (probe-r44-cap.js), draft.txt (probe-r43-draft.js).
- R43 diff is 8 lines in site/index.html (git diff c2ae546 fbf355e): .seg-bc::before at line 94; copySceneToTrack appends to the track order at line 1166; overlay segments are built in order-array sequence at lines 3723-3746 (placed, then rendered).
- Desktop geometry matches design-panel/evidence/R43/geo-after-r43.txt.

Findings:
F1 [defect] Blocking. The R43 seam fix (M92 ADAPT, Shklovsky F3) holds only while overlay DOM order matches time order. Segments render in track-order sequence (site/index.html:3723, 3735-3746), not by start time, and copySceneToTrack appends (line 1166). Copying the later Main scene first gives a reversed order. seam.txt, reversed: the time-left clip's 22 px extension owns offsets 0 to 21 px into the time-right clip (sweep reads L), and 24 px reads R. inOrder reads R from offset 0. M92's "a seam goes to the clip the pointer is over" is false for a reachable state, so the blocking R43 defect is back there. Fix: render segments sorted by start time, so the later clip always paints over the earlier clip's extension.

F2 [defect] Non-blocking, not recorded at these sizes. On the Tracks tab with no draft, sticky bars cover its controls at rest (phone-tracks.txt, elementFromPoint at each control centre, no scroll). 390x640 and 360x640: Zoom out, Zoom in, CC and Captions hit .tabbar (583-640), and all three timelines sit below the fold (pane 582-842). 390x760: Main timeline hit by .statusbar. 390x844: zoom row hit by .statusbar, Main by .tabbar. 412x732: zoom row reachable, Main hit by .statusbar, Overlay 1 by .tabbar. M92's DEFERRED entry names draft cases (Mace F5, Cairo F4, Holmes F4), and M85 names only Fullscreen. Scrolling reaches them (reach after scroll not re-measured here). This is the M83/M85 trade, but these at-rest cases need naming in the record.

F3 [praise] The M92 ADAPTs hold at HEAD. Caption cues: cap.txt computes 12 px and text-overflow ellipsis (1280x800 cue 69 px; 720x540 cue 9 px, the recorded partial). Phone draft banner: r44.txt at 320x568 span 304 px and at 340x600 324 px, both unclipped, Restore and Discard reachable at 360x640 and 390x640. Draft: draft.txt gives storedAfterEmpty null, "Draft restored: 1 overlay clip restored", phone banner 81 px with reach true. Segment seam: seam.txt inOrder rightLeft equals leftRight (663 px), so the R42 offset fix holds.

F4 [praise] The R43 geometry holds. geo.txt and short.txt: lanes window 218 px at 1100x540, 1280x540, 1440x540, 1024x600, 1280x600 and 1600x540; Captions 57% at 1280x850, 1280x923 and 1440x900 (DEFERRED, unchanged). Reach 11 of 11 at every desktop size measured. Lanes pane 300 px at 720x540 and 800x600 (ov.txt). AGENTS.md is 29977 bytes (wc -c), as M92 states.

F5 [claim] fit.txt bounding-box overlaps at 720x540 (Captions over a trim caption input, 6 px tall) and 800x600 (53x26) are clipped by .lanes-tools' overflow and are not visible. ov-800x600.png shows Captions cut at the lane edge, the recorded DEFERRED case (M92 correction 2). Not a new defect.

F6 [claim] R43 F3 (Captions 57%), F4 (trim handle hit area) and F6 (320x568 transport) stand as recorded and are not re-argued.

Stop test: not met for this seat. F1 is Blocking. F2 is non-blocking and should be named in the record.
