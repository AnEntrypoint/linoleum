# Critic: Cairo (anchor), round R20

Observed:
- Fresh renders m49-phone-20261211162047 (phone-04, -05, -08, -12) and m49-desktop-20261211162047 (desktop-05, -08, -12); both results files list pageErrors [].
- My probe of site/index.html (probe-items.js overlay, 390x844, 360x740, 1280x800): scratchpad r20-cairo/overlay-390/lanes.png, overlay-360/lanes.png, overlay-1280/lanes.png.
- ffprobe of the m49 downloads: phone 33.3078 s, desktop 33.1626 s.
- site/index.html:64-65 (pane-lanes scroll and fade), 71-74 (bc-note, bc-clip), 825-862 (toggleSceneBC, removeSceneBC, copySceneToTrack set status), 871-878 (removeScene, no status), 2023-2030 (chip row).

Findings:
F1 [praise] R19 F1 holds: overlay bars and chips sit inside the lanes pane (phone-08, desktop-08).
F2 [praise] R19 F2 holds: Find speech status is two unclipped lines at 390 (phone-05), one at 1280 (desktop-05).
F3 [praise] R19 F3 holds: Scene 7 silence card is active with "No speech detected here" visible (phone-05, desktop-05).
F4 [praise] R19 F4 (the blocking Remove defect) resolved: with a "1 not played" clip, all 8 overlay buttons lie inside the pane (rightmost 365 of 390 px, 310 of 360 px, 708 of 960 px). Remove wraps to a second row (overlay-390/lanes.png). The m49 set has no unplaced state, so this rests on my probe.
F5 [praise] R19 F5 holds: phone-04 reads "Waiting to be added: nature.webm, street.webm" in full.
F6 [defect] R19 F6 open: no partly covered clip at 0 s or 2 s captured. Non-blocking.
F7 [praise] R19 F7 holds: export 33.31 s against 0:33.35 (phone, -0.045 s by ffprobe); 33.16 s against 0:33.19 (desktop, -0.029 s). Both inside 0.1 s.
F8 [praise] R19 F8 resolved: toggle, remove and copy now set status (code); copy is captured (phone-08, desktop-08). Toggle and remove are not captured.
F9 [praise] R19 F9 not reproduced: desktop-05 Scene 7 shows a frame, not black.
F10 [praise] R19 F10 resolved: phone-05 reads "3 speech and 2 silence sections." with no word alone on line 2.
F11 [defect] Overlay chips sit below the fold at phone widths: at 390 the pane shows 237 of 336 px and the second chip ends at 806 px against a 717 px pane bottom; at 360, 166 of 384 px. The fade is the only cue. Non-blocking.
F12 [defect] Status goes stale: after undo (m49 step 09, segBC 2 to 1) the line still reads "Copied to Overlay 2 as clip 1"; removeScene sets no status when a Main scene removal strands a clip. Non-blocking, but the same gap R19 F8 asked to close.

Verdict: ACCEPT. Blocking items: none. R20 is quiet on this seat; R19's blocking defect is measured resolved.

Requested change:
1. Set a status in removeScene (site/index.html:871) and on undo and redo, naming any clip that became "not played".
2. Give the lanes pane a visible cue or a shorter chip row at 390 and 360 (F11).
3. Capture a partly covered clip at 0 s and 2 s, and an unplaced-state capture at 390 and 1280, in the next render set (F6).